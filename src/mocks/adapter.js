// Axios adapter that answers the zabnh API from in-memory data.
// Turned on by default; set REACT_APP_USE_MOCKS=false to hit a real server.

import * as db from "./data";

const LATENCY = 250;

const byName = (list, name) =>
  name ? list.filter((item) => item.name.includes(name)) : list;

// The paginated tables read the total from the "content-range" header.
function paged(list, query) {
  let from = Number(query.get("range[0]") ?? 0);
  let to = Number(query.get("range[1]") ?? list.length - 1);

  if (query.has("page")) {
    const perPage = Number(query.get("perPage") || 25);
    from = (Number(query.get("page")) - 1) * perPage;
    to = from + perPage - 1;
  }

  return {
    data: list.slice(from, to + 1),
    headers: { "content-range": `items ${from}-${to}/${list.length}` },
  };
}

const hostsOnly = () => db.users.filter((u) => u.isHost);
const findProperty = (propertyId) => db.properties.find((p) => p._id === propertyId);
const findUser = (userId) => db.users.find((u) => u._id === userId);

function propertiesSummary(userId) {
  const mine = db.properties.filter((p) => p.host._id === userId);
  const count = (status) => mine.filter((p) => p.status === status).length;
  return {
    current_properties: count("published"),
    pending_properties: count("pending"),
    archived_properties: count("archived"),
  };
}

function overview() {
  const all = db.users.length;
  const hosts = hostsOnly();
  const count = (status) => db.properties.filter((p) => p.status === status).length;
  const income = (days) =>
    db.reservations
      .filter((r) => !r.status.startsWith("cancelled"))
      .filter((r) => new Date(r.createdAt).getTime() > db.NOW - days * db.DAY)
      .reduce((sum, r) => sum + r.total, 0);

  const cityShare = db.cities.map((city) => ({
    city: city.name,
    properties: db.properties.filter((p) => p.mainCity._id === city._id).length,
  }));

  const topProperties = [...db.properties]
    .filter((p) => p.status === "published")
    .map((p) => ({
      _id: p._id,
      name: p.name,
      city: p.mainCity.name,
      picture: p.pictures[0].url,
      rate: p.rate.average,
      bookings: db.reservations.filter((r) => r.property._id === p._id).length,
    }))
    .sort((a, b) => b.bookings - a.bookings || b.rate - a.rate)
    .slice(0, 5);

  return {
    users: all,
    hosts: hosts.length,
    pendingHosts: hosts.filter((h) => h.idImageVerification === "pending").length,
    properties: db.properties.length,
    publishedProperties: count("published"),
    pendingProperties: count("pending"),
    incomeLast30Days: income(30),
    incomePrevious30Days: income(60) - income(30),
    monthly: db.monthlyStats(12),
    cityShare,
    topProperties,
    latestFeedback: [...db.feedback]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 4),
  };
}

function finances() {
  const summary = (days) => {
    const done = db.reservations.filter(
      (r) =>
        !r.status.startsWith("cancelled") &&
        (days == null || new Date(r.createdAt).getTime() > db.NOW - days * db.DAY)
    );
    const totalIncome = done.reduce((sum, r) => sum + r.total, 0);
    const totalExpenses = done.reduce((sum, r) => sum + r.hostMoney, 0);
    return {
      totalIncome,
      totalExpenses,
      netProfit: totalIncome - totalExpenses,
      pendingEarnings: totalExpenses * 0.18,
    };
  };
  return { allTime: summary(), today: summary(1), lastTwoWeeks: summary(14) };
}

// [method, pattern, handler(match, query, body)] — first match wins.
const routes = [
  ["post", /^\/admin\/signIn$/, (m, q, body) =>
    body?.email && body?.password
      ? { data: { token: "demo-token", admin: db.admin } }
      : { status: 400, data: { message: "Email and password are required" } }],

  ["get", /^\/admin\/dashboard\/overview$/, () => ({ data: overview() })],

  // requests
  ["get", /^\/?admin\/requests\/hosts$/, (m, q) =>
    paged(byName(hostsOnly().filter((h) => h.idImageVerification === "pending"), q.get("name")), q)],
  ["get", /^\/admin\/requests\/properties$/, (m, q) =>
    paged(byName(db.properties.filter((p) => p.status === "pending"), q.get("name")), q)],
  ["post", /^\/user\/idImage\/(\w+)$/, ([, userId], q, body) => {
    const user = findUser(userId);
    if (user) user.idImageVerification = body?.verification;
    return { data: user };
  }],

  // properties
  ["get", /^\/admin\/properties\/all$/, (m, q) => paged(byName(db.properties, q.get("name")), q)],
  ["put", /^\/properties\/(\w+)\/(accept|reject)$/, ([, propertyId, action]) => {
    const property = findProperty(propertyId);
    if (property) property.status = action === "accept" ? "published" : "rejected";
    return { data: property };
  }],
  ["get", /^\/reviews\/(\w+)\/all$/, ([, propertyId], q) =>
    paged(db.reviews.filter((r) => r.property === propertyId), q)],
  ["get", /^\/properties\/(\w+)$/, ([, propertyId]) => {
    const property = findProperty(propertyId);
    return property ? { data: property } : { status: 404, data: { message: "Not found" } };
  }],

  // lookups (management)
  ["get", /^\/categories\/v2\/all\/?$/, () => ({ data: db.categories })],
  ["get", /^\/cities\/?$/, () => ({ data: db.cities })],
  ["get", /^\/amenities\/?$/, () => ({ data: db.amenities })],
  ["get", /^\/rules\/?$/, () => ({ data: db.rules })],
  ["get", /^\/components\/?$/, () => ({ data: db.components })],
  ["post", /^\/(categories|cities|amenities|rules|components)\/?$/, () => ({ status: 201, data: {} })],
  ["put", /^\/(categories|cities|amenities|rules|components)\/(updateImage\/)?\w+$/, () => ({ data: {} })],
  ["delete", /^\/(categories|cities|amenities|rules|components)\/\w+$/, () => ({ data: {} })],

  // finance
  ["get", /^\/admin\/wallet\/finances$/, () => ({ data: finances() })],
  ["get", /^\/payment\/fees$/, () => ({ data: db.paymentFees })],
  ["post", /^\/payment\/fees$/, (m, q, body) => {
    db.paymentFees.fees = Number(body?.fees ?? db.paymentFees.fees);
    return { data: db.paymentFees };
  }],

  // users
  ["get", /^\/admin\/users\/list\/?$/, (m, q) =>
    paged(
      byName(db.users, q.get("name")).map((u) => ({ ...u, properties: propertiesSummary(u._id) })),
      q
    )],
  ["get", /^\/admin\/users\/user-info\/(\w+)\/properties$/, ([, userId], q) => {
    const status = q.get("status");
    const list = db.properties
      .filter((p) => p.host._id === userId && (!status || p.status === status))
      .map((property) => ({ _id: property._id, property, rate: property.rate }));
    return paged(list, q);
  }],
  ["get", /^\/admin\/users\/user-info\/(\w+)$/, ([, userId]) => ({ data: findUser(userId) })],

  // wallet
  ["get", /^\/admin\/wallet\/users-wallets-summary$/, () => ({
    data: {
      data: hostsOnly().map((h) => {
        const wallet = db.walletFor(h._id);
        // this table reads the singular key
        return { _id: h._id, name: h.name, avatar: h.avatar, ...wallet, lastTwoWeekEarning: wallet.lastTwoWeekEarnings };
      }),
    },
    headers: { "content-range": `items 0-${hostsOnly().length - 1}/${hostsOnly().length}` },
  })],
  ["get", /^\/admin\/wallet\/user-transactions$/, (m, q) => {
    const userId = q.get("userId");
    return {
      data: {
        data: {
          earnings: db.walletFor(userId),
          reservations: db.reservations.filter((r) => r.host === userId),
          settlements: db.settlements.filter((s) => s.host === userId),
        },
      },
    };
  }],
  ["post", /^\/admin\/wallet\/create-settlement$/, () => ({ status: 201, data: {} })],
  ["post", /^\/payment\/wallet\/reservation-refund$/, () => ({ data: {} })],

  // messages
  ["get", /^\/chatting\/roomsHistory$/, () => ({
    data: {
      resultChatRooms: db.chatRooms.map((room) => ({
        _id: room._id,
        user: room.user,
        lastMessage: room.messages[room.messages.length - 1],
      })),
    },
  })],
  ["get", /^\/chatting\/room\/(\w+)$/, ([, userId]) => {
    const room = db.chatRooms.find((r) => r.user._id === userId);
    return { data: { messages: room?.messages ?? [], otherUser: room ? [room.user] : [] } };
  }],
  ["post", /^\/chatting\/room\/(\w+)$/, ([, userId], q, body) => {
    const room = db.chatRooms.find((r) => r.user._id === userId);
    room?.messages.push({ _id: `m${Date.now()}`, sender: "admin", message: body?.message, createdAt: new Date().toISOString() });
    return { status: 201, data: {} };
  }],

  // feedback, settings, contact
  ["get", /^\/feedback$/, (m, q) => {
    const perPage = Number(q.get("perPage") || 25);
    const page = Number(q.get("page") || 1);
    const sorted = [...db.feedback].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return {
      data: {
        data: sorted.slice((page - 1) * perPage, page * perPage),
        pagination: { totalPages: Math.ceil(sorted.length / perPage), page },
      },
      headers: { "content-range": `items 0-${perPage - 1}/${sorted.length}` },
    };
  }],
  ["post", /^\/feedback\/send-message\/?$/, () => ({ status: 201, data: {} })],
  ["get", /^\/admin\/admin-settings$/, () => ({ data: { data: db.admin } })],
  ["post", /^\/admin\/admin-settings$/, () => ({ data: { data: db.admin } })],
];

function parse(config) {
  const raw = (config.url || "").trim();
  const [path, search = ""] = raw.split("?");
  const query = new URLSearchParams(search);
  Object.entries(config.params || {}).forEach(([k, v]) => query.set(k, v));
  return { path: path.startsWith("/") ? path : `/${path}`, query };
}

function readBody(data) {
  if (!data || typeof data !== "string") return data;
  try {
    return JSON.parse(data);
  } catch {
    return data;
  }
}

export default function mockAdapter(config) {
  const method = (config.method || "get").toLowerCase();
  const { path, query } = parse(config);
  const route = routes.find(([m, pattern]) => m === method && pattern.test(path));

  const result = route
    ? route[2](path.match(route[1]), query, readBody(config.data))
    : { status: 404, data: { message: `No mock for ${method.toUpperCase()} ${path}` } };

  const response = {
    data: result.data,
    status: result.status || 200,
    statusText: "OK",
    headers: result.headers || {},
    config,
    request: {},
  };

  return new Promise((resolve, reject) =>
    setTimeout(() => {
      if (response.status >= 400) {
        const error = new Error(`Request failed with status code ${response.status}`);
        error.response = response;
        error.config = config;
        reject(error);
      } else {
        resolve(response);
      }
    }, LATENCY)
  );
}

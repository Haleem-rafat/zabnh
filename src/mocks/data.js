// Fake data shaped like the zabnh API responses, so the panel can be
// previewed without the backend. Everything is generated from a fixed seed,
// so a refresh shows the same records.

let seed = 7;
const rand = () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};
const pick = (list) => list[Math.floor(rand() * list.length)];
const between = (min, max) => Math.round(min + rand() * (max - min));
const id = (prefix, n) =>
  `${prefix}${String(n).padStart(24 - prefix.length, "0")}`;

const DAY = 24 * 60 * 60 * 1000;
const NOW = new Date("2026-11-28T10:00:00Z").getTime();
const daysAgo = (n) => new Date(NOW - n * DAY).toISOString();
const photo = (key, w = 800, h = 600) =>
  `https://picsum.photos/seed/zabnh-${key}/${w}/${h}`;

// hand-picked picsum ids (landscapes, sea, desert) so listings don't show
// random food or office shots
const scenery = [10, 11, 13, 14, 15, 16, 17, 18, 28, 29, 43, 49, 57, 58, 76, 110, 122, 164, 186, 191];
const sceneryPhoto = (n, w = 800, h = 600) =>
  `https://picsum.photos/id/${scenery[n % scenery.length]}/${w}/${h}`;

const named = (ar, en) => ({ ar, en });

export const cities = [
  ["الرياض", "Riyadh"],
  ["جدة", "Jeddah"],
  ["الدمام", "Dammam"],
  ["أبها", "Abha"],
  ["الطائف", "Taif"],
  ["العلا", "AlUla"],
].map(([ar, en], i) => ({
  _id: id("c1", i + 1),
  name: named(ar, en),
  image: { url: sceneryPhoto(i * 2 + 1, 400, 300) },
}));

export const categories = [
  ["شاليهات", "Chalets"],
  ["استراحات", "Rest houses"],
  ["مخيمات", "Camps"],
  ["شقق", "Apartments"],
  ["مزارع", "Farms"],
].map(([ar, en], i) => ({
  _id: id("ca", i + 1),
  name: named(ar, en),
  image: { url: sceneryPhoto(i * 4 + 2, 400, 300) },
}));

export const amenities = [
  ["FaWifi", "واي فاي", "Wi-Fi"],
  ["FaSwimmingPool", "مسبح", "Pool"],
  ["FaParking", "موقف سيارات", "Parking"],
  ["FaSnowflake", "تكييف", "Air conditioning"],
  ["FaTv", "تلفاز", "TV"],
  ["FaUtensils", "مطبخ", "Kitchen"],
  ["FaFire", "شواية", "BBQ grill"],
  ["FaChild", "ألعاب أطفال", "Kids area"],
].map(([icon, ar, en], i) => ({ _id: id("am", i + 1), icon, name: named(ar, en) }));

export const rules = [
  ["FaSmokingBan", "ممنوع التدخين", "No smoking"],
  ["FaPaw", "ممنوع الحيوانات الأليفة", "No pets"],
  ["FaVolumeMute", "الهدوء بعد ١٢ ليلاً", "Quiet after midnight"],
  ["FaUsers", "للعائلات فقط", "Families only"],
].map(([icon, ar, en], i) => ({ _id: id("ru", i + 1), icon, name: named(ar, en) }));

export const components = [
  ["FaBed", "غرف نوم", "Bedrooms"],
  ["FaBath", "دورات مياه", "Bathrooms"],
  ["FaCouch", "مجالس", "Living rooms"],
  ["FaUtensils", "مطابخ", "Kitchens"],
].map(([icon, ar, en], i) => ({ _id: id("co", i + 1), icon, name: named(ar, en) }));

const firstNames = [
  "محمد", "عبدالله", "فهد", "سارة", "نورة", "خالد", "ريم", "سلطان",
  "لمى", "تركي", "هند", "ماجد", "جود", "فيصل", "أمل", "بندر",
];
const lastNames = [
  "العتيبي", "القحطاني", "الشمري", "الدوسري", "الحربي", "الغامدي",
  "الزهراني", "المطيري", "السبيعي", "العنزي",
];

const verificationStates = ["verified", "pending", "verified", "verified", "rejected"];

export const users = Array.from({ length: 64 }, (_, i) => {
  const name = `${pick(firstNames)} ${pick(lastNames)}`;
  const isHost = i < 28;
  return {
    _id: id("u", i + 1),
    name,
    email: `user${i + 1}@example.com`,
    phoneNumber: `+9665${between(10000000, 99999999)}`,
    avatar: rand() > 0.55 ? `https://i.pravatar.cc/150?img=${(i % 70) + 1}` : null,
    gender: rand() > 0.5 ? "male" : "female",
    birthdate: daysAgo(between(20, 55) * 365),
    description: isHost
      ? "مضيف على زبنة منذ سنتين، أحرص على نظافة المكان وراحة الضيوف."
      : "",
    idImageVerification: isHost ? verificationStates[i % verificationStates.length] : "pending",
    idImages: isHost
      ? [{ url: photo(`id-front-${i}`, 600, 380) }, { url: photo(`id-back-${i}`, 600, 380) }]
      : [],
    isHost,
    createdAt: daysAgo(between(5, 700)),
  };
});

const hosts = users.filter((u) => u.isHost);

const propertyNames = [
  "شاليه الواحة", "استراحة النخيل", "مخيم الصحراء الذهبية", "شاليه البحر الأزرق",
  "استراحة الريم", "مزرعة السدرة", "شقة الإطلالة", "شاليه الفيروز",
  "مخيم نجوم العلا", "استراحة الياسمين", "شاليه اللؤلؤة", "مزرعة الخزامى",
  "شقة البرج", "استراحة الضيافة", "شاليه المرجان", "مخيم الغضا",
];
const statuses = ["published", "published", "published", "pending", "archived", "rejected"];

export const properties = Array.from({ length: 48 }, (_, i) => {
  const host = hosts[i % hosts.length];
  const city = pick(cities);
  const category = pick(categories);
  const dayPrice = between(4, 25) * 50;
  return {
    _id: id("p", i + 1),
    name: `${propertyNames[i % propertyNames.length]}${i >= propertyNames.length ? ` ${Math.floor(i / propertyNames.length) + 1}` : ""}`,
    description:
      "مكان هادئ ومناسب للعائلات، فيه مسبح خاص وجلسات خارجية ومطبخ مجهز بالكامل. قريب من الخدمات ويبعد دقائق عن وسط المدينة.",
    status: statuses[i % statuses.length],
    host: {
      _id: host._id,
      name: host.name,
      avatar: host.avatar,
      description: host.description,
      idImageVerification: host.idImageVerification,
    },
    mainCity: city,
    category,
    pictures: Array.from({ length: 5 }, (_, n) => ({ url: sceneryPhoto(i * 3 + n) })),
    components: components.map((component) => ({ component, count: between(1, 5) })),
    amenities: amenities.filter(() => rand() > 0.4),
    rules: rules.filter(() => rand() > 0.5),
    minStay: between(1, 2),
    maxStay: between(5, 14),
    dayPrice,
    vacationDayPrice: dayPrice + between(2, 8) * 50,
    location: {
      latitude: 24.7136 + (rand() - 0.5) * 0.4,
      longitude: 46.6753 + (rand() - 0.5) * 0.4,
    },
    rate: { average: Math.round((3.4 + rand() * 1.6) * 10) / 10 },
    createdAt: daysAgo(between(30, 600)),
    updatedAt: daysAgo(between(0, 29)),
  };
});

const reviewTexts = [
  "المكان نظيف جداً والمضيف متعاون، أكيد بنرجع له.",
  "المسبح ممتاز والجلسات الخارجية رايقة.",
  "التكييف ضعيف شوي بس بشكل عام تجربة حلوة.",
  "مناسب للعائلات وقريب من كل شي.",
  "الصور تطابق الواقع، أنصح فيه.",
];

export const reviews = properties.flatMap((p, i) =>
  Array.from({ length: between(1, 4) }, (_, n) => {
    const user = users[28 + ((i + n) % 36)];
    return {
      _id: id("r", i * 10 + n + 1),
      property: p._id,
      user: { _id: user._id, name: user.name, avatar: user.avatar },
      description: pick(reviewTexts),
      rate: between(3, 5),
      createdAt: daysAgo(between(1, 200)),
    };
  })
);

const reservationStatuses = ["accepted", "accepted", "completed", "cancelledByUser", "cancelledByHost"];

export const reservations = properties.flatMap((p, i) =>
  Array.from({ length: between(2, 7) }, (_, n) => {
    const start = between(-20, 330);
    const nights = between(1, 4);
    return {
      _id: id("rs", i * 10 + n + 1),
      host: p.host._id,
      property: { _id: p._id, name: p.name },
      status: pick(reservationStatuses),
      startDate: daysAgo(start),
      endDate: daysAgo(start - nights),
      createdAt: daysAgo(start + between(2, 20)),
      hostMoney: p.dayPrice * nights * 0.9,
      total: p.dayPrice * nights,
    };
  })
);

export const settlements = hosts.flatMap((h, i) =>
  Array.from({ length: between(0, 3) }, (_, n) => ({
    _id: id("st", i * 10 + n + 1),
    host: h._id,
    amount: between(5, 60) * 100,
    attachmentUrl: photo(`receipt-${i}-${n}`, 500, 700),
    createdAt: daysAgo(between(3, 300)),
  }))
);

export function walletFor(hostId) {
  const mine = reservations.filter((r) => r.host === hostId && r.status !== "cancelledByUser" && r.status !== "cancelledByHost");
  const sumSince = (days) =>
    mine
      .filter((r) => new Date(r.endDate).getTime() > NOW - days * DAY)
      .reduce((sum, r) => sum + r.hostMoney, 0);
  const earned = mine.reduce((sum, r) => sum + r.hostMoney, 0);
  const paid = settlements.filter((s) => s.host === hostId).reduce((sum, s) => sum + s.amount, 0);
  return {
    pendingEarnings: Math.max(earned - paid, 0),
    totalTransactions: mine.length,
    lastWeekEarnings: sumSince(7),
    lastTwoWeekEarnings: sumSince(14),
  };
}

export const feedback = Array.from({ length: 37 }, (_, i) => {
  const user = users[(i * 3) % users.length];
  return {
    _id: id("f", i + 1),
    name: user.name,
    email: user.email,
    phoneNumber: user.phoneNumber,
    message: pick([
      "ودي أعرف كيف أضيف استراحتي على التطبيق؟",
      "عندي مشكلة في الدفع بالبطاقة، العملية ما تكتمل.",
      "التطبيق رائع، بس ياليت تضيفون فلتر حسب السعر.",
      "كيف أسترجع مبلغ الحجز بعد الإلغاء؟",
      "أقترح إضافة خيار الحجز بالساعة للاستراحات.",
    ]),
    createdAt: daysAgo(between(0, 120)),
  };
});

const chatLines = [
  "السلام عليكم، عندي استفسار عن طلب التوثيق",
  "وعليكم السلام، تفضل كيف أقدر أساعدك؟",
  "رفعت صورة الهوية من يومين وللحين ما تم القبول",
  "تمت المراجعة الحين، تقدر تنشر وحدتك",
  "شكراً جزيلاً 🌹",
];

export const chatRooms = hosts.slice(0, 9).map((h, i) => ({
  _id: id("ch", i + 1),
  user: { _id: h._id, name: h.name, avatar: h.avatar, email: h.email },
  messages: chatLines.slice(0, 2 + (i % 4)).map((message, n) => ({
    _id: id("m", i * 10 + n + 1),
    sender: n % 2 === 0 ? h._id : "admin",
    message,
    createdAt: daysAgo(i + (5 - n) * 0.02),
  })),
}));

export const paymentFees = { fees: 10 };

export const admin = { name: "مدير النظام", email: "admin@zabnh.app" };

// Monthly series for the overview page. The real backend has no endpoint for
// this yet, so it is built from the mocked reservations.
export function monthlyStats(months = 12) {
  const result = [];
  const end = new Date(NOW);
  for (let m = months - 1; m >= 0; m--) {
    const from = new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth() - m, 1));
    const to = new Date(Date.UTC(from.getUTCFullYear(), from.getUTCMonth() + 1, 1));
    const inMonth = reservations.filter((r) => {
      const t = new Date(r.createdAt).getTime();
      return t >= from.getTime() && t < to.getTime();
    });
    const booked = inMonth.filter((r) => !r.status.startsWith("cancelled"));
    result.push({
      month: from.toISOString().slice(0, 7),
      bookings: booked.length,
      cancellations: inMonth.length - booked.length,
      revenue: booked.reduce((sum, r) => sum + r.total, 0),
    });
  }
  return result;
}

export { NOW, DAY };

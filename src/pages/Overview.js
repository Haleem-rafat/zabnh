import React from "react";
import { Link } from "react-router-dom";
import { FiUsers, FiHome, FiClock, FiTrendingUp, FiStar } from "react-icons/fi";
import useAxios from "../lib/use-axios";
import { authAxios, useMocks } from "../config/axios-config";
import api from "../api";
import routes from "../routes";
import Avatar from "../Component/common/Avatar";

const CHART_COLOR = "#7B5CB8";
const sar = new Intl.NumberFormat("ar-SA-u-nu-latn", { maximumFractionDigits: 0 });
const num = new Intl.NumberFormat("ar-SA-u-nu-latn");
const monthName = (key) =>
  new Date(`${key}-01T00:00:00Z`).toLocaleDateString("ar-SA-u-nu-latn", {
    month: "short",
    timeZone: "UTC",
  });

const Card = ({ title, action, children, className = "" }) => (
  <section className={`bg-white rounded-xl shadow p-6 ${className}`}>
    <header className="flex items-center justify-between mb-4">
      <h2 className="text-lg font-bold text-maincolor m-0">{title}</h2>
      {action}
    </header>
    {children}
  </section>
);

const StatTile = ({ icon: Icon, label, value, hint, to }) => {
  const body = (
    <div className="bg-white rounded-xl shadow p-5 flex items-center gap-4 h-full hover:shadow-md transition-shadow">
      <span className="w-12 h-12 rounded-full bg-[#F1ECF8] text-maincolor flex items-center justify-center shrink-0">
        <Icon size={22} />
      </span>
      <div>
        <p className="text-sm text-headtable m-0">{label}</p>
        <p className="text-2xl font-bold text-black m-0 mt-1">{value}</p>
        {hint && <p className="text-xs text-headtable m-0 mt-1">{hint}</p>}
      </div>
    </div>
  );
  return to ? <Link to={to} className="text-inherit hover:text-inherit">{body}</Link> : body;
};

function MonthlyChart({ data }) {
  const [active, setActive] = React.useState(null);
  const width = 640;
  const height = 240;
  const pad = { top: 16, right: 8, bottom: 28, left: 36 };
  const max = Math.max(...data.map((d) => d.bookings), 1);
  const step = Math.ceil(max / 4 / 5) * 5 || 1;
  const top = step * 4;
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const slot = plotW / data.length;
  const barW = Math.min(28, slot - 8);
  const y = (v) => pad.top + plotH - (v / top) * plotH;
  const peak = data.reduce((a, b) => (b.bookings > a.bookings ? b : a), data[0]);
  const hovered = active != null ? data[active] : null;

  return (
    <div className="relative" dir="ltr">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto"
        role="img"
        aria-label="عدد الحجوزات الشهرية خلال آخر ١٢ شهر"
        onMouseLeave={() => setActive(null)}
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <line
              x1={pad.left}
              x2={width - pad.right}
              y1={y(step * i)}
              y2={y(step * i)}
              stroke={i === 0 ? "#BDBDBD" : "#EEEEEE"}
              strokeWidth="1"
            />
            <text x={pad.left - 8} y={y(step * i) + 4} textAnchor="end" fontSize="11" fill="#878787">
              {step * i}
            </text>
          </g>
        ))}
        {data.map((d, i) => {
          const x = pad.left + i * slot + (slot - barW) / 2;
          const h = Math.max(plotH - (y(d.bookings) - pad.top), 0);
          const r = Math.min(4, h);
          return (
            <g key={d.month} onMouseEnter={() => setActive(i)}>
              <rect x={pad.left + i * slot} y={pad.top} width={slot} height={plotH} fill="transparent" />
              <path
                d={`M${x},${pad.top + plotH} v${-(h - r)} q0,${-r} ${r},${-r} h${barW - 2 * r} q${r},0 ${r},${r} v${h - r} z`}
                fill={CHART_COLOR}
                opacity={active == null || active === i ? 1 : 0.45}
              />
              <text x={x + barW / 2} y={height - 8} textAnchor="middle" fontSize="11" fill="#878787">
                {monthName(d.month)}
              </text>
              {d === peak && active == null && (
                <text x={x + barW / 2} y={y(d.bookings) - 6} textAnchor="middle" fontSize="11" fill="#333">
                  {d.bookings}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      {hovered && (
        <div
          className="absolute pointer-events-none bg-white border border-mangbo rounded-lg shadow px-3 py-2 text-sm"
          style={{
            left: `${((pad.left + (active + 0.5) * slot) / width) * 100}%`,
            top: 0,
            transform: "translateX(-50%)",
          }}
          dir="rtl"
        >
          <p className="font-bold m-0">{monthName(hovered.month)} {hovered.month.slice(0, 4)}</p>
          <p className="m-0">الحجوزات: {num.format(hovered.bookings)}</p>
          <p className="m-0">الإلغاءات: {num.format(hovered.cancellations)}</p>
          <p className="m-0">الإيراد: {sar.format(hovered.revenue)} ر.س</p>
        </div>
      )}
    </div>
  );
}

function CityBars({ data }) {
  const max = Math.max(...data.map((d) => d.properties), 1);
  const sorted = [...data].sort((a, b) => b.properties - a.properties);
  return (
    <ul className="m-0 p-0 list-none space-y-3">
      {sorted.map((d) => (
        <li key={d.city.en} title={`${d.city.ar}: ${d.properties} وحدة`}>
          <div className="flex justify-between text-sm mb-1">
            <span>{d.city.ar}</span>
            <span className="text-headtable">{num.format(d.properties)}</span>
          </div>
          <div className="h-2 rounded bg-[#F3F3F3]">
            <div
              className="h-2 rounded"
              style={{ width: `${(d.properties / max) * 100}%`, background: CHART_COLOR }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

const Skeleton = () => (
  <div className="grid gap-6 animate-pulse">
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="h-24 bg-white rounded-xl shadow" />
      ))}
    </div>
    <div className="h-72 bg-white rounded-xl shadow" />
  </div>
);

const Overview = () => {
  const { run, data, isLoading, isError } = useAxios({ data: null });

  React.useEffect(() => {
    run(authAxios.get(api.dashboard.overview));
  }, [run]);

  const change =
    data && data.incomePrevious30Days
      ? Math.round(((data.incomeLast30Days - data.incomePrevious30Days) / data.incomePrevious30Days) * 100)
      : null;

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-16 pb-16" dir="rtl">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
        <div>
          <h1 className="text-2xl font-bold m-0">نظرة عامة</h1>
          <p className="text-headtable m-0 mt-1">ملخص نشاط المنصة خلال آخر ١٢ شهر</p>
        </div>
        {useMocks && (
          <span className="text-xs bg-[#FFF6E5] text-[#8A5A00] border border-[#F5D9A8] rounded-full px-3 py-1">
            بيانات تجريبية
          </span>
        )}
      </div>

      {isError && <p className="text-redz">تعذر تحميل البيانات، حاول مرة أخرى.</p>}
      {(isLoading || !data) && !isError && <Skeleton />}

      {data && (
        <div className="grid gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            <StatTile
              icon={FiTrendingUp}
              label="إيراد آخر ٣٠ يوم"
              value={`${sar.format(data.incomeLast30Days)} ر.س`}
              hint={change != null && `${change >= 0 ? "▲" : "▼"} ${Math.abs(change)}٪ عن الشهر السابق`}
              to={routes.management}
            />
            <StatTile
              icon={FiUsers}
              label="المستخدمين"
              value={num.format(data.users)}
              hint={`${num.format(data.hosts)} مضيف`}
              to={routes.userlist}
            />
            <StatTile
              icon={FiHome}
              label="الوحدات المنشورة"
              value={num.format(data.publishedProperties)}
              hint={`من أصل ${num.format(data.properties)} وحدة`}
              to={routes.properties}
            />
            <StatTile
              icon={FiClock}
              label="طلبات بانتظار المراجعة"
              value={num.format(data.pendingProperties + data.pendingHosts)}
              hint={`${num.format(data.pendingProperties)} وحدة · ${num.format(data.pendingHosts)} مضيف`}
              to={routes.requests}
            />
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <Card title="الحجوزات الشهرية" className="xl:col-span-2">
              <MonthlyChart data={data.monthly} />
            </Card>
            <Card title="الوحدات حسب المدينة">
              <CityBars data={data.cityShare} />
            </Card>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <Card
              title="الأكثر حجزاً"
              action={<Link to={routes.properties} className="text-sm text-maincolor">عرض الكل</Link>}
            >
              <ul className="m-0 p-0 list-none divide-y divide-mangbo">
                {data.topProperties.map((p) => (
                  <li key={p._id}>
                    <Link
                      to={routes.propertiesdetail(p._id)}
                      className="flex items-center gap-4 py-3 text-inherit hover:text-maincolor"
                    >
                      <img src={p.picture} alt="" className="w-14 h-14 rounded-lg object-cover" loading="lazy" />
                      <div className="flex-1">
                        <p className="font-bold m-0">{p.name}</p>
                        <p className="text-sm text-headtable m-0">{p.city.ar}</p>
                      </div>
                      <div className="text-left text-sm">
                        <p className="m-0">{num.format(p.bookings)} حجز</p>
                        <p className="m-0 text-headtable flex items-center gap-1 justify-end">
                          {p.rate} <FiStar size={12} />
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </Card>

            <Card
              title="آخر الآراء"
              action={<Link to={routes.feedback} className="text-sm text-maincolor">عرض الكل</Link>}
            >
              <ul className="m-0 p-0 list-none divide-y divide-mangbo">
                {data.latestFeedback.map((f) => (
                  <li key={f._id} className="flex gap-3 py-3">
                    <Avatar name={f.name} />
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <p className="font-bold m-0">{f.name}</p>
                        <span className="text-xs text-headtable">
                          {new Date(f.createdAt).toLocaleDateString("en-GB")}
                        </span>
                      </div>
                      <p className="text-sm m-0 mt-1">{f.message}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
};

export default Overview;

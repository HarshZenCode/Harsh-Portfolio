import {
  BarChart3,
  Database,
  Heart,
  Kanban,
  Lock,
  Package,
  Search,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Table2,
  Terminal,
  Users,
} from 'lucide-react';

function EcommerceThumbnail() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-indigo-950/90 via-[#0b1122] to-slate-950 p-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-indigo-500/25 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-cyan-500/15 blur-2xl"
      />

      {/* Top mini storefront bar */}
      <div className="relative flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 backdrop-blur">
        <div className="flex items-center gap-1.5">
          <ShoppingBag className="h-3.5 w-3.5 text-indigo-300" />
          <span className="font-mono text-[10px] font-semibold tracking-wider text-indigo-100 uppercase">
            ZEVNUE
          </span>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          <Heart className="h-3 w-3 text-rose-300/80" />
          <ShoppingCart className="h-3 w-3 text-cyan-300/80" />
          <span className="rounded bg-indigo-500/20 px-1.5 py-0.5 font-mono text-[8px] text-indigo-200">
            JWT
          </span>
        </div>
      </div>

      {/* Abstract product grid */}
      <div className="relative mt-3 grid grid-cols-3 gap-2">
        {[
          'from-indigo-500/30 to-slate-800/60',
          'from-cyan-500/25 to-slate-800/60',
          'from-violet-500/30 to-slate-800/60',
        ].map((grad, i) => (
          <div
            key={i}
            className="rounded-lg border border-white/[0.08] bg-white/[0.03] p-2 transition-transform duration-300 group-hover:-translate-y-0.5"
          >
            <div className={`h-9 rounded-md bg-gradient-to-br ${grad}`} />
            <div className="mt-2 h-1.5 w-4/5 rounded-full bg-white/20" />
            <div className="mt-1 h-1.5 w-1/2 rounded-full bg-indigo-300/40" />
          </div>
        ))}
      </div>

      {/* Order tracking bar */}
      <div className="relative mt-3 flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#060a14]/70 px-3 py-2">
        <div className="flex items-center gap-1.5">
          <Package className="h-3.5 w-3.5 text-emerald-300" />
          <span className="font-mono text-[9px] text-slate-300">Order Flow</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="h-px w-4 bg-emerald-400/50" />
          <span className="h-2 w-2 rounded-full bg-indigo-400" />
          <span className="h-px w-4 bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-slate-600" />
        </div>
      </div>
    </div>
  );
}

function CrmThumbnail() {
  const columns = [
    { name: 'Leads', color: 'bg-cyan-400', cards: [true, true] },
    { name: 'Deals', color: 'bg-indigo-400', cards: [true, false] },
    { name: 'Won', color: 'bg-emerald-400', cards: [true] },
  ];

  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-cyan-950/75 via-[#091322] to-slate-950 p-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -left-8 h-32 w-32 rounded-full bg-cyan-500/20 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -bottom-8 h-28 w-28 rounded-full bg-indigo-500/20 blur-2xl"
      />

      {/* Top CRM bar */}
      <div className="relative flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 backdrop-blur">
        <div className="flex items-center gap-1.5">
          <Kanban className="h-3.5 w-3.5 text-cyan-300" />
          <span className="font-mono text-[10px] font-semibold tracking-wider text-cyan-100 uppercase">
            Pipeline
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Search className="h-3 w-3 text-slate-400" />
          <BarChart3 className="h-3 w-3 text-indigo-300" />
          <span className="inline-flex items-center gap-1 rounded bg-cyan-500/20 px-1.5 py-0.5 font-mono text-[8px] text-cyan-200">
            <Lock className="h-2.5 w-2.5" />
            HttpOnly
          </span>
        </div>
      </div>

      {/* Kanban columns */}
      <div className="relative mt-3 grid grid-cols-3 gap-2">
        {columns.map((col) => (
          <div
            key={col.name}
            className="rounded-lg border border-white/[0.08] bg-white/[0.025] p-2"
          >
            <div className="mb-2 flex items-center gap-1.5">
              <span className={`h-1.5 w-1.5 rounded-full ${col.color}`} />
              <span className="font-mono text-[9px] text-slate-300">{col.name}</span>
            </div>
            <div className="space-y-1.5">
              {col.cards.map((highlighted, i) => (
                <div
                  key={i}
                  className={`rounded-md border p-1.5 transition-transform duration-300 group-hover:translate-y-[-1px] ${
                    highlighted
                      ? 'border-cyan-400/20 bg-cyan-500/[0.08]'
                      : 'border-white/[0.06] bg-white/[0.03]'
                  }`}
                >
                  <div className="h-1.5 w-4/5 rounded-full bg-white/25" />
                  <div className="mt-1 h-1 w-1/2 rounded-full bg-white/15" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Decorative mini security strip */}
      <div className="relative mt-3 flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#060a14]/70 px-3 py-1.5 font-mono text-[9px] text-slate-400">
        <span className="inline-flex items-center gap-1 text-emerald-300">
          <ShieldCheck className="h-3 w-3" />
          RBAC &middot; CSRF
        </span>
        <span className="text-slate-500">CSV &middot; KPI</span>
      </div>
    </div>
  );
}

function EmsThumbnail() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-emerald-950/75 via-[#091518] to-slate-950 p-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 -right-8 h-32 w-32 rounded-full bg-emerald-500/20 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-8 h-24 w-24 rounded-full bg-teal-500/15 blur-2xl"
      />

      {/* Desktop window bar */}
      <div className="relative flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 backdrop-blur">
        <div className="flex items-center gap-1.5">
          <Terminal className="h-3.5 w-3.5 text-emerald-300" />
          <span className="font-mono text-[10px] font-semibold tracking-wider text-emerald-100 uppercase">
            Java App
          </span>
        </div>
        <div className="flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-slate-600" />
          <span className="h-2 w-2 rounded-full bg-slate-600" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
        </div>
      </div>

      {/* Abstract employee records table */}
      <div className="relative mt-3 overflow-hidden rounded-lg border border-white/[0.08] bg-[#060a14]/75">
        <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 font-mono text-[9px] text-slate-400">
          <span className="inline-flex items-center gap-1 text-emerald-300">
            <Table2 className="h-3 w-3" />
            employees
          </span>
          <span className="inline-flex items-center gap-1">
            <Users className="h-3 w-3 text-slate-500" />
            CRUD
          </span>
        </div>
        <div className="divide-y divide-white/[0.05] px-2.5">
          {[0, 1, 2].map((row) => (
            <div key={row} className="grid grid-cols-12 items-center gap-2 py-2">
              <div className="col-span-2 h-1.5 rounded-full bg-emerald-400/45" />
              <div className="col-span-5 h-1.5 rounded-full bg-white/20" />
              <div className="col-span-3 h-1.5 rounded-full bg-white/12" />
              <div className="col-span-2 flex justify-end">
                <span className="h-2 w-4 rounded bg-emerald-500/25" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* JDBC -> MySQL connector bar */}
      <div className="relative mt-3 flex items-center justify-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-[9px] text-slate-300">
        <span>MVC</span>
        <span className="text-emerald-400">&rarr;</span>
        <span>JDBC</span>
        <span className="text-emerald-400">&rarr;</span>
        <span className="inline-flex items-center gap-1 text-emerald-300">
          <Database className="h-3 w-3" />
          MySQL
        </span>
      </div>
    </div>
  );
}

export default function ProjectThumbnail({ type }) {
  if (type === 'ecommerce') return <EcommerceThumbnail />;
  if (type === 'crm') return <CrmThumbnail />;
  return <EmsThumbnail />;
}

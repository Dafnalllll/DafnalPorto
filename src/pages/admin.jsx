import { createElement, useMemo, useState } from "react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Clock3,
  ExternalLink,
  Eye,
  Files,
  FolderKanban,
  Layers3,
  Search,
  Sparkles,
  TrendingUp,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import AdminSidebar from "../components/admin/AdminSidebar";
import { projectsData } from "../data/projectsData";

const categories = [...new Set(projectsData.map((project) => project.category))];
const technologies = [
  ...new Set(projectsData.flatMap((project) => project.techStack)),
];
const publishedProjects = projectsData.filter((project) =>
  /DEPLOYED|ACTIVE/i.test(project.status)
);

const stats = [
  {
    label: "Total proyek",
    value: projectsData.length,
    detail: "Karya dalam portfolio",
    icon: FolderKanban,
  },
  {
    label: "Kategori",
    value: categories.length,
    detail: "Area keahlian",
    icon: Layers3,
  },
  {
    label: "Teknologi",
    value: technologies.length,
    detail: "Digunakan di seluruh proyek",
    icon: BriefcaseBusiness,
  },
  {
    label: "Proyek aktif",
    value: publishedProjects.length,
    detail: "Berstatus aktif atau deployed",
    icon: Sparkles,
  },
];

const categorySummary = categories
  .map((category) => ({
    name: category,
    count: projectsData.filter((project) => project.category === category)
      .length,
  }))
  .sort((first, second) => second.count - first.count);

const visitorMetrics = [
  { label: "Kunjungan", value: "1.284", icon: Eye },
  { label: "Pengunjung unik", value: "862", icon: UsersRound },
  { label: "Tampilan halaman", value: "2.417", icon: Files },
  { label: "Durasi rata-rata", value: "1m 48d", icon: Clock3 },
];

const visitorTrend = [
  { day: "Sen", visits: 72 },
  { day: "Sel", visits: 94 },
  { day: "Rab", visits: 68 },
  { day: "Kam", visits: 112 },
  { day: "Jum", visits: 86 },
  { day: "Sab", visits: 122 },
  { day: "Min", visits: 98 },
];

const popularPages = [
  { path: "/", label: "Landing page", views: "842" },
  { path: "/projects", label: "Proyek", views: "634" },
  { path: "/home", label: "Beranda", views: "418" },
];

const recentVisitors = [
  {
    id: "VIS-08A4",
    page: "/projects",
    device: "Desktop · Chrome",
    source: "Pencarian",
    time: "2 menit lalu",
  },
  {
    id: "VIS-31C9",
    page: "/",
    device: "Mobile · Safari",
    source: "Langsung",
    time: "8 menit lalu",
  },
  {
    id: "VIS-72D1",
    page: "/home",
    device: "Desktop · Firefox",
    source: "GitHub",
    time: "15 menit lalu",
  },
  {
    id: "VIS-5B20",
    page: "/projects",
    device: "Tablet · Chrome",
    source: "Langsung",
    time: "24 menit lalu",
  },
];

export default function Admin() {
  const [query, setQuery] = useState("");
  const formattedDate = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return projectsData;

    return projectsData.filter((project) =>
      [project.title, project.category, project.subtitle]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery)
    );
  }, [query]);

  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <AdminSidebar />

      <main className="min-w-0 flex-1 px-4 py-6 sm:px-7 sm:py-8 lg:px-10 lg:py-10">
        <div className="mx-auto max-w-7xl">
          <header className="mb-8 flex flex-col gap-5 border-b border-[var(--border-neutral)] pb-7 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-4 flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--primary)] shadow-[0_0_10px_var(--primary-glow)]" />
                Admin / Ringkasan
              </div>
              <h1 className="text-3xl font-semibold tracking-tight text-[var(--text-main)] sm:text-4xl">
                Selamat datang, Dafa.
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--text-muted)]">
                Ringkasan portfolio dan proyek yang sedang kamu tampilkan.
              </p>
            </div>

            <div className="flex items-center justify-between gap-4 sm:justify-end">
              <p className="font-mono text-xs capitalize text-[var(--text-subtle)]">
                {formattedDate}
              </p>
              <Link
                to="/home"
                className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[var(--primary-border)] bg-[var(--primary-bg)] px-3.5 py-2.5 text-xs font-semibold text-[var(--primary)] transition hover:bg-[var(--surface-raised)]"
              >
                Lihat portfolio
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </header>

          <section aria-label="Statistik portfolio" className="mb-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map(({ label, value, detail, icon: Icon }, index) => (
              <article
                key={label}
                className="relative overflow-hidden rounded-xl border border-[var(--border-neutral)] bg-[var(--surface-main)] p-5 transition hover:border-[var(--primary-border)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs text-[var(--text-muted)]">{label}</p>
                    <p className="mt-3 text-3xl font-semibold tracking-tight text-[var(--text-main)]">
                      {value.toString().padStart(2, "0")}
                    </p>
                  </div>
                  <span
                    className={`grid h-10 w-10 place-items-center rounded-lg border ${
                      index === 0
                        ? "border-[var(--primary-border)] bg-[var(--primary-bg)] text-[var(--primary)]"
                        : "border-[var(--border-neutral)] bg-[var(--surface-raised)] text-[var(--text-muted)]"
                    }`}
                  >
                    {createElement(Icon, {
                      className: "h-4 w-4",
                      "aria-hidden": true,
                    })}
                  </span>
                </div>
                <p className="mt-4 border-t border-[var(--border-neutral)] pt-3 text-[11px] text-[var(--text-subtle)]">
                  {detail}
                </p>
              </article>
            ))}
          </section>

          <section aria-labelledby="visitor-analytics-title" className="mb-8 space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="mb-2 flex items-center gap-2">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--primary)]">
                    Analytics
                  </p>
                  <span className="rounded-full border border-amber-400/40 bg-amber-400/10 px-2 py-0.5 font-mono text-[9px] font-semibold tracking-wider text-amber-300">
                    DEMO
                  </span>
                </div>
                <h2
                  id="visitor-analytics-title"
                  className="text-xl font-semibold text-[var(--text-main)]"
                >
                  Aktivitas pengunjung
                </h2>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  Contoh tampilan saja — data ini belum berasal dari pengunjung
                  sebenarnya.
                </p>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-subtle)]">
                7 hari terakhir · data simulasi
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {visitorMetrics.map(({ label, value, icon: Icon }) => (
                <article
                  key={label}
                  className="rounded-xl border border-[var(--border-neutral)] bg-[var(--surface-main)] p-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs text-[var(--text-muted)]">{label}</p>
                    {createElement(Icon, {
                      className: "h-4 w-4 text-[var(--primary)]",
                      "aria-hidden": true,
                    })}
                  </div>
                  <p className="mt-3 text-2xl font-semibold tracking-tight text-[var(--text-main)]">
                    {value}
                  </p>
                </article>
              ))}
            </div>

            <div className="grid gap-4 xl:grid-cols-[minmax(0,1.6fr)_minmax(17rem,0.8fr)]">
              <section className="rounded-xl border border-[var(--border-neutral)] bg-[var(--surface-main)] p-5">
                <div className="mb-6 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--text-main)]">
                      Tren kunjungan
                    </h3>
                    <p className="mt-1 text-xs text-[var(--text-subtle)]">
                      Jumlah sesi per hari
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--primary-border)] bg-[var(--primary-bg)] px-2.5 py-1 font-mono text-[10px] text-[var(--primary)]">
                    <TrendingUp className="h-3 w-3" aria-hidden="true" />
                    Simulasi
                  </span>
                </div>
                <div
                  role="img"
                  aria-label="Grafik simulasi jumlah kunjungan selama tujuh hari"
                  className="flex h-36 items-end justify-between gap-2 sm:gap-4"
                >
                  {visitorTrend.map(({ day, visits }) => (
                    <div
                      key={day}
                      className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                    >
                      <span className="font-mono text-[9px] text-[var(--text-subtle)]">
                        {visits}
                      </span>
                      <div className="flex h-24 w-full items-end rounded-t-md bg-[var(--surface-raised)]">
                        <div
                          className="w-full rounded-t-md bg-[var(--primary)] opacity-80 transition-opacity hover:opacity-100"
                          style={{
                            height: `${(visits / 122) * 100}%`,
                          }}
                        />
                      </div>
                      <span className="font-mono text-[9px] text-[var(--text-subtle)]">
                        {day}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-xl border border-[var(--border-neutral)] bg-[var(--surface-main)] p-5">
                <div className="mb-5">
                  <h3 className="text-sm font-semibold text-[var(--text-main)]">
                    Halaman populer
                  </h3>
                  <p className="mt-1 text-xs text-[var(--text-subtle)]">
                    Berdasarkan tampilan halaman · contoh
                  </p>
                </div>
                <ul className="space-y-4">
                  {popularPages.map(({ path, label, views }, index) => (
                    <li
                      key={path}
                      className="flex items-center gap-3"
                    >
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[var(--border-neutral)] bg-[var(--surface-raised)] font-mono text-[10px] text-[var(--text-muted)]">
                        0{index + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-medium text-[var(--text-main)]">
                          {label}
                        </p>
                        <p className="mt-1 font-mono text-[10px] text-[var(--text-subtle)]">
                          {path}
                        </p>
                      </div>
                      <span className="font-mono text-xs text-[var(--primary)]">
                        {views}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <section className="overflow-hidden rounded-xl border border-[var(--border-neutral)] bg-[var(--surface-main)]">
              <div className="flex flex-col gap-1 border-b border-[var(--border-neutral)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="text-sm font-semibold text-[var(--text-main)]">
                  Kunjungan terbaru
                </h3>
                <p className="text-[10px] text-[var(--text-subtle)]">
                  Identitas disamarkan · data pengunjung contoh
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[42rem] text-left">
                  <thead>
                    <tr className="border-b border-[var(--border-neutral)] font-mono text-[9px] uppercase tracking-wider text-[var(--text-subtle)]">
                      <th className="px-5 py-3 font-medium">Sesi</th>
                      <th className="px-5 py-3 font-medium">Halaman</th>
                      <th className="px-5 py-3 font-medium">Perangkat</th>
                      <th className="px-5 py-3 font-medium">Sumber</th>
                      <th className="px-5 py-3 font-medium">Waktu</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentVisitors.map((visitor) => (
                      <tr
                        key={visitor.id}
                        className="border-b border-[var(--border-neutral)] last:border-0"
                      >
                        <td className="px-5 py-3 font-mono text-[10px] text-[var(--primary)]">
                          {visitor.id}
                        </td>
                        <td className="px-5 py-3 text-xs text-[var(--text-main)]">
                          {visitor.page}
                        </td>
                        <td className="px-5 py-3 text-xs text-[var(--text-muted)]">
                          {visitor.device}
                        </td>
                        <td className="px-5 py-3 text-xs text-[var(--text-muted)]">
                          {visitor.source}
                        </td>
                        <td className="px-5 py-3 text-xs text-[var(--text-subtle)]">
                          {visitor.time}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </section>

          <div className="grid gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(17rem,0.8fr)]">
            <section
              id="project-library"
              aria-labelledby="project-library-title"
              className="min-w-0 overflow-hidden rounded-xl border border-[var(--border-neutral)] bg-[var(--surface-main)]"
            >
              <div className="flex flex-col gap-4 border-b border-[var(--border-neutral)] p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--primary)]">
                    Konten portfolio
                  </p>
                  <h2
                    id="project-library-title"
                    className="mt-2 text-lg font-semibold text-[var(--text-main)]"
                  >
                    Daftar proyek
                  </h2>
                </div>

                <label className="relative block sm:w-60">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-subtle)]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Cari proyek..."
                    aria-label="Cari proyek"
                    className="w-full rounded-lg border border-[var(--border-neutral)] bg-[var(--bg-main)] py-2.5 pl-9 pr-3 text-xs text-[var(--text-main)] outline-none transition placeholder:text-[var(--text-subtle)] focus:border-[var(--primary-border)]"
                  />
                </label>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[36rem] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[var(--border-neutral)] font-mono text-[10px] uppercase tracking-wider text-[var(--text-subtle)]">
                      <th className="px-5 py-3 font-medium">Nama proyek</th>
                      <th className="px-5 py-3 font-medium">Kategori</th>
                      <th className="px-5 py-3 font-medium">Tahun</th>
                      <th className="px-5 py-3 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProjects.map((project) => {
                      const isActive = /DEPLOYED|ACTIVE/i.test(project.status);

                      return (
                        <tr
                          key={project.id}
                          className="border-b border-[var(--border-neutral)] last:border-0 transition hover:bg-[var(--surface-raised)]"
                        >
                          <td className="px-5 py-4">
                            <Link
                              to="/projects"
                              className="group inline-flex items-center gap-2 text-sm font-medium text-[var(--text-main)] hover:text-[var(--primary)]"
                            >
                              {project.title}
                              <ExternalLink
                                className="h-3.5 w-3.5 text-[var(--text-subtle)] opacity-0 transition group-hover:opacity-100"
                                aria-hidden="true"
                              />
                            </Link>
                            <p className="mt-1 max-w-xs truncate text-xs text-[var(--text-subtle)]">
                              {project.subtitle}
                            </p>
                          </td>
                          <td className="px-5 py-4 text-xs text-[var(--text-muted)]">
                            {project.category}
                          </td>
                          <td className="px-5 py-4 font-mono text-xs text-[var(--text-muted)]">
                            {project.year}
                          </td>
                          <td className="px-5 py-4">
                            <span
                              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 font-mono text-[9px] tracking-wide ${
                                isActive
                                  ? "border-[var(--primary-border)] bg-[var(--primary-bg)] text-[var(--primary)]"
                                  : "border-[var(--border-neutral)] bg-[var(--surface-raised)] text-[var(--text-muted)]"
                              }`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  isActive
                                    ? "bg-[var(--primary)]"
                                    : "bg-[var(--text-subtle)]"
                                }`}
                              />
                              {project.status}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                    {filteredProjects.length === 0 && (
                      <tr>
                        <td
                          colSpan={4}
                          className="px-5 py-12 text-center text-sm text-[var(--text-muted)]"
                        >
                          Tidak ada proyek yang cocok dengan “{query}”.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="flex items-center justify-between border-t border-[var(--border-neutral)] px-5 py-3">
                <p className="text-[11px] text-[var(--text-subtle)]">
                  Menampilkan {filteredProjects.length} dari {projectsData.length} proyek
                </p>
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--primary)] hover:underline"
                >
                  Buka portfolio
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </section>

            <aside className="space-y-6">
              <section className="rounded-xl border border-[var(--border-neutral)] bg-[var(--surface-main)] p-5">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--primary)]">
                      Fokus karya
                    </p>
                    <h2 className="mt-2 text-lg font-semibold text-[var(--text-main)]">
                      Kategori proyek
                    </h2>
                  </div>
                  <Layers3
                    className="h-4 w-4 text-[var(--text-subtle)]"
                    aria-hidden="true"
                  />
                </div>

                <ul className="space-y-4">
                  {categorySummary.map(({ name, count }) => (
                    <li key={name}>
                      <div className="mb-2 flex items-center justify-between gap-3 text-xs">
                        <span className="text-[var(--text-muted)]">{name}</span>
                        <span className="font-mono text-[var(--text-subtle)]">
                          {count.toString().padStart(2, "0")}
                        </span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-[var(--surface-raised)]">
                        <div
                          className="h-full rounded-full bg-[var(--primary)]"
                          style={{
                            width: `${(count / projectsData.length) * 100}%`,
                          }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="relative overflow-hidden rounded-xl border border-[var(--primary-border)] bg-[var(--primary-bg)] p-5">
                <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full border border-[var(--primary-border)] opacity-40" />
                <div className="pointer-events-none absolute -right-1 top-0 h-20 w-20 rounded-full border border-[var(--primary-border)] opacity-40" />
                <div className="relative">
                  <span className="grid h-9 w-9 place-items-center rounded-lg border border-[var(--primary-border)] bg-[var(--surface-main)] text-[var(--primary)]">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h2 className="mt-4 text-base font-semibold text-[var(--text-main)]">
                    Terus berkembang
                  </h2>
                  <p className="mt-2 text-xs leading-5 text-[var(--text-muted)]">
                    Portfolio berisi {projectsData.length} proyek dari{" "}
                    {categories.length} kategori. Tambahkan karya terbaru agar
                    perjalananmu selalu terbarui.
                  </p>
                  <Link
                    to="/projects"
                    className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[var(--primary)] hover:underline"
                  >
                    Jelajahi semua karya
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </section>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}

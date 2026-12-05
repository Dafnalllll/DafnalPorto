import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ExternalLink,
  Eye,
  EyeOff,
  Pencil,
  FolderKanban,
  ImagePlus,
  Plus,
  Search,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import AdminSidebar from "../components/admin/AdminSidebar";
import { useToast } from "../components/toastContext";
import {
  deleteAdminProject,
  getAdminProjects,
  saveAdminProject,
  setAdminProjectPublished,
  subscribeToAdminProjects,
  updateAdminProject,
} from "../data/projectsStore";

const emptyForm = {
  title: "",
  subtitle: "",
  category: "",
  year: new Date().getFullYear(),
  description: "",
  technologies: "",
  image: "",
  github: "",
  link: "",
  problem: "",
  solution: "",
  objectives: "",
};

function optimizeImage(file) {
  if (!file.type.startsWith("image/")) {
    return Promise.reject(new Error("Pilih file gambar yang valid."));
  }

  const objectUrl = URL.createObjectURL(file);
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      const scale = Math.min(1, 1440 / Math.max(image.width, image.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.width * scale));
      canvas.height = Math.max(1, Math.round(image.height * scale));
      canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);

      let quality = 0.82;
      let dataUrl = canvas.toDataURL("image/jpeg", quality);
      while (dataUrl.length > 1_400_000 && quality > 0.5) {
        quality -= 0.08;
        dataUrl = canvas.toDataURL("image/jpeg", quality);
      }
      URL.revokeObjectURL(objectUrl);
      resolve(dataUrl);
    };
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Gambar tidak dapat dibaca. Coba file gambar lain."));
    };
    image.src = objectUrl;
  });
}

function Field({ label, className = "", ...props }) {
  return (
    <label className={`block space-y-2 ${className}`}>
      <span className="text-xs font-medium text-[var(--text-muted)]">{label}</span>
      <input
        {...props}
        className="w-full rounded-lg border border-[var(--border-neutral)] bg-[var(--bg-main)] px-3 py-2.5 text-sm text-[var(--text-main)] outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-bg)]"
      />
    </label>
  );
}

function TextArea({ label, className = "", ...props }) {
  return (
    <label className={`block space-y-2 ${className}`}>
      <span className="text-xs font-medium text-[var(--text-muted)]">{label}</span>
      <textarea
        {...props}
        className="min-h-24 w-full resize-y rounded-lg border border-[var(--border-neutral)] bg-[var(--bg-main)] px-3 py-2.5 text-sm leading-6 text-[var(--text-main)] outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-bg)]"
      />
    </label>
  );
}

export default function AdminProjects() {
  const showToast = useToast();
  const [projects, setProjects] = useState(getAdminProjects);
  const [query, setQuery] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editingProject, setEditingProject] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [imageBusy, setImageBusy] = useState(false);
  const [imageError, setImageError] = useState("");
  const [saveError, setSaveError] = useState("");

  useEffect(() => subscribeToAdminProjects(() => setProjects(getAdminProjects())), []);

  useEffect(() => {
    if (!deleteTarget) return undefined;
    const handleDialogKeyDown = (event) => {
      if (event.key === "Escape") setDeleteTarget(null);
    };
    window.addEventListener("keydown", handleDialogKeyDown);
    return () => window.removeEventListener("keydown", handleDialogKeyDown);
  }, [deleteTarget]);

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return projects;
    return projects.filter((project) =>
      [project.title, project.subtitle, project.category, ...(project.techStack || [])]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery)
    );
  }, [projects, query]);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function beginEdit(project) {
    setEditingProject(project);
    setForm({
      ...emptyForm,
      title: project.title || "",
      subtitle: project.subtitle || "",
      category: project.category || "",
      year: project.year || new Date().getFullYear(),
      description: project.description || "",
      technologies: (project.techStack || []).join(", "),
      image: project.image || "",
      github: project.github || "",
      link: project.link || "",
      problem: project.overview?.problem || "",
      solution: project.overview?.solution || "",
      objectives: (project.overview?.objectives || []).join("\n"),
    });
    setShowForm(true);
    setSaveError("");
    setImageError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleImageUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    setImageBusy(true);
    setImageError("");
    try {
      const image = await optimizeImage(file);
      setForm((current) => ({ ...current, image }));
    } catch (error) {
      setImageError(error.message);
    } finally {
      setImageBusy(false);
      event.target.value = "";
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSaveError("");

    const techStack = form.technologies
      .split(",")
      .map((technology) => technology.trim())
      .filter(Boolean);
    const image = form.image.trim() || "/dafnal.webp";
    const objectives = form.objectives
      .split("\n")
      .map((objective) => objective.trim())
      .filter(Boolean);
    const project = {
      ...(editingProject || {}),
      title: form.title.trim(),
      subtitle: form.subtitle.trim(),
      category: form.category.trim(),
      year: String(form.year),
      description: form.description.trim(),
      techStack,
      image,
      github: form.github.trim(),
      link: form.link.trim(),
      status: editingProject?.status || "DITERBITKAN // AKTIF",
      published: editingProject?.published !== false,
      overview: {
        ...editingProject?.overview,
        problem: form.problem.trim() || form.description.trim(),
        solution: form.solution.trim() || form.description.trim(),
        objectives,
      },
      architecture: {
        ...editingProject?.architecture,
        description:
          editingProject?.architecture?.description ||
          (techStack.length ? `Teknologi utama: ${techStack.join(", ")}.` : ""),
        components: techStack.length
          ? techStack
          : editingProject?.architecture?.components || [],
      },
      process: editingProject?.process || [],
      gallery: image.startsWith("data:")
        ? (editingProject?.gallery || []).filter(
            (item) => !item.src?.startsWith("data:")
          )
        : editingProject?.gallery?.length
        ? editingProject.gallery.map((item, index) =>
            index === 0 ? { ...item, src: image, caption: form.title.trim() } : item
          )
        : [],
      contributions: editingProject?.contributions || [],
      challenges: editingProject?.challenges || [],
      evaluation: {
        ...editingProject?.evaluation,
        metrics: editingProject?.evaluation?.metrics || [],
        findings: editingProject?.evaluation?.findings || form.description.trim(),
      },
    };

    try {
      if (editingProject) updateAdminProject(project);
      else saveAdminProject(project);
      setProjects(getAdminProjects());
      setForm(emptyForm);
      setEditingProject(null);
      setShowForm(false);
      showToast(
        editingProject
          ? `Proyek ${project.title} berhasil diperbarui.`
          : "Proyek berhasil diterbitkan dan ditambahkan ke portfolio."
      );
    } catch {
      setSaveError(
        "Penyimpanan browser penuh. Gunakan gambar lebih kecil atau URL gambar, lalu coba lagi."
      );
    }
  }

  function togglePublished(project) {
    setAdminProjectPublished(project, project.published === false);
    showToast(
      project.published === false
        ? `“${project.title}” sudah diterbitkan.`
        : `“${project.title}” disembunyikan dari portfolio publik.`
    );
  }

  function removeProject(project) {
    setDeleteTarget(project);
  }

  function confirmDelete() {
    if (!deleteTarget) return;
    deleteAdminProject(deleteTarget);
    setProjects(getAdminProjects());
    showToast(`Proyek ${deleteTarget.title} berhasil dihapus.`);
    setDeleteTarget(null);
  }

  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <AdminSidebar />
      <main className="min-w-0 flex-1 px-4 py-6 sm:px-7 sm:py-8 lg:px-10 lg:py-10">
        <div className="mx-auto max-w-7xl">
          <header className="mb-8 flex flex-col gap-5 border-b border-[var(--border-neutral)] pb-7 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-3 flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--primary)] shadow-[0_0_10px_var(--primary-glow)]" />
                Admin / Portofolio / Proyek
              </div>
              <h1 className="text-3xl font-semibold tracking-tight text-[var(--text-main)] sm:text-4xl">
                Kelola proyek
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--text-muted)]">
                Lihat proyek portfolio dan terbitkan karya baru ke halaman publik.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                if (showForm) {
                  setShowForm(false);
                  setEditingProject(null);
                  setForm(emptyForm);
                } else {
                  setShowForm(true);
                }
                setSaveError("");
              }}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--primary-border)] bg-[var(--primary-bg)] px-4 py-2.5 text-sm font-semibold text-[var(--primary)] transition hover:brightness-110"
            >
              {showForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  {showForm ? "Tutup formulir" : "Tambah proyek"}
            </button>
          </header>

          {showForm && (
            <form onSubmit={handleSubmit} className="mb-8 rounded-xl border border-[var(--primary-border)] bg-[var(--surface-main)] p-5 shadow-[0_0_24px_var(--primary-bg)] sm:p-7">
              <div className="mb-6 flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-[var(--primary-border)] bg-[var(--primary-bg)] text-[var(--primary)]">
                  <Upload className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-lg font-semibold text-[var(--text-main)]">{editingProject ? `Edit proyek: ${editingProject.title}` : "Data proyek baru"}</h2>
              <p className="mt-1 text-xs leading-5 text-[var(--text-muted)]">{editingProject ? "Simpan perubahan untuk memperbarui data proyek." : "Proyek akan langsung diterbitkan dan muncul di halaman portofolio."}</p>
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Nama proyek *" name="title" value={form.title} onChange={updateField} required placeholder="Contoh: Project Atlas" />
                <Field label="Subjudul *" name="subtitle" value={form.subtitle} onChange={updateField} required placeholder="Ringkasan singkat proyek" />
                <Field label="Kategori *" name="category" value={form.category} onChange={updateField} required list="project-categories" placeholder="Contoh: Web" />
                <datalist id="project-categories">
                  {[...new Set(projects.map((project) => project.category))].map((category) => <option key={category} value={category} />)}
                </datalist>
                <Field label="Tahun *" name="year" type="number" min="2000" max="2100" value={form.year} onChange={updateField} required />
                <Field label="Teknologi (pisahkan dengan koma)" name="technologies" value={form.technologies} onChange={updateField} placeholder="React, Tailwind CSS, Node.js" />
                <Field label="URL GitHub" name="github" type="url" value={form.github} onChange={updateField} placeholder="https://github.com/..." />
                <Field label="URL demo" name="link" type="url" value={form.link} onChange={updateField} placeholder="https://..." />
                <TextArea label="Deskripsi proyek *" name="description" value={form.description} onChange={updateField} required className="md:col-span-2" placeholder="Jelaskan tujuan dan fungsi proyek..." />
                <TextArea label="Masalah yang diselesaikan" name="problem" value={form.problem} onChange={updateField} placeholder="Konteks masalah sebelum proyek dibuat" />
                <TextArea label="Solusi" name="solution" value={form.solution} onChange={updateField} placeholder="Cara proyek menyelesaikan masalah" />
                <TextArea label="Tujuan (satu tujuan per baris)" name="objectives" value={form.objectives} onChange={updateField} className="md:col-span-2" placeholder={"Mempermudah proses ...\nMeningkatkan ..."} />

                <div className="space-y-3 md:col-span-2">
                  <label className="block space-y-2">
                    <span className="text-xs font-medium text-[var(--text-muted)]">Gambar proyek</span>
                    <input
                      type="url"
                      name="image"
                      value={form.image.startsWith("data:") ? "" : form.image}
                      onChange={updateField}
                      placeholder="URL gambar (opsional)"
                      className="w-full rounded-lg border border-[var(--border-neutral)] bg-[var(--bg-main)] px-3 py-2.5 text-sm text-[var(--text-main)] outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-bg)]"
                    />
                  </label>
                  <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-[var(--primary-border)] px-4 py-3 text-xs text-[var(--text-muted)] transition hover:bg-[var(--primary-bg)] hover:text-[var(--primary)]">
                    <ImagePlus className="h-4 w-4" />
                    {imageBusy ? "Mengoptimalkan gambar..." : form.image.startsWith("data:") ? "Gambar berhasil dimuat · pilih untuk mengganti" : "Atau unggah gambar dari perangkat"}
                    <input type="file" accept="image/*" className="sr-only" onChange={handleImageUpload} disabled={imageBusy} />
                  </label>
                  {imageError && <p role="alert" className="text-xs text-rose-400">{imageError}</p>}
                  {form.image.startsWith("data:") && <img src={form.image} alt="Pratinjau gambar proyek" className="h-36 w-full rounded-lg border border-[var(--border-neutral)] object-cover sm:w-64" />}
                </div>
              </div>

              {saveError && <p role="alert" className="mt-5 rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">{saveError}</p>}
              <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-[var(--border-neutral)] pt-5">
                <button type="button" onClick={() => { setShowForm(false); setEditingProject(null); setForm(emptyForm); }} className="rounded-lg border border-[var(--border-neutral)] px-4 py-2.5 text-sm text-[var(--text-muted)] transition hover:bg-[var(--surface-raised)]">Batal</button>
                <button type="submit" disabled={imageBusy} className="inline-flex items-center gap-2 rounded-lg border border-[var(--primary-border)] bg-[var(--primary-bg)] px-4 py-2.5 text-sm font-semibold text-[var(--primary)] transition hover:brightness-110 disabled:cursor-wait disabled:opacity-50">
                  {editingProject ? <Pencil className="h-4 w-4" /> : <Upload className="h-4 w-4" />}
                  {editingProject ? "Simpan perubahan" : "Terbitkan proyek"}
                </button>
              </div>
            </form>
          )}

          <section className="overflow-hidden rounded-xl border border-[var(--border-neutral)] bg-[var(--surface-main)]">
            <div className="flex flex-col gap-4 border-b border-[var(--border-neutral)] p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <FolderKanban className="h-4 w-4 text-[var(--primary)]" />
                  <h2 className="font-semibold text-[var(--text-main)]">Semua proyek</h2>
                </div>
                <p className="mt-1 text-xs text-[var(--text-subtle)]">{projects.length} proyek · {projects.filter((project) => project.published !== false).length} tampil publik</p>
              </div>
              <label className="relative block w-full sm:max-w-xs">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-subtle)]" />
                <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari proyek..." className="w-full rounded-lg border border-[var(--border-neutral)] bg-[var(--bg-main)] py-2.5 pl-9 pr-3 text-sm text-[var(--text-main)] outline-none focus:border-[var(--primary)]" />
              </label>
            </div>

            <div className="divide-y divide-[var(--border-neutral)]">
              {filteredProjects.map((project) => (
                <article key={project.id} className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5">
                  <img src={project.image || "/dafnal.webp"} alt="" className="h-20 w-full rounded-lg border border-[var(--border-neutral)] object-cover sm:w-32" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-[var(--text-main)]">{project.title}</h3>
                      <span className={`rounded-full border px-2 py-0.5 font-mono text-[9px] tracking-wide ${project.published === false ? "border-[var(--border-neutral)] text-[var(--text-subtle)]" : "border-[var(--primary-border)] bg-[var(--primary-bg)] text-[var(--primary)]"}`}>
                        {project.published === false ? "DRAFT" : "PUBLISHED"}
                      </span>
                      {project.builtIn && <span className="rounded-full border border-[var(--border-neutral)] px-2 py-0.5 font-mono text-[9px] text-[var(--text-subtle)]">BAWAAN</span>}
                    </div>
                    <p className="mt-1 text-xs text-[var(--text-muted)]">{project.subtitle}</p>
                    <p className="mt-2 line-clamp-2 text-xs leading-5 text-[var(--text-subtle)]">{project.description}</p>
                    <p className="mt-2 font-mono text-[10px] text-[var(--text-subtle)]">{project.category} · {project.year} · {(project.techStack || []).join(", ")}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 self-end sm:self-center">
                    <Link to="/projects" className="rounded-lg border border-[var(--border-neutral)] p-2 text-[var(--text-muted)] transition hover:border-[var(--primary-border)] hover:text-[var(--primary)]" aria-label={`Lihat portfolio publik: ${project.title}`} title="Lihat portfolio publik">
                      <ExternalLink className="h-4 w-4" />
                    </Link>
                    <>
                      <button type="button" onClick={() => beginEdit(project)} className="rounded-lg border border-[var(--border-neutral)] p-2 text-[var(--text-muted)] transition hover:border-[var(--primary-border)] hover:text-[var(--primary)]" aria-label={`Ubah ${project.title}`} title="Ubah proyek">
                        <Pencil className="h-4 w-4" />
                      </button>
                        <button type="button" onClick={() => togglePublished(project)} className="rounded-lg border border-[var(--border-neutral)] p-2 text-[var(--text-muted)] transition hover:border-[var(--primary-border)] hover:text-[var(--primary)]" aria-label={project.published === false ? `Terbitkan ${project.title}` : `Sembunyikan ${project.title}`} title={project.published === false ? "Terbitkan" : "Sembunyikan dari publik"}>
                          {project.published === false ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                        </button>
                        <button type="button" onClick={() => removeProject(project)} className="rounded-lg border border-[var(--border-neutral)] p-2 text-[var(--text-subtle)] transition hover:border-rose-500/50 hover:text-rose-400" aria-label={`Hapus ${project.title}`} title="Hapus proyek">
                          <Trash2 className="h-4 w-4" />
                        </button>
                    </>
                  </div>
                </article>
              ))}
              {filteredProjects.length === 0 && <p className="px-5 py-12 text-center text-sm text-[var(--text-muted)]">Tidak ada proyek yang cocok dengan pencarian.</p>}
            </div>
          </section>
        </div>
      </main>

      {deleteTarget && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setDeleteTarget(null);
          }}
        >
          <section
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-project-title"
            aria-describedby="delete-project-description"
            className="w-full max-w-md rounded-2xl border border-rose-500/40 bg-[var(--surface-main)] p-6 shadow-2xl"
          >
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-rose-500/40 bg-rose-500/10 text-rose-400">
                <AlertTriangle className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 id="delete-project-title" className="text-lg font-semibold text-[var(--text-main)]">
                  Hapus proyek?
                </h2>
                <p id="delete-project-description" className="mt-2 text-sm leading-6 text-[var(--text-muted)]">
                  Proyek <span className="font-semibold text-[var(--text-main)]">{deleteTarget.title}</span> akan dihapus dari daftar admin dan portfolio publik. Tindakan ini tidak dapat dibatalkan.
                </p>
              </div>
            </div>
            <div className="mt-7 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="rounded-lg border border-[var(--border-neutral)] px-4 py-2.5 text-sm font-medium text-[var(--text-muted)] transition hover:bg-[var(--surface-raised)] hover:text-[var(--text-main)]"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="inline-flex items-center gap-2 rounded-lg border border-rose-500/50 bg-rose-500/15 px-4 py-2.5 text-sm font-semibold text-rose-300 transition hover:bg-rose-500/25"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                Hapus proyek
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

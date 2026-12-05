import { projectsData } from "./projectsData";

const STORAGE_KEY = "dafa_portfolio_admin_projects_v1";
const CHANGE_EVENT = "adminprojectschange";

function readState() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    // Migrate the first version, which stored only newly added projects.
    if (Array.isArray(stored)) {
      return { custom: stored, overrides: {}, deleted: [] };
    }
    return {
      custom: Array.isArray(stored.custom) ? stored.custom : [],
      overrides: stored.overrides && typeof stored.overrides === "object"
        ? stored.overrides
        : {},
      deleted: Array.isArray(stored.deleted) ? stored.deleted : [],
    };
  } catch {
    return { custom: [], overrides: {}, deleted: [] };
  }
}

export function getSavedProjects() {
  return readState().custom;
}

export function getAdminProjects() {
  const state = readState();
  return [
    ...projectsData
      .filter((project) => !state.deleted.includes(project.id))
      .map((project) => ({
        ...project,
        ...state.overrides[project.id],
        published: state.overrides[project.id]?.published !== false,
        builtIn: true,
      })),
    ...state.custom.map((project) => ({ ...project, builtIn: false })),
  ];
}

export function getPublishedProjects() {
  const state = readState();
  return [
    ...projectsData
      .filter((project) => !state.deleted.includes(project.id))
      .map((project) => ({
        ...project,
        ...state.overrides[project.id],
        adminOverride: Boolean(state.overrides[project.id]),
      }))
      .filter((project) => project.published !== false),
    ...state.custom.filter((project) => project.published !== false),
  ];
}

function persistState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function saveAdminProject(project) {
  const state = readState();
  const highestId = [...projectsData, ...state.custom].reduce(
    (highest, item) => Math.max(highest, Number(item.id) || 0),
    0
  );
  const savedProject = {
    ...project,
    id: String(highestId + 1).padStart(2, "0"),
    published: true,
    createdAt: new Date().toISOString(),
  };

  persistState({ ...state, custom: [...state.custom, savedProject] });
  return savedProject;
}

export function updateAdminProject(project) {
  const state = readState();
  if (project.builtIn || projectsData.some((item) => item.id === project.id)) {
    const updates = { ...project };
    delete updates.builtIn;
    persistState({
      ...state,
      overrides: {
        ...state.overrides,
        [project.id]: { ...state.overrides[project.id], ...updates },
      },
    });
    return;
  }

  persistState({
    ...state,
    custom: state.custom.map((item) =>
      item.id === project.id ? { ...item, ...project } : item
    ),
  });
}

export function setAdminProjectPublished(project, published) {
  updateAdminProject({ ...project, published });
}

export function deleteAdminProject(project) {
  const state = readState();
  if (project.builtIn || projectsData.some((item) => item.id === project.id)) {
    persistState({
      ...state,
      deleted: [...new Set([...state.deleted, project.id])],
      overrides: Object.fromEntries(
        Object.entries(state.overrides).filter(([id]) => id !== project.id)
      ),
    });
    return;
  }

  persistState({
    ...state,
    custom: state.custom.filter((item) => item.id !== project.id),
  });
}

export function subscribeToAdminProjects(callback) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

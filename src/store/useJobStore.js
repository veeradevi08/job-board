import { create } from "zustand";

const getBookmarks = () =>
  JSON.parse(localStorage.getItem("bookmarkedJobs") || "[]");

export const useJobStore = create((set, get) => ({
  viewMode: "grid",
  jobType: "",
  skills: [],
  salary: [0, 200000],
  search: "",
  page: 1,
  bookmarks: getBookmarks(),

  setViewMode: (mode) => set({ viewMode: mode }),
  setJobType: (type) => set({ jobType: type, page: 1 }),
  setSkills: (skills) => set({ skills, page: 1 }),
  setSalary: (salary) => set({ salary, page: 1 }),
  setSearch: (search) => set({ search, page: 1 }),
  nextPage: () => set({ page: get().page + 1 }),
  prevPage: () => set({ page: Math.max(1, get().page - 1) }),

  clearFilters: () =>
    set({
      jobType: "",
      skills: [],
      salary: [0, 200000],
      search: "",
      page: 1
    }),

  toggleBookmark: (id) => {
    const updated = get().bookmarks.includes(id)
      ? get().bookmarks.filter((b) => b !== id)
      : [...get().bookmarks, id];

    localStorage.setItem("bookmarkedJobs", JSON.stringify(updated));
    set({ bookmarks: updated });
  }
}));

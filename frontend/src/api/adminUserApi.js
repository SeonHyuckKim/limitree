import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080",
});

/** ✅ 백엔드 API 준비 전에는 true */
const USE_MOCK = true;

const DUMMY = Array.from({ length: 37 }).map((_, i) => ({
  id: i + 1,
  name: `사용자${i + 1}`,
  email: `user${i + 1}@test.com`,
  phone: `010-1234-${String(i + 1).padStart(4, "0")}`,
  role: i % 10 === 0 ? "ADMIN" : "USER",
  status: i % 7 === 0 ? "SUSPENDED" : "ACTIVE",
  createdAt: "2026-01-01",
}));

export async function fetchUsers({ page, size, keyword }) {
  if (USE_MOCK) {
    const k = (keyword || "").trim().toLowerCase();

    const filtered = !k
      ? DUMMY
      : DUMMY.filter(
          (u) =>
            u.name.toLowerCase().includes(k) ||
            u.email.toLowerCase().includes(k)
        );

    // page는 0-base
    const start = page * size;
    const content = filtered.slice(start, start + size);

    return {
      data: {
        content,
        totalElements: filtered.length,
      },
    };
  }

  // ✅ 백엔드 API 생기면 이 라인이 동작
  return api.get("/api/admin/users", {
    params: { page, size, keyword },
  });
}

import axios from "axios";

/* ======================
   axios 인스턴스
   (세션 쿠키 포함)
====================== */
const api = axios.create({
  baseURL: "http://localhost:8080",
  withCredentials: true, // ⭐ 세션 로그인 필수
});

/* ======================
   MOCK 전환 스위치
====================== */
const USE_MOCK = true;

/* ======================
   Dummy Data
====================== */
const DUMMY = Array.from({ length: 37 }).map((_, i) => ({
  id: i + 1,
  name: `사용자${i + 1}`,
  email: `user${i + 1}@test.com`,
  phone: `010-1234-${String(i + 1).padStart(4, "0")}`,
  role: i % 10 === 0 ? "ADMIN" : "USER",
  status: i % 7 === 0 ? "SUSPENDED" : "ACTIVE",
  createdAt: "2026-01-01",
}));

/* ======================
   회원 리스트 조회
====================== */
export async function fetchUsers({ page, size, keyword }) {
  // 1️⃣ MOCK 모드
  if (USE_MOCK) {
    const k = (keyword || "").trim().toLowerCase();

    const filtered = !k
      ? DUMMY
      : DUMMY.filter(
          (u) =>
            u.name.toLowerCase().includes(k) ||
            u.email.toLowerCase().includes(k)
        );

    const start = page * size; // page는 0-base
    const content = filtered.slice(start, start + size);

    return {
      data: {
        content,
        totalElements: filtered.length,
      },
    };
  }

  // 2️⃣ REAL API (현재 백엔드 기준)
  // ⚠️ /user 는 page/size/keyword 지원 안 함
  const res = await api.get("/user");

  /*
    백엔드 응답 구조:
    {
      status: ...,
      message: ...,
      data: [UserDto, UserDto, ...]
    }
  */

  return {
    data: {
      content: res.data.data,        // 회원 리스트
      totalElements: res.data.data.length,
    },
  };
}

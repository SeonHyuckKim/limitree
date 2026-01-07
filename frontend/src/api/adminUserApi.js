import { userListAction } from "./userApi";

const USE_MOCK = false; // ✅ 이제 실데이터로!

export async function fetchUsers({ page, size, keyword }) {
  if (USE_MOCK) {
    // (기존 DUMMY 로직 있으면 그대로 둬도 됨)
  }

  // ✅ 백엔드에서 전체 리스트 가져오기
  const res = await userListAction();

  // res.data 가 회원 리스트 배열
  const all = Array.isArray(res.data) ? res.data : [];

  // ✅ 프론트에서 검색 + 페이징(백엔드가 아직 page/keyword 미지원이므로)
  const k = (keyword || "").trim().toLowerCase();
  const filtered = !k
    ? all
    : all.filter(
        (u) =>
          (u.name || "").toLowerCase().includes(k) ||
          (u.email || "").toLowerCase().includes(k) ||
          (u.userId || "").toLowerCase().includes(k)
      );

  const start = page * size; // page는 0-base
  const content = filtered.slice(start, start + size);

  // ✅ UserListPage가 기대하는 형태로 반환
  return {
    data: {
      content: content.map((u, idx) => ({
        // 테이블에서 쓰는 키들에 맞춰 매핑
        id: u.id ?? u.userNo ?? idx + 1,   // 백엔드 필드명에 따라 조정
        name: u.name,
        email: u.email,
        phone: u.phone ?? u.mobile ?? "-", // 없으면 "-"
        role: u.role ?? "USER",
        status: u.status ?? "ACTIVE",
        createdAt: u.createdAt ?? u.createDate ?? "-",
        userId: u.userId, // 필요하면 유지
      })),
      totalElements: filtered.length,
    },
  };
}

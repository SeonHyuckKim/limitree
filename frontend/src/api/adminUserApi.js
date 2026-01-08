import { userListAction, userView,  adminUserDeleteAction } from "./userApi";

export async function fetchUsers({ page, size, keyword }) {
  const res = await userListAction();
  console.log("####",res);
  const all = Array.isArray(res?.data) ? res.data : [];

  const k = (keyword || "").trim().toLowerCase();
  const filtered = !k
    ? all
    : all.filter((u) => {
        const name = String(u?.name || "").toLowerCase();
        const email = String(u?.email || "").toLowerCase();
        const userId = String(u?.userId || "").toLowerCase();
        return name.includes(k) || email.includes(k) || userId.includes(k);
      });

  const start = page * size;
  const content = filtered.slice(start, start + size);

  return {
    data: {
      content: content.map((u, idx) => ({
        id: start + idx + 1, 
        userId: u.userId,
        name: u.name,
        email: u.email,

        phone: "-",
        role: "USER",
        status: "ACTIVE",
        createdAt: "-",
      })),
      totalElements: filtered.length,
    },
  };
}

/**
 * 2) 회원 상세(시도)
 * userView(userId) -> { status, message, data:{...} }
 * ⚠ 현재 백엔드 구조상 선택 유저 조회가 안 될 수 있음(세션 유저만 반환)
 */
export async function fetchUserDetail(userId) {
  const res = await userView(userId);
  return res; // 그대로 넘김 (status/message/data 포함)
}

/**
 * 3) 회원 삭제(시도)
 * userDeleteAction(userId) -> { status, message, data }
 * ⚠ 현재 백엔드 구조상 선택 유저 삭제가 아니라 세션 유저 삭제일 수 있어 위험
 */
export async function deleteUser(userId) {
  const res = await adminUserDeleteAction(userId);
  return res;
}




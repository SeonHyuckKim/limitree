// userApi.js (추가/수정 예시)
import { getCookie } from "../util/cookieUtil";
import * as ResponseStatusCode from "./ResponseStatusCode";
import * as ResponseMessage from "../api/ResponseMessage";

export const BACKEND_SERVER = "http://localhost:8080";

function getAuthOrError() {
  const memberStr = getCookie("member");
  const member = memberStr ? JSON.parse(memberStr) : null;

  if (!member?.accessToken) {
    return {
      ok: false,
      error: {
        data: {},
        status: ResponseStatusCode.ERROR_NOT_FOUND_ACCESS_TOKEN,
        message: ResponseMessage.ERROR_NOT_FOUND_ACCESS_TOKEN,
      },
    };
  }
  return { ok: true, accessToken: member.accessToken };
}

/** ✅ 어드민: 회원 목록 */
export const userListAction = async () => {
  const member = JSON.parse(getCookie("member"));
  const res = await fetch(`${BACKEND_SERVER}/user`, {
    method: "GET",
    headers: { Authorization: `Bearer ${member.accessToken}` }
  });
  return await res.json();
};

/** ✅ 어드민: 회원 1명 상세 */
export const adminUserViewAction = async (userId) => {
  const auth = getAuthOrError();
  if (!auth.ok) return auth.error;

  const res = await fetch(`${BACKEND_SERVER}/admin/users/${userId}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${auth.accessToken}`,
      "Content-type": "application/json",
    },
  });
  return await res.json();
};

/** ✅ 어드민: 회원 삭제 */
export const adminUserDeleteAction = async (userId) => {
  const auth = getAuthOrError();
  if (!auth.ok) return auth.error;

  const res = await fetch(`${BACKEND_SERVER}/admin/users/${userId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${auth.accessToken}`,
      "Content-type": "application/json",
    },
  });
  return await res.json();
};

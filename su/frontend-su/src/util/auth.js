
// src/util/auth.js
import { getCookie } from "./cookieUtil";

export const getMemberFromCookie = () => {
  const memberStr = getCookie("member");
  if (!memberStr) return null;
  try {
    return JSON.parse(memberStr);
  } catch {
    return null;
  }
};

export const hasAdminRole = (member) => {
  const roles = member?.roleNames || member?.roles || [];
  // roles가 문자열 배열이든 enum 객체든 대비
  const roleStrings = roles.map((r) => (typeof r === "string" ? r : r?.name ?? String(r)));
  return roleStrings.includes("ADMIN") || roleStrings.includes("ROLE_ADMIN");
};

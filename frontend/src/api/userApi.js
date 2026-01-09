const BACKEND_SERVER = 'http://localhost:8080';

export const userDeleteAction = async (userId) => {
  const response = await fetch(`${BACKEND_SERVER}/user/${userId}`, {
    method: "DELETE",
    credentials: "include" // ✅ 세션 쿠키 포함
  });
  return await response.json();
};

export const userView = async (userId) => {
  const response = await fetch(`${BACKEND_SERVER}/user/${userId}`, {
    credentials: "include" // ✅
  });
  return await response.json();
};

export const userWriteAction = async (sendJsonObject) => {
  const response = await fetch(`${BACKEND_SERVER}/user`, {
    method: 'POST',
    headers: {
      'Content-type': 'application/json'
    },
    credentials: "include", // ✅
    body: JSON.stringify(sendJsonObject)
  });
  return await response.json();
};

export const userModifyAction = async (sendJsonObject) => {
  const response = await fetch(`${BACKEND_SERVER}/user/${sendJsonObject.userId}`, {
    method: 'PUT',
    headers: {
      'Content-type': 'application/json'
    },
    credentials: "include", // ✅
    body: JSON.stringify(sendJsonObject)
  });
  return await response.json();
};

export const userLoginCheck = async () => {
  const response = await fetch(`${BACKEND_SERVER}/user/login`, {
    method: 'GET',
    credentials: "include" // ⭐⭐⭐ 제일 중요
  });
  return await response.json();
};

export const userLogoutAction = async () => {
  const response = await fetch(`${BACKEND_SERVER}/user/logout`, {
    method: 'GET',
    credentials: "include" // ✅
  });
  return await response.json();
};

export const userLoginAction = async (sendJsonObject) => {
  const response = await fetch(`${BACKEND_SERVER}/user/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    credentials: "include", // ⭐ 로그인 시 세션 생성
    body: `userId=${sendJsonObject.userId}&password=${sendJsonObject.password}`
  });
  return await response.json();
};
export const userListAction = async () => {
  const response = await fetch(`${BACKEND_SERVER}/admin/users`, {
    method: "GET",
    credentials: "include",
  });
  return await response.json();
};


export const adminUserDeleteAction = async (userId) => {
  const response = await fetch(`${BACKEND_SERVER}/admin/users/${userId}`, {
    method: "DELETE",
    credentials: "include",
      });
  return await response.json();
};
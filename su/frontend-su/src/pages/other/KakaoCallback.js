import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { setCookie } from "../../util/cookieUtil";
import { useUserContext } from "../../context/UserContext";

const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:8080";

export default function KakaoCallback() {
  const navigate = useNavigate();
  const { applyLogin } = useUserContext();
  const ranRef = useRef(false); // ✅ 중복 실행 방지

  useEffect(() => {
    if (ranRef.current) return;
    ranRef.current = true;

    const run = async () => {
      const code = new URLSearchParams(window.location.search).get("code");

      if (!code) {
        navigate("/login-register", { replace: true });
        return;
      }

      try {
        const res = await fetch(`${API_BASE}/api/member/kakao`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code }),
        });

        if (!res.ok) {
          throw new Error("KAKAO_LOGIN_FAILED");
        }

        const json = await res.json();

        const accessToken = json?.data?.accessToken;
        const refreshToken = json?.data?.refreshToken;

        if (!accessToken || !refreshToken) {
          throw new Error("TOKEN_MISSING");
        }

        localStorage.setItem("accessToken", accessToken);
        localStorage.setItem("refreshToken", refreshToken);
        setCookie("member", JSON.stringify(json.data), 1);
        // ✅ 여기! 상태 즉시 갱신
        applyLogin(json.data);
        navigate("/", { replace: true }); // ✅ code 제거
      } catch (e) {
        console.error(e);
        navigate("/login-register", { replace: true });
      }
    };

    run();
  }, [navigate, applyLogin]);

  return <div>카카오 로그인 처리 중...</div>;
}

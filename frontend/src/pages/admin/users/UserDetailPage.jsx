// src/pages/admin/users/UserDetailPage.jsx
import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { deleteUser, fetchUserDetail } from "../../../api/adminUserApi";

export default function UserDetailPage() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const { state } = useLocation(); // ✅ 목록에서 전달한 user

  const [loading, setLoading] = useState(!state);
  const [user, setUser] = useState(state ?? null);
  const [error, setError] = useState(null);

  useEffect(() => {
    // state가 있으면 바로 표시(추가 호출 불필요)
    if (state) return;

    // 직접 URL 진입/새로고침이면 API로 조회 시도
    const run = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetchUserDetail(userId);
        // fetchUserDetail는 {status,message,data} 그대로 반환
        if (res?.status >= 4000) {
          setError(res?.message || "회원 상세를 불러오지 못했습니다.");
          setUser(null);
          return;
        }

        // ⚠ 현재 백엔드는 선택 유저 조회가 아닐 수 있음
        setUser(res?.data ?? null);
      } catch (e) {
        console.error(e);
        setError("회원 상세를 불러오지 못했습니다.");
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    run();
  }, [userId, state]);

  const onDelete = async () => {
    // ✅ 현재 백엔드 구조에서는 위험해서 실제 삭제는 막는 게 안전
    alert(
      "현재 백엔드 /user 삭제는 세션 사용자 기준일 가능성이 있어 위험합니다.\n" +
        "관리자 삭제 API가 준비되면(/admin/users/{userId}) 그때 연결할게요."
    );

    // --- 백엔드가 관리자 삭제 API를 제공하면 아래 주석을 풀고 사용 ---
    // const ok = window.confirm(`정말로 '${userId}' 회원을 삭제할까요?`);
    // if (!ok) return;
    // try {
    //   const res = await deleteUser(userId);
    //   alert(res?.message || "삭제 완료");
    //   navigate("/admin/users");
    // } catch (e) {
    //   console.error(e);
    //   alert("삭제 실패");
    // }
  };

  if (loading) return <div style={{ padding: 24 }}>로딩 중...</div>;

  return (
    <div style={{ padding: 24, maxWidth: 720 }}>
      <h2 style={{ marginBottom: 16 }}>회원 상세</h2>

      {error && (
        <div style={{ marginBottom: 12, color: "crimson" }}>
          {error}
          <div style={{ fontSize: 12, marginTop: 6, color: "#666" }}>
            ※ 참고: 현재 백엔드는 <code>/user/{`{userId}`}</code>가 선택 유저 조회가 아니라
            세션 유저 조회로 구현되어 있을 수 있어요. (관리자용 API 필요)
          </div>
        </div>
      )}

      <div style={{ border: "1px solid #eee", borderRadius: 12, padding: 16 }}>
        <div style={{ display: "grid", gridTemplateColumns: "140px 1fr", rowGap: 10 }}>
          <div style={{ color: "#666" }}>USERID</div>
          <div style={{ fontWeight: 700 }}>{user?.userId ?? userId}</div>

          <div style={{ color: "#666" }}>이름</div>
          <div>{user?.name ?? "-"}</div>

          <div style={{ color: "#666" }}>이메일</div>
          <div>{user?.email ?? "-"}</div>

          {/* 미사용 컬럼은 유지 */}
          <div style={{ color: "#666" }}>연락처</div>
          <div>-</div>

          <div style={{ color: "#666" }}>권한</div>
          <div>USER</div>

          <div style={{ color: "#666" }}>상태</div>
          <div>ACTIVE</div>

          <div style={{ color: "#666" }}>가입일</div>
          <div>-</div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
        <button
          onClick={() => navigate("/admin/users")}
          style={{
            padding: "10px 14px",
            borderRadius: 10,
            border: "1px solid #e9ecef",
            background: "#fff",
            cursor: "pointer",
          }}
        >
          목록으로
        </button>

        <button
          onClick={onDelete}
          style={{
            padding: "10px 14px",
            borderRadius: 10,
            border: "1px solid #ffdddd",
            background: "#fff5f5",
            cursor: "pointer",
            color: "#c92a2a",
            marginLeft: "auto",
          }}
        >
          삭제
        </button>
      </div>
    </div>
  );
}

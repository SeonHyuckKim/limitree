import { Fragment } from "react";
import { Link, Outlet } from "react-router-dom";
import { useTranslation } from "react-i18next";

import SEO from "../../../components/seo";
import LayoutOne from "../../../layouts/LayoutOne";
import Breadcrumb from "../../../wrappers/breadcrumb/Breadcrumb";
import { useUserContext } from "../../../context/UserContext";
import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { deleteUser, fetchUserDetail } from "../../../api/adminUserApi";
import { userLoginCheck } from "../../../api/userApi";

const UserDetailPage = () => {
  const { t } = useTranslation();
  const { loginUser } = useUserContext();
  const { userId } = useParams();
    const navigate = useNavigate();
    const { state } = useLocation();
  
    const [loading, setLoading] = useState(!state);
    const [user, setUser] = useState(state ?? null);
    const [error, setError] = useState(null);
  
    const [me, setMe] = useState(null); // ✅ 현재 로그인 사용자(세션)
    const [deleting, setDeleting] = useState(false);
  
    // ✅ 현재 로그인 사용자 확인(삭제 안전장치용)
    useEffect(() => {
      const run = async () => {
        try {
          const res = await userLoginCheck(); // {status,message,data}
          if (res?.status === 2700 || res?.status === 2701) {
            setMe(res?.data ?? null);
          } else {
            setMe(null);
          }
        } catch {
          setMe(null);
        }
      };
      run();
    }, []);
  
    // ✅ state 있으면 바로 표시, 없으면 API 조회 시도
    useEffect(() => {
      if (state) return;
  
      const run = async () => {
        setLoading(true);
        setError(null);
        try {
          const res = await fetchUserDetail(userId); // {status,message,data}
          if (res?.status >= 4000) {
            setError(res?.message || "회원 상세를 불러오지 못했습니다.");
            setUser(null);
            return;
          }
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
  
     // ✅ 삭제 가능 여부(내 계정 삭제 방지)
    const isSelf = useMemo(() => {
      const myId = me?.userId;
      if (!myId) return false;
      return String(myId) === String(userId);
    }, [me, userId]);
  
    // ✅ 백엔드 관리자 삭제 API 준비 여부 토글 (지금은 false 유지)
    const ADMIN_DELETE_READY = true;
  
    const onDelete = async () => {
  
      console.log("삭제 클릭 userId:", userId);
      // 1) 내 계정 삭제 방지
      if (isSelf) {
        alert("본인 계정은 관리자 화면에서 삭제할 수 없도록 막아두었습니다.");
        return;
      }
  
      // 2) 백엔드 준비 안 됐으면 안내 후 종료
      if (!ADMIN_DELETE_READY) {
        alert(
          "현재 백엔드는 선택한 유저 삭제 API가 없습니다.\n" +
            "(/user DELETE는 세션 사용자 삭제일 수 있어 위험)\n\n" +
            "백엔드에 관리자 삭제 API가 생기면 연결할게요:\n" +
            "DELETE /admin/users/{userId}"
        );
        return;
      }
  
      // 3) 진짜 삭제(백엔드 준비되면 사용)
      const ok = window.confirm(`정말로 '${userId}' 회원을 삭제할까요?`);
      if (!ok) return;
  
      setDeleting(true);
      try {
        const res = await deleteUser(userId);
        alert(res?.message || "삭제 완료");
        navigate("/admin/users");
      } catch (e) {
        console.error(e);
        alert("삭제에 실패했습니다.");
      } finally {
        setDeleting(false);
      }
    };
  
    if (loading) return <div style={{ padding: 24 }}>로딩 중...</div>;
  

  return (
    <Fragment>
      <SEO titleTemplate="관리자 메뉴 모음" description="전체 메뉴" />

      <LayoutOne headerTop="visible">
        <Breadcrumb
          pages={[
            { label: t("breadcrumb.home"), path: process.env.PUBLIC_URL + "/" },
            { label: "관리자", path: process.env.PUBLIC_URL + "/admin" },
          ]}
        />
        {loginUser?.userId === "admin" && (
          <div style={{ padding: 24, maxWidth: 720 }}>
            <h2 style={{ marginBottom: 16 }}>회원 상세</h2>

            {error && (
              <div style={{ marginBottom: 12, color: "crimson" }}>
                {error}
                <div style={{ fontSize: 12, marginTop: 6, color: "#666" }}>
                  ※ 참고: 현재 백엔드 구조상 선택 유저 조회가 불가능할 수
                  있어요. (관리자용 API 필요)
                </div>
              </div>
            )}

            <div
              style={{
                border: "1px solid #eee",
                borderRadius: 12,
                padding: 16,
              }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "140px 1fr",
                  rowGap: 10,
                }}
              >
                <div style={{ color: "#666" }}>USERID</div>
                <div style={{ fontWeight: 700 }}>{user?.userId ?? userId}</div>

                <div style={{ color: "#666" }}>이름</div>
                <div>{user?.name ?? "-"}</div>

                <div style={{ color: "#666" }}>이메일</div>
                <div>{user?.email ?? "-"}</div>

                {/* 미사용 컬럼 유지 */}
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
                onClick={() => navigate("/admin-users")}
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
                disabled={deleting || isSelf}
                title={isSelf ? "본인 계정 삭제는 제한됩니다." : ""}
                style={{
                  padding: "10px 14px",
                  borderRadius: 10,
                  border: "1px solid #ffdddd",
                  background: deleting || isSelf ? "#fff0f0" : "#fff5f5",
                  cursor: deleting || isSelf ? "not-allowed" : "pointer",
                  color: "#c92a2a",
                  marginLeft: "auto",
                  opacity: deleting || isSelf ? 0.6 : 1,
                }}
              >
                {deleting ? "삭제 중..." : "삭제"}
              </button>
            </div>
          </div>
        )}
        <Outlet />
      </LayoutOne>
    </Fragment>
  );
};

export default UserDetailPage;

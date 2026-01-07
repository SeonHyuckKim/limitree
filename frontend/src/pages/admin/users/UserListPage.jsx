import { Fragment, useEffect, useMemo, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import SEO from "../../../components/seo";
import Breadcrumb from "../../../wrappers/breadcrumb/Breadcrumb";

import UserFilters from "../../../components/admin/users/UserFilters";
import UserTable from "../../../components/admin/users/UserTable";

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

export default function UserListPage() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const [keyword, setKeyword] = useState("");
  const [page, setPage] = useState(1); // 1-based
  const [size] = useState(10);
  const [loading] = useState(false);
  const [error] = useState(null);

  /* ======================
     Filtering & Paging
  ====================== */
  const filtered = useMemo(() => {
    const k = keyword.trim().toLowerCase();
    if (!k) return DUMMY;
    return DUMMY.filter(
      (u) =>
        u.name.toLowerCase().includes(k) ||
        u.email.toLowerCase().includes(k)
    );
  }, [keyword]);

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / size));
  const currentPage = Math.min(page, totalPages);

  const users = useMemo(() => {
    const start = (currentPage - 1) * size;
    return filtered.slice(start, start + size);
  }, [filtered, currentPage, size]);

  useEffect(() => {
    setPage(1);
  }, [keyword]);

  /* ======================
     Handlers
  ====================== */
  const onClickDetail = (user) => {
    navigate(`/admin/users/${user.id}`);
  };

  /* ======================
     Render
  ====================== */
  return (
    <Fragment>
      <SEO
        titleTemplate="회원 리스트"
        description="관리자 회원 관리 페이지"
      />

        <Breadcrumb
          pages={[
            { label: "홈", path: process.env.PUBLIC_URL + "/" },
            { label: "관리자", path: process.env.PUBLIC_URL + "/admin/users" },
            { label: "회원 리스트", path: process.env.PUBLIC_URL + pathname },
          ]}
        />

        {/* === Cart 스타일 메인 영역 === */}
        <div className="cart-main-area pt-90 pb-100">
          <div className="container">
            <h3 className="cart-page-title">회원 리스트</h3>

            {/* 검색 */}
            <UserFilters
              keyword={keyword}
              onChangeKeyword={setKeyword}
            />

            {error && (
              <div style={{ marginTop: 12, color: "crimson" }}>
                {error}
              </div>
            )}

            {/* 테이블 */}
            <div className="row">
              <div className="col-12">
                <div className="table-content table-responsive cart-table-content">
                  <UserTable
                    users={users}
                    loading={loading}
                    onClickDetail={onClickDetail}
                  />
                </div>
              </div>
            </div>

<div className="row">
  <div className="col-lg-12">
    <div
      className="cart-shiping-update-wrapper"
      style={{ justifyContent: "space-between", alignItems: "center" }}
    >
      {/* 이전 버튼 */}
      <div className="cart-clear">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={currentPage === 1}
          style={{
            opacity: currentPage === 1 ? 0.4 : 1,
            cursor: currentPage === 1 ? "not-allowed" : "pointer",
          }}
        >
          이전
        </button>
      </div>

      {/* 페이지 정보 */}
      <div>
        {currentPage} / {totalPages} (총 {total}명)
      </div>

      {/* 다음 버튼 */}
      <div className="cart-clear">
        <button
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={currentPage === totalPages}
          style={{
            opacity: currentPage === totalPages ? 0.4 : 1,
            cursor: currentPage === totalPages ? "not-allowed" : "pointer",
          }}
        >
          다음
        </button>
      </div>
    </div>
  </div>
</div>

          </div>
        </div>
    </Fragment>
  );
}

import { Fragment, useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import SEO from "../../../components/seo";
import Breadcrumb from "../../../wrappers/breadcrumb/Breadcrumb";

import UserFilters from "../../../components/admin/users/UserFilters";
import UserTable from "../../../components/admin/users/UserTable";

import { fetchUsers } from "../../../api/adminUserApi";

export default function UserListPage() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // 검색/페이징
  const [keyword, setKeyword] = useState("");
  const [page, setPage] = useState(1); // 1-base (UI용)
  const [size] = useState(10);

  // 실데이터 state
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);

  // 상태
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 검색어 바뀌면 1페이지로
  useEffect(() => {
    setPage(1);
  }, [keyword]);

  // ✅ 데이터 로드 (mock/real 공통)
  useEffect(() => {
    const run = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetchUsers({
          page: page - 1, // API는 0-base
          size,
          keyword,
        });
        setUsers(res.data.content);
        setTotal(res.data.totalElements);
      } catch (e) {
        setError("회원 목록을 불러오지 못했습니다.");
      } finally {
        setLoading(false);
      }
    };
    run();
  }, [page, size, keyword]);

  // total 기반 페이지 계산
  const totalPages = useMemo(() => {
    return Math.max(1, Math.ceil(total / size));
  }, [total, size]);

  const currentPage = Math.min(page, totalPages);

  // 상세 이동
  const onClickDetail = (user) => {
    navigate(`/admin/users/${user.id}`);
  };

  return (
    <Fragment>
      <SEO titleTemplate="회원 리스트" description="관리자 회원 관리 페이지" />

      <Breadcrumb
        pages={[
          { label: "홈", path: process.env.PUBLIC_URL + "/" },
          { label: "관리자", path: process.env.PUBLIC_URL + "/admin/users" },
          { label: "회원 리스트", path: process.env.PUBLIC_URL + pathname },
        ]}
      />

      <div className="cart-main-area pt-90 pb-100">
        <div className="container">
          <h3 className="cart-page-title">회원 리스트</h3>

          <UserFilters keyword={keyword} onChangeKeyword={setKeyword} />

          {error && (
            <div style={{ marginTop: 12, color: "crimson" }}>{error}</div>
          )}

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

          {/* ✅ 이전/다음 버튼 동일 디자인(다음 버튼 스타일로 통일) */}
          <div className="row">
            <div className="col-lg-12">
              <div
                className="cart-shiping-update-wrapper"
                style={{ justifyContent: "space-between", alignItems: "center" }}
              >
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

                <div>
                  {currentPage} / {totalPages} (총 {total}명)
                </div>

                <div className="cart-clear">
                  <button
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    style={{
                      opacity: currentPage === totalPages ? 0.4 : 1,
                      cursor:
                        currentPage === totalPages ? "not-allowed" : "pointer",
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

import { Fragment } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import SEO from '../../../components/seo';
import LayoutOne from '../../../layouts/LayoutOne';
import Breadcrumb from '../../../wrappers/breadcrumb/Breadcrumb';
import { useUserContext } from "../../../context/UserContext";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import UserFilters from "../../../components/admin/users/UserFilters";
import UserTable from "../../../components/admin/users/UserTable";
import { fetchUsers } from "../../../api/adminUserApi";

const UserListPage = () => {
    const { t } = useTranslation();
    const { loginUser } = useUserContext();
  const navigate = useNavigate();
  
    const [keyword, setKeyword] = useState("");
    const [page, setPage] = useState(1); // 1-base
    const [size] = useState(10);
  
    const [users, setUsers] = useState([]);
    const [total, setTotal] = useState(0);
  
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
  
    // keyword 바뀌면 1페이지
    useEffect(() => setPage(1), [keyword]);
  
    useEffect(() => {
      const run = async () => {
        setLoading(true);
        setError(null);
        try {
          const res = await fetchUsers({
            page: page - 1, // 0-base
            size,
            keyword,
          });
          console.log(res);
          setUsers(res.data.content);
          setTotal(res.data.totalElements);
        } catch (e) {
          console.error(e);
          setError("회원 목록을 불러오지 못했습니다.");
          setUsers([]);
          setTotal(0);
        } finally {
          setLoading(false);
        }
      };
      run();
    }, [page, size, keyword]);
  
    const totalPages = Math.max(1, Math.ceil(total / size));
    const currentPage = Math.min(page, totalPages);
  
    const onClickDetail = (user) => {
      // ✅ 클릭한 유저를 state로 전달 → 상세에서 즉시 표시 가능
      navigate(`/admin/users/${encodeURIComponent(user.userId)}`, { state: user });
    };
  
    const pillBtn = (disabled) => ({
      padding: "10px 18px",
      borderRadius: 999,
      border: "1px solid #e9ecef",
      background: disabled ? "#f1f3f5" : "#fff",
      cursor: disabled ? "not-allowed" : "pointer",
      minWidth: 92,
    });
  

  return (
    <Fragment>
      <SEO titleTemplate="관리자 메뉴 모음" description="전체 메뉴" />

      <LayoutOne headerTop="visible">
        <Breadcrumb
          pages={[
            { label: t('breadcrumb.home'), path: process.env.PUBLIC_URL + '/' },
            { label: '관리자', path: process.env.PUBLIC_URL + '/admin' },
          ]}
        />
        {loginUser?.userId === "admin" && (
        <div style={{ padding: 24 }}>
              <h2 style={{ marginBottom: 16 }}>회원 리스트</h2>
        
              <UserFilters keyword={keyword} onChangeKeyword={setKeyword} />
        
              {error && <div style={{ marginTop: 12, color: "crimson" }}>{error}</div>}
        
              <UserTable users={users} loading={loading} onClickDetail={onClickDetail} />
        
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 8,
                  marginTop: 24,
                  alignItems: "center",
                }}
              >
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  style={pillBtn(currentPage === 1)}
                >
                  이전
                </button>
        
                <span style={{ fontSize: 13 }}>
                  {currentPage} / {totalPages} (총 {total}명)
                </span>
        
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  style={pillBtn(currentPage === totalPages)}
                >
                  다음
                </button>
              </div>
            </div>
      )}
      <Outlet />
      </LayoutOne>
    </Fragment>
  );
};

export default UserListPage;

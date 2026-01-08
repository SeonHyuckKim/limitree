import { Fragment } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import SEO from '../../components/seo';
import LayoutOne from '../../layouts/LayoutOne';
import Breadcrumb from '../../wrappers/breadcrumb/Breadcrumb';
import { useUserContext } from "../../context/UserContext";

const AdminMenuList = () => {
  const { t } = useTranslation();
  const { loginUser } = useUserContext();
  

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
        <div>
          <Link to={ process.env.PUBLIC_URL+"/admin-users"} className="btn-hover">
            <button className="admin-list-btn">{t("admin.admin-user")}</button>
          </Link>
        </div>
      )}
       {loginUser?.userId === "admin" && (
        <div>
          <Link to={ process.env.PUBLIC_URL+"/admin-product"} className="btn-hover">
            <button className="admin-list-btn">{t("admin.admin-product")}</button>
          </Link>
        </div>
      )}
       {loginUser?.userId === "admin" && (
        <div>
          <Link to={ process.env.PUBLIC_URL+"/admin-order"} className="btn-hover">
            <button className="admin-list-btn">{t("admin.admin-order")}</button>
          </Link>
        </div>
      )}
       {loginUser?.userId === "admin" && (
        <div>
          <Link to={ process.env.PUBLIC_URL+"/admin-review-list"} className="btn-hover">
            <button className="admin-list-btn">{t("admin.admin-review")}</button>
          </Link>
        </div>
      )}
      <Outlet />
      </LayoutOne>
    </Fragment>
  );
};

export default AdminMenuList;

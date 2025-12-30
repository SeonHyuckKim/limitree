import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import clsx from "clsx";
import { useEffect, useState } from "react";

const NavMenu = ({ menuWhiteClass, sidebarMenu }) => {
  const { t } = useTranslation();
  const [categoryTree, setCategoryTree] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/categories/tree")
      .then((res) => res.json())
      .then((data) => setCategoryTree(data))
      .catch((err) => console.error("카테고리 불러오기 실패", err));
  }, []);

  const toShopByCat = (catName) =>
    process.env.PUBLIC_URL + `/shop-grid-filter?cat=${encodeURIComponent(catName)}`;

  return (
    <div
      className={clsx(
        sidebarMenu
          ? "sidebar-menu"
          : `main-menu ${menuWhiteClass ? menuWhiteClass : ""}`
      )}
    >
      <nav>
        <ul>
          {categoryTree.map((menu) => (
            <li key={menu.categoryId}>
              <Link to={toShopByCat(t(menu.nameKey))}>
                {t(menu.nameKey)}
                {menu.children?.length > 0 &&
                  (sidebarMenu ? (
                    <span>
                      <i className="fa fa-angle-right" />
                    </span>
                  ) : (
                    <i className="fa fa-angle-down" />
                  ))}
              </Link>

              {menu.children?.length > 0 && (
                <ul className="mega-menu mega-menu-padding">
                  <li>
                    <ul>
                      {menu.children.map((child) => (
                        <li key={child.categoryId}>
                          <Link to={toShopByCat(t(child.nameKey))}>
                            {t(child.nameKey)}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

NavMenu.propTypes = {
  menuWhiteClass: PropTypes.string,
  sidebarMenu: PropTypes.bool,
};

export default NavMenu;

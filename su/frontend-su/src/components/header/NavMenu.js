import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import clsx from "clsx";
import { useContext } from "react";
import { ShopGlobalCommonContext } from "../../App";
import useCategoryTree from "../../hooks/useCategoryTree";

const NavMenu = ({ menuWhiteClass, sidebarMenu }) => {
  const { t } = useTranslation();
  const { setSelectedCategory } = useContext(ShopGlobalCommonContext);

  const { categoryTree, loading, error } = useCategoryTree();

  if (loading) return null;
  if (error) return <div>카테고리를 불러올 수 없습니다.</div>;

  return (
    <div
      className={clsx(
        sidebarMenu
          ? "sidebar-menu"
          : `main-menu ${menuWhiteClass || ""}`
      )}
    >
      <nav>
        <ul>
          {categoryTree?.map((menu) => {
            const label = t(menu.nameKey); // ✅ 핵심

            return (
              <li key={menu.categoryId}>
                <Link
                  to={process.env.PUBLIC_URL + "/shop-grid-standard"}
                  onClick={() => setSelectedCategory(label)}
                >
                  {label}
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
                  <ul className="submenu">
                    <li>
                      <ul>
                        {menu.children.map((child) => {
                          const childLabel = t(child.nameKey); // ✅ 동일

                          return (
                            <li key={child.categoryId}>
                              <Link
                                to={
                                  process.env.PUBLIC_URL +
                                  "/shop-grid-standard"
                                }
                                onClick={() =>
                                  setSelectedCategory(childLabel)
                                }
                              >
                                {childLabel}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </li>
                  </ul>
                )}
              </li>
            );
          })}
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

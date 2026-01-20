import PropTypes from "prop-types";
import { useTranslation } from "react-i18next";
import { setActiveSort } from "../../helpers/product";
import { useContext } from "react";
import { ShopGlobalCommonContext } from "../../App";

const ShopCategories = ({ categories, getSortParams }) => {
  const { t } = useTranslation();
  const { selectedCategory, setSelectedCategory } =
    useContext(ShopGlobalCommonContext);

  const labelOf = (categoryKey) => categoryKey;

  return (
    <div className="sidebar-widget">
      <h4 className="pro-sidebar-title">{t("sidebar.categoriesTitle")}</h4>
      <div className="sidebar-widget-list mt-30">
        {categories && categories.length > 0 ? (
          <ul>
            {/* 전체 */}
            <li>
              <div className="sidebar-widget-list-left">
                <button
                  className={!selectedCategory ? "active" : ""}
                  onClick={(e) => {
                    setSelectedCategory(null);      // ✅ 추가
                    getSortParams("category", "");
                    setActiveSort(e);
                  }}
                >
                  <span className="checkmark" /> {t("sidebar.allCategories")}
                </button>
              </div>
            </li>

            {/* 카테고리 */}
            {categories.map((category, key) => (
              <li key={key}>
                <div className="sidebar-widget-list-left">
                  <button
                    className={
                      selectedCategory === category ? "active" : ""
                    }
                    onClick={(e) => {
                      setSelectedCategory(category); // ✅ 추가
                      getSortParams("category", category);
                      setActiveSort(e);
                    }}
                  >
                    <span className="checkmark" /> {labelOf(category)}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          t("sidebar.noCategories")
        )}
      </div>
    </div>
  );
};

ShopCategories.propTypes = {
  categories: PropTypes.array,
  getSortParams: PropTypes.func,
};

export default ShopCategories;

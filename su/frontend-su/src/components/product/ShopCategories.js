import PropTypes from "prop-types";
import { useTranslation } from "react-i18next";
import { setActiveSort } from "../../helpers/product";

const ShopCategories = ({ categories, getSortParams }) => {
  const { t } = useTranslation();

  const labelOf = (categoryKey) => {
    const k = `shopCategory.${categoryKey}`;
    const translated = t(k);
    // 번역 없으면 키 대신 원본값 표시
    return translated === k ? categoryKey : translated;
  };

  return (
    <div className="sidebar-widget">
      <h4 className="pro-sidebar-title">{t("sidebar.categoriesTitle")}</h4>
      <div className="sidebar-widget-list mt-30">
        {categories && categories.length > 0 ? (
          <ul>
            <li>
              <div className="sidebar-widget-list-left">
                <button
                  onClick={(e) => {
                    getSortParams("category", "");
                    setActiveSort(e);
                  }}
                >
                  <span className="checkmark" /> {t("sidebar.allCategories")}
                </button>
              </div>
            </li>

            {categories.map((category, key) => (
              <li key={key}>
                <div className="sidebar-widget-list-left">
                  <button
                    onClick={(e) => {
                      // 필터 값은 키(CLOTHES 등) 그대로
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

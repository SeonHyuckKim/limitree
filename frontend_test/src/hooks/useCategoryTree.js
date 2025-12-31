import { useEffect, useState } from "react";

const useCategoryTree = () => {
  const [categoryTree, setCategoryTree] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://localhost:8080/api/categories/tree")
      .then((res) => {
        if (!res.ok) {
          throw new Error("카테고리 조회 실패");
        }
        return res.json();
      })
      .then((data) => {
        setCategoryTree(data);
      })
      .catch((err) => {
        console.error(err);
        setError(err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return { categoryTree, loading, error };
};

export default useCategoryTree;

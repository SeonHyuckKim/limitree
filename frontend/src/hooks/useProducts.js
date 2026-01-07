import { useEffect, useState } from "react"
import * as productApi from "../api/productApi";

export const useProducts = ()=>{

    const [products, setProducts] = useState([]);
    /* const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null); */


/*     const fetchProducts = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await productListAction();
            console.log(data);
            setProducts(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }; */

      useEffect(() => {
        (async()=>{
            const productData = await productApi.productListAction();
            console.log(productData.data);
            setProducts(productData.data);
        })()
    }, []);
    
    return {products};
}
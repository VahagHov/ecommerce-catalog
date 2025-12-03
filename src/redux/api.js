import axios from "axios";
import { setProducts } from "./productsSlice";

export const fetchProducts = () => {
  return async (dispatch) => {
    try {
      const apiURL = "https://fakestoreapi.com/products";
      const res = await fetch(apiURL);
      const data = await res.json()
      console.log(data);

      dispatch(setProducts(data));

    } catch (err) {
      console.log("Failed to fetch products:", err);
    }
  };
};

export default fetchProducts;

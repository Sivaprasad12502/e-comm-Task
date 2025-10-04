import { createContext, useState } from "react";

export const Context = createContext();
const ContextProvider = (props) => {
  const [products, setProducts] = useState([]);
  const [allproducts, setAllProducts] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [itemOrdered, setitemOrdered] = useState([]);
  const [myOrder, setMyorder] = useState([]);
  const [searchproducts, setSearchProducts] = useState("");

  return (
    <Context.Provider
      value={{
        favorites,
        setFavorites,
        myOrder,
        setMyorder,
        products,
        setProducts,
        allproducts,
        setAllProducts,
        itemOrdered,
        setitemOrdered,
        searchproducts,
        setSearchProducts
      }}
    >
      {props.children}
    </Context.Provider>
  );
};
export default ContextProvider;

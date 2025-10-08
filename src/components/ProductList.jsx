import { useState, useRef, useEffect } from "react";
import { CustomButton } from "./CustomButton.jsx";
import iconAddProdToWishList from "../assets/imgs/icons/addProdToWishList.svg";
import "../style/ProductList.scss";

export default function ProductList({
  arrayWithProducts,
  functToChangeList,
  classNameForCard = "productList-card_product-map",
}) {
  const [activeBtn, setActiveBtn] = useState(null);
  const [displayOfProductList, setDisplayOfProductList] = useState(false);
  const productList = useRef(null);

  useEffect(() => {
    const handlerScroll = () => {
      if (!productList.current) return;

      const rect = productList.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const isVisible = rect.top < windowHeight && rect.bottom > 0;

      setDisplayOfProductList(isVisible);
    };

    handlerScroll();

    window.addEventListener("scroll", handlerScroll);
    window.addEventListener("resize", handlerScroll);

    return () => {
      window.removeEventListener("scroll", handlerScroll);
      window.removeEventListener("resize", handlerScroll);
    };
  }, []);

  function addProdToWishList(id) {
    functToChangeList((prev) => {
      const exists = prev.some((prod) => prod.id === id);
      const newList = exists ? prev : [...prev, arrayWithProducts[id]];

      localStorage.setItem("storage-with-wish-list", JSON.stringify(newList));

      return newList;
    });
  }

  return (
    <ul className="productList" ref={productList}>
      {arrayWithProducts.map((prod) => (
        <li
          key={prod.id}
          style={{ "--li": prod.id }}
          className={
            displayOfProductList
              ? `${classNameForCard} showList`
              : classNameForCard
          }
        >
          <img
            src={prod.imgURL}
            alt="product_img"
            className="product-map_prodPhoto"
          />

          <div className="product-map_productData">
            <h2 className="productData_name-prod">{prod.name}</h2>
            <p className="productData_details">{prod.details}</p>

            <div className="productData_price-block">
              <p className="price-block_price">{prod.price} грн</p>

              <CustomButton
                onClick={() => {
                  addProdToWishList(prod.id);
                  setActiveBtn(prod.id);
                  setTimeout(() => setActiveBtn(null), 1000);
                }}
                className={
                  activeBtn == prod.id
                    ? `custom-btn completionOfFunction`
                    : "custom-btn"
                }
              >
                {activeBtn == prod.id ? (
                  <img src={iconAddProdToWishList} />
                ) : (
                  <svg
                    viewBox="0 0 22 19"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                  >
                    <path
                      d="M15.7778 1C13.2982 1 11.8743 2.30695 11.2998 2.98929C11.1533 3.16341 10.8467 3.16341 10.7002 2.98929C10.1257 2.30695 8.70184 1 6.22222 1C3.37778 1 1 3.39342 1 6.23421C1 12.3185 9.67713 17.2769 10.8657 17.9276C10.952 17.9748 11.048 17.9748 11.1343 17.9276C12.3229 17.2769 21 12.3185 21 6.23421C21 3.39342 18.6222 1 15.7778 1Z"
                      stroke="white"
                      strokeWidth="2"
                    />
                  </svg>
                )}
              </CustomButton>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

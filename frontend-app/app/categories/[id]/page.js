"use client";

import axios from "axios";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import styles from "../../products/products.module.css";

export default function ProductByCategory() {
  const { id } = useParams();
  const [products, setProducts] = useState([]);
  const [quantities, setQuantities] = useState({});

  const { i18n } = useTranslation();
  const currentLanguage = i18n.language;

  useEffect(() => {
    getProductsByCategory(id);
  }, []);

  const addToCart = (product) => {
    const quantity = parseInt(quantities[product.id]) || 1;
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingItemIndex = cart.findIndex((item) => item.id === product.id);

    if (existingItemIndex !== -1) {
      cart[existingItemIndex].quantity += quantity;
    } else {
      cart.push({
        id: product.id,
        title:
          product.translations.find((t) => t.locale === currentLanguage)
            ?.title || product.title,
        image: product.image,
        price: product.discount,
        quantity: quantity,
      });
    }
    localStorage.setItem("cart", JSON.stringify(cart));

    alert("✅ تمت إضافة المنتج إلى السلة!");
  };

  const getProductsByCategory = async (id) => {
    try {
      const res = await axios.get(
        `http://localhost/first_shop/public/api/category/${id}`
      );
      setProducts(res.data.products);
      console.log(res.data);
    } catch (error) {
      console.log(error);
    }
  };
  return(
        <div className={styles.section_three} >
      {products.map((product) => {
        const translation =
          product.translations.find((t) => t.locale === currentLanguage) ||
          product;

        return (
          <div className={styles.product} key={product.id}>
            <img
              src={`http://localhost/first_shop/public/${product.image}`}
              alt="Product"
            />
            <h2 className={styles.productTitle}>{translation.title}</h2>

            <div className={styles.priceContainer}>
              <span className={styles.discountedPrice}>{product.discount}</span>
              <span className={styles.originalPrice}>{product.price}</span>
            </div>

            <input
              type="number"
              className={styles.quantity}
              min="1"
              value={quantities[product.id] || 1}
              onChange={(e) =>
                setQuantities({
                  ...quantities,
                  [product.id]: parseInt(e.target.value),
                })
              }
            />

            <div className={styles.buttonGroup}>
              <button className={styles.productDetailsBtn}>
                <a href={"product_detailes/" + product.id}>Product Details</a>
              </button>
              <button
                onClick={() => addToCart(product)}
                type="submit"
                className={styles.cartBtn}
              >
                🛒 Go To Cart
              </button>
            </div>
          </div>
        );
      })}
    </div>
  )
}

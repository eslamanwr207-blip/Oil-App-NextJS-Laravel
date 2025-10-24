"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import axios from "axios";
import Link from "next/link";
import Image from "next/image";
import './home.css';
export default function Home() {
  const { t, i18n } = useTranslation();
  const currentLanguage = i18n.language;

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [quantities, setQuantities] = useState({});

  useEffect(() => {
    getCategories();
    getProducts();
  }, []);

  const getCategories = () => {
    axios
      .get("http://localhost/first_shop/public/api/categories")
      .then((response) => {
        if (response.data.status === 200) {
          setCategories(response.data.categories);
        } else {
          console.log(response.data.message);
        }
      })
      .catch((error) => console.error(error));
  };

  const getProducts = () => {
    axios
      .get("http://localhost/first_shop/public/api/products")
      .then((response) => {
        if (response.data.status === 200) {
          setProducts(response.data.products);
        } else {
          console.log(response.data.message);
        }
      })
      .catch((error) => console.error(error));
  };

  const addToCart = (product) => {
    const quantity = parseInt(quantities[product.id]) || 1;
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existingItemIndex = cart.findIndex((item) => item.id === product.id);

    if (existingItemIndex > -1) {
      cart[existingItemIndex].quantity += quantity;
    } else {
      cart.push({
        id: product.id,
        title:
          product.translations.find((t) => t.locale === currentLanguage)?.title ||
          product.title,
        image: product.image,
        price: product.discount,
        quantity: quantity,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Product added to cart successfully!");
  };

  return (
    <div>

      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h5>{t("shop_now")}</h5>
          <h1>{t("premium_oils")}</h1>
          <p>{t("quality_oils_title")}</p>
          <button className="btn btn-light btn-lg">{t("buy")}</button>
          <button className="btn btn-outline-light btn-lg">{t("explore")}</button>
        </div>
      </div>

      {/* Categories Section */}
      <div className="section_tow">
        {categories[0] && (
          <div className="first_part">
            <Link href={`categories/${categories[0].id}`}>
              <img
                src={`http://localhost/first_shop/public/${categories[0].image}`}
                alt="Premium Oils"
              />
            </Link>
          </div>
        )}

        <div className="parnt_second_part">
          {categories.slice(1, 3).map((category) => (
            <div className="second_part" key={category.id}>
              <Link href={`categories/${category.id}`}>
                <img
                  src={`http://localhost/first_shop/public/${category.image}`}
                  alt="Premium Oils"
                />
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Products Section */}
      <div className="section_three">
        {products.slice(1, 12).map((product) => {
          const translation =
            product.translations.find((t) => t.locale === currentLanguage) ||
            product;

          return (
            <div className="product" key={product.id}>
              <img
                src={`http://localhost/first_shop/public/${product.image}`}
                alt="Product Image"
              />
              <h2 className="product-title">{translation.title}</h2>

              <div className="price-container">
                <span className="discounted-price">{translation.discount}</span>
                <span className="original-price">{translation.price}</span>
              </div>

              <input
                type="number"
                className="quantity"
                value={quantities[product.id] || 1}
                onChange={(e) =>
                  setQuantities({
                    ...quantities,
                    [product.id]: parseInt(e.target.value),
                  })
                }
                min="1"
                name="quantity"
              />

              <div className="button-group">
                <Link href={`/products/${product.id}`}>
                  <button className="product-details-btn">
                    {t("product_details")}
                  </button>
                </Link>
                <button
                  type="submit"
                  onClick={() => addToCart(product)}
                  className="cart-btn"
                >
                  🛒 {t("go_to_cart")}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Fourth Section */}
      <div className="section_four container d-flex align-items-center">
        <div className="text-content">
          <h1 className="fw-bold">{t("quality_oils_title")}</h1>
          <p className="lead">{t("fm_delivery_description")}</p>
        </div>
        <div className="image-content">
          <Image
            src="/oil.png"
            alt="Oils and Truck"
            className="img-fluid rounded"
            width={400}
            height={300}
          />
        </div>
      </div>

    </div>
  );
}

"use client";

import axios from "axios";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import './product_details.css';

export default function Product() {
  const { id } = useParams();
  const [product, setProduct] = useState([]);
  const [quantities, setQuantities] = useState({});
  const { i18n } = useTranslation();
  const currentLanguage = i18n.language;

  useEffect(() => {
    getProductDetails(id);
  }, []);

  const getProductDetails = async (id) => {
    try {
      const res = await axios.get(
        `http://localhost/first_shop/public/api/product/${id}`
      );
      setProduct(res.data.product);
      console.log(res.data.product.title);
    } catch (error) {
      console.log(error);
    }
  };

  const addToCart =(product)=>{
    const quantity = parseInt(quantities[product.id]) || 1;
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existingItemIndex = cart.findIndex((item)=> item.id === product.id);
    if(existingItemIndex !== -1){
        cart[existingItemIndex].quantity += quantities;
    }else{
        cart.push({
            id:product.id,
            title: product.translations.find((t)=> t.locale === currentLanguage)?.title || product.title,
            image:product.image,
            price: product.discount,
            quantity: quantities,
        })
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("✅ تمت إضافة المنتج إلى السلة!");

    
  }

  const translation =
    product.translations?.find((t) => t.locale === currentLanguage) || product;
  return (
    <div className="product_details">
      <img src={`http://localhost/first_shop/public/${product.image}`} alt="" />

      <div className="text">
        <h2>{translation.title}</h2>

        <div class="price-container">
                    <span className="discounted-price">{product.discount}</span>
                    <span className="original-price ">{product.price}</span>
                    <span className="discount-badge">{product.price - product.discount}</span>
        </div>

        <input
          type="number"
          id="quantity"
          class="quantity-input"
          min="1"
          value={quantities[product.id] || 1}
          onChange={(e) =>
            setQuantities({
              ...quantities,
              [product.id]: parseInt(e.target.value),
            })
          }
        />

        <p>{translation.description}</p>
        <button onClick={() => addToCart(product)} className="add-to-cart-btn">
          🛒 إضافة إلى السلة
        </button>
      </div>
    </div>
  );
}

"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import './cart.css';

export default function Cart() {
  const [cart, setCart] = useState([]);
  const { i18n } = useTranslation();
  const currentLanguage = i18n.language;

  useEffect(() => {
    setCart(JSON.parse(localStorage.getItem("cart")) || []);
    console.log(cart);
    console.log(11);
  }, []);

  const removeFromCart = (id) => {};

  const addToOrder = async () => {
    if (cart.length === 0) {
      alert("❌ السلة فارغة!");
      return;
    }

    const orderData={
        products: cart.map(item => ({
            user_id:"dyabcf@gmail.com",
            product_id: item.id,
            image: item.image,
            title: item.title,
            price: item.price,
            quantity: item.quantity,
        }))
    }

    console.log('sending order data:', orderData);

    try{
        const response = await axios.post('http://localhost/first_shop/public/api/order', orderData)
      if (response.data.status === 200) {
        alert("✅ تم إرسال الطلب بنجاح!");
        localStorage.removeItem("cart");
        setCart([]);
      } else {
        alert("حدث خطأ أثناء إرسال الطلب، حاول مرة أخرى.");
      }
    } catch (error) {
      console.error("❌ Error submitting order:", error);
      if (error.response) {
        console.log("Response data:", error.response.data);
      }
      alert("حدث خطأ في الاتصال بالسيرفر!");
    }

  };

  return (
    <div className="section_three">
      {cart.map((product) => {
        return (
          <div key={product.id} className="product">
            <img
              src={`http://localhost/first_shop/public/${product.image}`}
              alt="صورة المنتج"
            />
            {/* <h2 className="product-title">{product.title}</h2> */}

            <div className="price-cart">
              <span className="price">{product.price}</span>
              <span className="quantity">الكمية: {product.quantity}</span>
              <span className="total">
                الإجمالي: {product.quantity * product.quantity}
              </span>
            </div>

            <div className="hr"></div>

            <input type="hidden" name="product_id" value="" />

            <button
              id="cart_button"
              className="btn btn-danger"
              onClick={() => removeFromCart(product.id)}
            >
              🗑️ حذف
            </button>
          </div>
        );
      })}

      <button
        type="submit"
        id="cart_button"
        className="btn btn-primary"
        onClick={addToOrder}
        //onClick={addToOrder}
      >
        إتمام الشراء
      </button>
    </div>
  );
}

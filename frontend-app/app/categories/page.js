"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import styles from "./categories.module.css";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const { i18n } = useTranslation();
  const currentLanguage = i18n.language;

  useEffect(() => {
      if(localStorage.getItem("token") === null){
      window.location.href = "/login";
    }
    getCategories();
  }, []);

  const getCategories = async () => {
    try {
      const response = await axios.get(
        "http://localhost/first_shop/public/api/categories"
      );
      if (response.data.status === 200) {
        setCategories(response.data.categories);
      } else {
        console.error(response.data.message);
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  return (
    <div className={styles.categories}>
      {categories.map((category) => {
        const translation =
          category.translations.find((t) => t.locale === currentLanguage) ||
          category;

        return (
          <Link
            href={`/categories/${category.id}`}
            key={category.id}
            className={styles.category}
          >
            <img
              src={`http://localhost/first_shop/public/${category.image}`}
              alt={translation.title}
              width={300}
              height={200}
            />
            <h2>{translation.title}</h2>
          </Link>
        );
      })}
    </div>
  );
}

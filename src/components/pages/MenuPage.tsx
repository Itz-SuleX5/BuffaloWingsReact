import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProductCard from "../molecules/productCard";
import ProductByCategory from "../organisms/productsByCategory";

const MenuPage = () => {
  return (
    <>
      <ProductByCategory/>
    </>
  );
};

export default MenuPage;

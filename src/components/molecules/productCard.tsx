import React from "react";
import ProductCardButton from "../atoms/productCardButton";

interface Product {
  id: number;
  img_url: string; // <- este es el que estás leyendo
  title: string;
  description: string;
  price: string | number;
  // ...otros campos
}

interface ProductCardProps {
  product?: Product; // <- opcional para evitar crash si viene undefined
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  // Guard definitivo: si no hay product, no renderiza y no crashea
  if (!product) return null;

  // Fallback si viene sin img_url (evita crash y te deja ver la card)
  const imgSrc = product.img_url || "";

  return (
    <div className="flex flex-col items-center w-auto p-4 bg-neutral-700 gap-4 rounded-md h-full">
      <img src={imgSrc} alt={product.title} className="object-contain h-40 w-40 my-6" />
      <h1 className="text-orange-500 text-xl">{product.title}</h1>
      <h2 className="text-white font-normal">{product.description}</h2>
      <ProductCardButton price={String(product.price)} product={product as any} />
    </div>
  );
};

export default ProductCard;
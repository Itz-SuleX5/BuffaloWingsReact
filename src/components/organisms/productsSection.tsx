import React, { useState } from "react";
import ProductCard from "../molecules/productCard";
import { useProducts } from "../../hooks/useProducts";


const ProductsSection = () => {
    const products = useProducts();
    const filteredProducts = products.filter(product => product.category === 0)
    return (
        <section className="bg-cover bg-center min-h-[60vh] w-full flex flex-col py-15 gap-4 font-black" style={{ backgroundImage: "url('/sectionBackground.png')" }}>
            <h1 className="text-4xl text-white text-center">ALAS Y CHUNKS</h1>
            <h2 className="text-xl text-orange-500 mb-4 text-center">ADICCION A TU MEDIDA</h2>

            <div className="grid grid-cols-4 w-10/12 mx-auto gap-4">
                {filteredProducts.slice(0,5).map((product, idx) => (
                    product && product.img_url ? (
                        <ProductCard
                        key={idx}
                        product={product}
                        />
                    ) : null
                    
                ))}
            </div>
            
        </section>
    );
};

export default ProductsSection;

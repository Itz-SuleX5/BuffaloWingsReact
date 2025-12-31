import React, { useEffect, useState } from 'react';
import ProductCard from '../molecules/productCard';
import { useParams } from 'react-router-dom';
import { useProducts } from '../../hooks/useProducts';



const ProductByCategory = () => {
    const categoryImages: Record<string, string> = {
        0 : "https://www.endpointbw.com/data/images/grouplist/5/2/1.png",
        1 : "https://www.endpointbw.com/data/images/grouplist/5/2/87.png",
        2 : "https://www.endpointbw.com/data/images/grouplist/5/2/97.png",
        3 : "https://www.endpointbw.com/data/images/grouplist/5/2/88.png",
        4 : "https://www.endpointbw.com/data/images/grouplist/5/2/16.png",
        5 : "https://www.endpointbw.com/data/images/grouplist/5/2/81.png"
    }

    const { id } = useParams();
  const category = Number(id) - 1; 
  const img = categoryImages[category]

  const products = useProducts();


  const categoryProducts = products.filter((p) => p.category === category);

  return (
    <div>
      <img src={img} alt="" />
      <div className='bg-zinc-900 w-full'>
        <div className="grid grid-cols-4 p-8 mx-auto gap-8">
          {categoryProducts.map((product, idx) => (
            <ProductCard
              key={idx}
              product={product}
            />
          ))}
        </div>
      </div>
      <div className="bg-orange-500 w-full h-8"></div>
    </div>
  );
};

export default ProductByCategory;

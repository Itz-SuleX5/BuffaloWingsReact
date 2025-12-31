import { DollarSign } from 'lucide-react';
import React, { useState } from 'react';
import { useCartStore } from '../../store/useCartStore';

interface ProductCardButtonProps {
    price : string;
    product: {
        id: number;
        name: string;
        price: number;
    };
}

const ProductCardButton: React.FC<ProductCardButtonProps> = ({ price, product }) => {
    const [isHover, setIsHover] = useState(false)
    const addToCart = useCartStore((state) => state.addToCart);
    return (
        <div className='w-full rounded-full flex overflow-hidden mt-auto' onMouseEnter={() => setIsHover(true)} onMouseLeave={() => setIsHover(false)}>
            <div className={`p-2 items-center flex w-full hover:cursor-pointer ${isHover ? "bg-white text-orange-500" : "bg-orange-500 text-white"}`}>
                <DollarSign size={20} />
                <h1>{price}</h1>
            </div>
            <button  className={`w-full p-2 hover:cursor-pointer ${isHover ? "bg-orange-500 text-white" : "bg-white text-orange-500"}`} onClick={() => addToCart(product)}>
                AGREGAR
            </button>
        </div>
    );
};

export default ProductCardButton;

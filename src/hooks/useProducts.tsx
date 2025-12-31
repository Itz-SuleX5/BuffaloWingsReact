import { useEffect, useState } from "react";

export function useProducts() {
    const [products, setProducts] = useState<any[]>([]);
    useEffect(() => {
        fetch("http://127.0.0.1:8000/api/products/")
        .then((res) => res.json())
        .then((data) => setProducts(data))
        .catch(() => setProducts([]))
    }, [])
    return products;
}
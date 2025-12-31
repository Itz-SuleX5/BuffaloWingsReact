import { create } from "zustand"

export interface Product {
    id: number;
    img_url: string;
    name: string;
    price: number
}

export interface CartItem extends Product {
    quantity: number;
}

interface CartState {
    products: Product[];
    cart: CartItem[];
    setProducts: (products: Product[]) => void;
    addToCart: (product: Product) => void;
    removeFromCart: (productId: number) => void;
    clearCart: () => void;
    setQuantity: (productId: number, quantity: number) => void;
}

export const useCartStore = create<CartState>((set, get) => ({
    products: [],
    cart: [],
    setProducts: (products) => set({ products }),
    addToCart: (product) => {
        const cart = get().cart;
        const existing = cart.find((item) => item.id === product.id);
        if (existing) {
            set({
                cart: cart.map((item) => 
                item.id === product.id ? { ...item, quantity: item.quantity + 1} : item),
            });
        } else {
            set({ cart: [...cart, { ...product, quantity: 1}] });
        }
    },
    removeFromCart: (productId) => set({cart: get().cart.filter((item) => item.id !== productId), }),
    clearCart: () => set({cart: []}),
    setQuantity: (productId, quantity) =>
        set({
            cart: get().cart.map((item) => 
            item.id === productId ? { ...item, quantity} : item),
        }),
}));
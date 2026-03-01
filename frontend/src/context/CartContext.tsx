import React, { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react';
import { useActor } from '../hooks/useActor';
import { Product } from '../backend';

export interface CartItemWithProduct {
  productId: number;
  quantity: number;
  product?: Product;
}

interface CartContextType {
  items: CartItemWithProduct[];
  totalItems: number;
  subtotal: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: Product, quantity?: number) => Promise<void>;
  updateQuantity: (productId: number, quantity: number) => void;
  removeItem: (productId: number) => void;
  isAdding: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const { actor } = useActor();
  const [items, setItems] = useState<CartItemWithProduct[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => {
    const price = item.product ? Number(item.product.price) : 0;
    return sum + price * item.quantity;
  }, 0);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback(async (product: Product, quantity = 1) => {
    if (!actor) return;
    setIsAdding(true);
    try {
      await actor.addToCart(product.id, BigInt(quantity));
      setItems(prev => {
        const existing = prev.find(i => i.productId === product.id);
        if (existing) {
          return prev.map(i =>
            i.productId === product.id
              ? { ...i, quantity: i.quantity + quantity }
              : i
          );
        }
        return [...prev, { productId: product.id, quantity, product }];
      });
      setIsOpen(true);
    } finally {
      setIsAdding(false);
    }
  }, [actor]);

  const updateQuantity = useCallback((productId: number, quantity: number) => {
    if (quantity <= 0) {
      setItems(prev => prev.filter(i => i.productId !== productId));
    } else {
      setItems(prev =>
        prev.map(i => i.productId === productId ? { ...i, quantity } : i)
      );
    }
  }, []);

  const removeItem = useCallback((productId: number) => {
    setItems(prev => prev.filter(i => i.productId !== productId));
  }, []);

  // Load cart from backend on mount
  useEffect(() => {
    if (!actor) return;
    actor.getCart().then(cartItems => {
      if (cartItems.length > 0) {
        const mapped: CartItemWithProduct[] = cartItems.map(ci => ({
          productId: ci.productId,
          quantity: Number(ci.quantity),
        }));
        setItems(mapped);
      }
    }).catch(() => {});
  }, [actor]);

  return (
    <CartContext.Provider value={{
      items, totalItems, subtotal, isOpen,
      openCart, closeCart, addItem, updateQuantity, removeItem, isAdding
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}

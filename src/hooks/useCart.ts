import { useState, useEffect } from 'react';
import type { Book } from '../data/books';

export interface CartItem {
  book: Book;
  quantity: number;
}

const STORAGE_KEY = 'cart';

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

function saveCart(items: CartItem[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>(loadCart);

  useEffect(() => {
    saveCart(items);
  }, [items]);

  function addToCart(book: Book) {
    setItems((prev) => {
      const existing = prev.find((i) => i.book.id === book.id);
      if (existing) {
        return prev.map((i) =>
          i.book.id === book.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { book, quantity: 1 }];
    });
  }

  function removeFromCart(bookId: number) {
    setItems((prev) => prev.filter((i) => i.book.id !== bookId));
  }

  function incrementQuantity(bookId: number) {
    setItems((prev) =>
      prev.map((i) =>
        i.book.id === bookId ? { ...i, quantity: i.quantity + 1 } : i
      )
    );
  }

  function decrementQuantity(bookId: number) {
    setItems((prev) =>
      prev
        .map((i) =>
          i.book.id === bookId ? { ...i, quantity: i.quantity - 1 } : i
        )
        .filter((i) => i.quantity > 0)
    );
  }

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = items.reduce(
    (sum, i) => sum + i.book.price * i.quantity,
    0
  );

  return {
    items,
    totalItems,
    totalPrice,
    addToCart,
    removeFromCart,
    incrementQuantity,
    decrementQuantity,
  };
}

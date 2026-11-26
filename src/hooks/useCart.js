import { useEffect, useReducer } from 'react';

const KEY = 'lumiere-cart';

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function reducer(items, action) {
  switch (action.type) {
    case 'add': {
      const found = items.find((i) => i.id === action.product.id);
      if (found) return items.map((i) => (i.id === found.id ? { ...i, qty: i.qty + 1 } : i));
      const { id, name, price, image, notes } = action.product;
      return [...items, { id, name, price, image, notes, qty: 1 }];
    }
    case 'qty':
      return items
        .map((i) => (i.id === action.id ? { ...i, qty: Math.max(0, action.qty) } : i))
        .filter((i) => i.qty > 0);
    case 'remove':
      return items.filter((i) => i.id !== action.id);
    case 'clear':
      return [];
    default:
      return items;
  }
}

// ตะกร้าสินค้า — เก็บใน localStorage ของเบราว์เซอร์ (ไม่มี backend)
export default function useCart() {
  const [items, dispatch] = useReducer(reducer, [], load);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* ignore */ }
  }, [items]);

  const count = items.reduce((n, i) => n + i.qty, 0);
  const subtotal = items.reduce((n, i) => n + i.qty * i.price, 0);

  return {
    items,
    count,
    subtotal,
    add: (product) => dispatch({ type: 'add', product }),
    setQty: (id, qty) => dispatch({ type: 'qty', id, qty }),
    remove: (id) => dispatch({ type: 'remove', id }),
    clear: () => dispatch({ type: 'clear' }),
  };
}

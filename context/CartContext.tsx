import { createContext, useContext, useMemo, useState, ReactNode } from "react";

export interface CartLine {
  itemId: string;
  name: string;
  description: string;
  unitPrice: number;
  quantity: number;
  sizeLabel?: string;
  flavors?: string[];
}

interface Ctx {
  items: CartLine[];
  addLine: (line: Omit<CartLine, "quantity">, qty?: number) => void;
  updateQty: (id: string, sizeLabel: string | undefined, qty: number) => void;
  removeLine: (id: string, sizeLabel?: string) => void;
  clear: () => void;
  totalItems: number;
  totalPrice: number;
}

const C = createContext<Ctx | null>(null);
const k = (id: string, s?: string) => `${id}-${s ?? ""}`;

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([]);
  const addLine: Ctx["addLine"] = (line, qty = 1) => {
    setItems((cur) => {
      const i = cur.findIndex((l) => k(l.itemId, l.sizeLabel) === k(line.itemId, line.sizeLabel));
      if (i >= 0) { const c = [...cur]; c[i] = { ...c[i], quantity: c[i].quantity + qty }; return c; }
      return [...cur, { ...line, quantity: qty }];
    });
  };
  const updateQty: Ctx["updateQty"] = (id, s, q) => {
    setItems((c) => q <= 0 ? c.filter((l) => k(l.itemId, l.sizeLabel) !== k(id, s)) : c.map((l) => k(l.itemId, l.sizeLabel) === k(id, s) ? { ...l, quantity: q } : l));
  };
  const removeLine: Ctx["removeLine"] = (id, s) => setItems((c) => c.filter((l) => k(l.itemId, l.sizeLabel) !== k(id, s)));
  const value = useMemo<Ctx>(() => ({
    items, addLine, updateQty, removeLine, clear: () => setItems([]),
    totalItems: items.reduce((s, l) => s + l.quantity, 0),
    totalPrice: items.reduce((s, l) => s + l.unitPrice * l.quantity, 0),
  }), [items]);
  return <C.Provider value={value}>{children}</C.Provider>;
}
export function useCart() { const v = useContext(C); if (!v) throw new Error("useCart"); return v; }

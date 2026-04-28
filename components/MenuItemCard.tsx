import { useState } from "react";
import { Plus } from "lucide-react";
import type { MenuItem, Size } from "../data/menuData";
import { formatBRL } from "../lib/format";
import { useCart } from "../context/CartContext";

export function MenuItemCard({ item }: { item: MenuItem }) {
  const { addLine } = useCart();
  const sizes: Size[] = item.sizes ?? [];
  const [sel, setSel] = useState<Size | null>(sizes[0] ?? null);
  const price = sel ? sel.price : item.price;
  const consult = !sel && item.price === 0;
  return (
    <div className="rounded-xl border border-site-border bg-site-card p-5 flex flex-col gap-3 hover:border-site-primary transition">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-bold text-lg leading-tight">{item.name}</h3>
        <span className="text-site-secondary font-bold whitespace-nowrap">{consult ? "Consultar" : formatBRL(price)}</span>
      </div>
      {item.description && <p className="text-sm text-site-fg/70">{item.description}</p>}
      {sizes.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {sizes.map((s) => (
            <button key={s.label} onClick={() => setSel(s)} className={`px-3 py-1 text-sm rounded-full border transition ${sel?.label === s.label ? "bg-site-primary border-site-primary text-white" : "border-site-border hover:border-site-primary"}`}>
              {s.label}
            </button>
          ))}
        </div>
      )}
      <button onClick={() => addLine({ itemId: item.id, name: item.name, description: item.description, unitPrice: price, sizeLabel: sel?.label })} disabled={consult}
        className="mt-auto inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-site-primary text-white font-semibold hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed">
        <Plus className="h-4 w-4" /> Adicionar
      </button>
    </div>
  );
}

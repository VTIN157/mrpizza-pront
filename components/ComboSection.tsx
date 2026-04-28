import { useState } from "react";
import { Plus } from "lucide-react";
import { comboGroups } from "../data/comboData";
import { formatBRL } from "../lib/format";
import { useCart } from "../context/CartContext";

export function ComboSection() {
  const { addLine } = useCart();
  const [act, setAct] = useState(comboGroups[0]?.id ?? "");
  if (comboGroups.length === 0) return null;
  const cur = comboGroups.find((g) => g.id === act) ?? comboGroups[0];
  return (
    <section id="combos" className="py-16 px-4 bg-gradient-to-b from-site-bg via-site-secondary/5 to-site-bg">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <span className="inline-block px-3 py-1 rounded-full bg-site-secondary text-black text-xs font-bold mb-3">PROMOÇÕES</span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">Combos especiais</h2>
        </div>
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-3 mb-8 justify-start sm:justify-center">
          {comboGroups.map((g) => (
            <button key={g.id} onClick={() => setAct(g.id)} className={`px-5 py-2 rounded-full whitespace-nowrap font-semibold text-sm transition ${act === g.id ? "bg-site-secondary text-black" : "bg-site-card border border-site-border hover:border-site-secondary"}`}>
              {g.title}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 site-stagger">
          {cur.combos.map((c) => (
            <div key={c.id} className="rounded-xl border border-site-secondary/40 bg-site-card p-5 flex flex-col gap-3 relative">
              {c.badge && <span className="absolute -top-2 right-4 px-2 py-1 rounded-full bg-site-secondary text-black text-xs font-bold">{c.badge}</span>}
              <h3 className="font-bold text-lg">{c.name}</h3>
              <ul className="text-sm text-site-fg/70 space-y-1">
                {c.items.map((l, i) => <li key={i}>• {l}</li>)}
              </ul>
              <div className="flex items-center justify-between mt-auto pt-2">
                <span className="text-2xl font-black text-site-secondary">{formatBRL(c.price)}</span>
                <button onClick={() => addLine({ itemId: c.id, name: c.name, description: c.items.join(" + "), unitPrice: c.price })}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-site-primary text-white font-semibold hover:opacity-90">
                  <Plus className="h-4 w-4" /> Adicionar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

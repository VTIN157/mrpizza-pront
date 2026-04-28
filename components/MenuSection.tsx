import { useState } from "react";
import { ImageIcon, Check, Plus, Sparkles, Info } from "lucide-react";
import { menuCategories, type MenuCategory } from "../data/menuData";
import { MenuItemCard } from "./MenuItemCard";
import { formatBRL } from "../lib/format";
import { useCart } from "../context/CartContext";

export function MenuSection() {
  const [act, setAct] = useState<string | null>(null);
  if (menuCategories.length === 0) return null;
  const cur = act ? menuCategories.find((c) => c.id === act) ?? null : null;
  return (
    <section id="cardapio" className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">Cardápio</h2>
          <p className="text-site-fg/70 mt-2">{cur ? "Escolha seus pratos favoritos" : "Toque em uma categoria para ver os produtos"}</p>
        </div>
        {!cur ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 site-stagger">
            {menuCategories.map((c) => (
              <button key={c.id} onClick={() => setAct(c.id)} className="group relative aspect-square rounded-2xl overflow-hidden border border-site-border bg-site-card hover:border-site-primary transition shadow-lg">
                {c.image_url
                  ? <img src={c.image_url} alt={c.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  : <div className="absolute inset-0 flex items-center justify-center text-site-fg/40"><ImageIcon className="h-10 w-10" /></div>}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 text-left">
                  <h3 className="text-white font-black text-base sm:text-lg leading-tight drop-shadow">{c.icon ? `${c.icon} ` : ""}{c.name}</h3>
                  <p className="text-white/80 text-xs mt-0.5">{c.is_pizza ? `${c.items.length} ${c.items.length === 1 ? "sabor" : "sabores"}` : `${c.items.length} ${c.items.length === 1 ? "item" : "itens"}`}</p>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <button onClick={() => setAct(null)} className="px-4 py-2 rounded-full text-sm font-semibold bg-site-card border border-site-border hover:border-site-primary">← Categorias</button>
              <div className="flex gap-2 overflow-x-auto scrollbar-hide flex-1 min-w-0">
                {menuCategories.map((c) => (
                  <button key={c.id} onClick={() => setAct(c.id)} className={`px-5 py-2 rounded-full whitespace-nowrap font-semibold text-sm transition ${act === c.id ? "bg-site-primary text-white" : "bg-site-card border border-site-border hover:border-site-primary"}`}>
                    {c.icon ? `${c.icon} ` : ""}{c.name}
                  </button>
                ))}
              </div>
            </div>
            {cur.image_url && (
              <div className="relative h-40 sm:h-56 rounded-2xl overflow-hidden mb-6 border border-site-border">
                <img src={cur.image_url} alt={cur.name} className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <h3 className="absolute bottom-4 left-4 text-3xl font-black text-white drop-shadow">{cur.icon ? `${cur.icon} ` : ""}{cur.name}</h3>
              </div>
            )}
            {cur.is_pizza && cur.pizza_sizes && cur.pizza_sizes.length > 0 ? (
              <PizzaBuilder category={cur} />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 site-stagger">
                {cur.items.map((it) => <MenuItemCard key={it.id} item={it} />)}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

function PizzaBuilder({ category }: { category: MenuCategory }) {
  const sizes = category.pizza_sizes ?? [];
  const { addLine } = useCart();
  const [sizeIdx, setSizeIdx] = useState<number | null>(sizes.length > 0 ? 0 : null);
  const [flavorIds, setFlavorIds] = useState<string[]>([]);
  const [confirm, setConfirm] = useState<string | null>(null);
  const size = sizeIdx !== null ? sizes[sizeIdx] : null;
  const max = size?.max_flavors ?? 0;
  const remaining = Math.max(0, max - flavorIds.length);
  const flavorMap = new Map(category.items.map((i) => [i.id, i] as const));
  const selectedItems = flavorIds.map((id) => flavorMap.get(id)).filter(Boolean) as typeof category.items;
  const specialExtras = selectedItems.filter((it) => it.is_special).reduce((s, it) => s + (Number(it.special_extra) || 0), 0);
  const finalPrice = (size?.price ?? 0) + specialExtras;
  const specialNames = selectedItems.filter((it) => it.is_special).map((it) => it.name);
  const selectSize = (i: number) => { setSizeIdx(i); setFlavorIds((c) => c.slice(0, sizes[i].max_flavors)); };
  const toggle = (id: string) => setFlavorIds((c) => c.includes(id) ? c.filter((x) => x !== id) : c.length >= max ? c : [...c, id]);
  const add = () => {
    if (!size || flavorIds.length === 0) return;
    const names = flavorIds.map((id) => flavorMap.get(id)?.name).filter(Boolean) as string[];
    const descParts = [names.length === 1 ? `Sabor: ${names[0]}` : `Sabores: ${names.join(" + ")}`];
    if (specialNames.length > 0) descParts.push(`Especiais (+${formatBRL(specialExtras)}): ${specialNames.join(", ")}`);
    addLine({
      itemId: `pizza-${category.id}-${size.label}-${flavorIds.join("_")}`,
      name: `Pizza ${size.label}`,
      description: descParts.join(" • "),
      unitPrice: finalPrice,
      sizeLabel: size.label,
      flavors: names,
      specialFlavors: specialNames,
      extras: specialExtras,
    });
    setConfirm(`Pizza ${size.label} adicionada!`);
    setFlavorIds([]);
    setTimeout(() => setConfirm(null), 2200);
  };
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-baseline justify-between mb-3">
          <h4 className="text-lg font-bold">1. Escolha o tamanho</h4>
          <span className="text-xs text-site-fg/60">preço definido pelo tamanho</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {sizes.map((s, i) => {
            const a = sizeIdx === i;
            return (
              <button key={i} onClick={() => selectSize(i)} className={`relative rounded-xl border p-3 text-left transition ${a ? "border-site-primary bg-site-primary/10 shadow-lg" : "border-site-border bg-site-card hover:border-site-primary"}`}>
                {a && <span className="absolute top-2 right-2 h-5 w-5 rounded-full bg-site-primary text-white inline-flex items-center justify-center"><Check className="h-3 w-3" /></span>}
                <p className="font-bold leading-tight">{s.label}</p>
                <p className="text-site-secondary font-bold mt-1">{formatBRL(s.price)}</p>
                <p className="text-[11px] text-site-fg/60 mt-0.5">até {s.max_flavors} {s.max_flavors === 1 ? "sabor" : "sabores"}</p>
              </button>
            );
          })}
        </div>
        <div className="mt-3 flex items-start gap-2 text-xs sm:text-sm rounded-lg border border-amber-500/40 bg-amber-500/10 text-amber-200 p-3">
          <Info className="h-4 w-4 shrink-0 mt-0.5" />
          <span>Ao selecionar <strong>sabores especiais</strong>, o valor final da pizza poderá ser alterado.</span>
        </div>
      </div>
      <div>
        <div className="flex items-baseline justify-between mb-3 flex-wrap gap-2">
          <h4 className="text-lg font-bold">2. Escolha os sabores</h4>
          {size && <span className="text-xs px-2 py-1 rounded-full bg-site-card border border-site-border">{flavorIds.length}/{max} selecionados{remaining > 0 ? ` · ${remaining} restante${remaining > 1 ? "s" : ""}` : ""}</span>}
        </div>
        {category.items.length === 0 ? <p className="text-sm text-site-fg/60">Nenhum sabor cadastrado.</p> : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {category.items.map((it) => {
              const c = flavorIds.includes(it.id);
              const d = !c && flavorIds.length >= max;
              return (
                <button key={it.id} onClick={() => toggle(it.id)} disabled={!size || d} className={`text-left rounded-xl border p-3 transition flex items-start gap-3 ${c ? "border-site-primary bg-site-primary/10" : "border-site-border bg-site-card hover:border-site-primary"} ${d ? "opacity-40 cursor-not-allowed" : ""}`}>
                  <div className={`mt-0.5 h-5 w-5 shrink-0 rounded border flex items-center justify-center ${c ? "bg-site-primary border-site-primary text-white" : "border-site-border"}`}>
                    {c && <Check className="h-3 w-3" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-semibold leading-tight">{it.name}</p>
                      {it.is_special && <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wide px-1.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold"><Sparkles className="h-3 w-3" /> Especial{it.special_extra ? ` +${formatBRL(it.special_extra)}` : ""}</span>}
                    </div>
                    {it.description && <p className="text-xs text-site-fg/60 mt-1">{it.description}</p>}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
      <div className="rounded-xl border border-site-border bg-site-card p-4">
        <h4 className="text-lg font-bold mb-2">3. Resumo</h4>
        {size ? (
          <ul className="text-sm text-site-fg/70 space-y-1">
            <li><strong>Tamanho:</strong> {size.label} — {formatBRL(size.price)}</li>
            <li><strong>Sabores:</strong> {flavorIds.length === 0 ? "nenhum selecionado" : flavorIds.map((id) => flavorMap.get(id)?.name).filter(Boolean).join(" + ")}</li>
            {specialExtras > 0 && <li><strong className="text-amber-300">Adicional especial:</strong> +{formatBRL(specialExtras)}{specialNames.length > 0 ? ` (${specialNames.join(", ")})` : ""}</li>}
          </ul>
        ) : <p className="text-sm text-site-fg/60">Selecione um tamanho.</p>}
        <div className="flex items-center justify-between gap-3 mt-4 flex-wrap">
          <div className="flex flex-col"><span className="text-[10px] uppercase tracking-wide text-site-fg/60">Total</span><span className="text-2xl font-black text-site-secondary">{size ? formatBRL(finalPrice) : "—"}</span></div>
          <button onClick={add} disabled={!size || flavorIds.length === 0} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-site-primary text-white font-bold hover:opacity-90 transition disabled:opacity-40 disabled:cursor-not-allowed">
            <Plus className="h-4 w-4" /> Adicionar pizza
          </button>
        </div>
        {confirm && <p className="mt-3 text-sm text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-2 text-center">✓ {confirm}</p>}
      </div>
    </div>
  );
}

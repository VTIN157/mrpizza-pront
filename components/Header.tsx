import { useEffect, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { restaurant } from "../data/restaurant";
import { useCart } from "../context/CartContext";

export function Header({ onOpenCart }: { onOpenCart: () => void }) {
  const { totalItems } = useCart();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 50);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-all ${scrolled ? "bg-site-bg/85 backdrop-blur-md border-b border-site-border" : "bg-transparent"}`}>
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {restaurant.logo_url && <img src={restaurant.logo_url} alt={restaurant.name} className="h-10 w-10 object-contain" />}
          <span className="font-bold tracking-tight text-lg">{restaurant.name}</span>
        </div>
        <button onClick={onOpenCart} className="relative inline-flex items-center gap-2 px-4 py-2 rounded-full bg-site-primary text-white font-medium hover:opacity-90 shadow-lg">
          <ShoppingBag className="h-4 w-4" /><span className="hidden sm:inline">Pedido</span>
          {totalItems > 0 && <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-site-secondary text-black text-xs font-bold flex items-center justify-center">{totalItems}</span>}
        </button>
      </div>
    </header>
  );
}

import { useState } from "react";
import { CartProvider } from "./context/CartContext";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { ComboSection } from "./components/ComboSection";
import { MenuSection } from "./components/MenuSection";
import { CartDrawer } from "./components/CartDrawer";
import { Footer } from "./components/Footer";
import { Reveal, ScrollProgress, SectionScroll } from "./components/Reveal";

export function App() {
  const [cartOpen, setCartOpen] = useState(false);
  return (
    <CartProvider>
      <ScrollProgress />
      <Header onOpenCart={() => setCartOpen(true)} />
      <main>
        <SectionScroll className="site-hero-section"><Hero /></SectionScroll>
        <SectionScroll>
          <Reveal><div className="site-scroll-rise"><ComboSection /></div></Reveal>
        </SectionScroll>
        <SectionScroll>
          <Reveal delay={80}><div className="site-scroll-rise"><MenuSection /></div></Reveal>
        </SectionScroll>
      </main>
      <Reveal><Footer /></Reveal>
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </CartProvider>
  );
}

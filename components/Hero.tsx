import { restaurant } from "../data/restaurant";

export function Hero() {
  return (
    <div className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-16">
      <div className="absolute inset-0 site-scroll-parallax-bg">
        {restaurant.hero_media_type === "video" && restaurant.hero_video_url
          ? <video src={restaurant.hero_video_url} autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" />
          : restaurant.hero_image_url && <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${restaurant.hero_image_url})` }} />}
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-site-bg/70 via-site-bg/85 to-site-bg" />
      <div className="relative z-10 text-center px-4 py-20 site-hero-enter">
        {restaurant.logo_url
          ? <img src={restaurant.logo_url} alt={restaurant.name} className="mx-auto mb-6 h-48 sm:h-64 md:h-80 w-auto object-contain drop-shadow-2xl" />
          : <h1 className="text-5xl sm:text-7xl font-black tracking-tight mb-6">{restaurant.name}</h1>}
        {restaurant.tagline && <p className="text-xl sm:text-2xl font-semibold text-site-secondary mb-3">{restaurant.tagline}</p>}
        {restaurant.description && <p className="max-w-xl mx-auto text-site-fg/70">{restaurant.description}</p>}
        <div className="mt-8 flex gap-3 justify-center flex-wrap">
          <a href="#combos" className="px-6 py-3 rounded-full bg-site-secondary text-black font-bold transition transform hover:-translate-y-0.5 hover:shadow-lg hover:opacity-95">Ver combos</a>
          <a href="#cardapio" className="px-6 py-3 rounded-full border border-site-border font-bold transition transform hover:-translate-y-0.5 hover:bg-site-card">Cardápio</a>
        </div>
      </div>
    </div>
  );
}

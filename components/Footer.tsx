import { Phone, Clock, MapPin } from "lucide-react";
import { restaurant } from "../data/restaurant";

export function Footer() {
  return (
    <footer className="border-t border-site-border bg-site-card px-4 py-12 mt-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 text-center sm:text-left">
        {restaurant.whatsapp_display && (
          <div><Phone className="h-6 w-6 mx-auto sm:mx-0 mb-2 text-site-primary" /><h4 className="font-bold mb-1">WhatsApp</h4><p className="text-site-fg/70">{restaurant.whatsapp_display}</p></div>
        )}
        {restaurant.hours && (
          <div><Clock className="h-6 w-6 mx-auto sm:mx-0 mb-2 text-site-primary" /><h4 className="font-bold mb-1">Horário</h4><p className="text-site-fg/70 whitespace-pre-line">{restaurant.hours}</p></div>
        )}
        {(restaurant.address || restaurant.city) && (
          <div><MapPin className="h-6 w-6 mx-auto sm:mx-0 mb-2 text-site-primary" /><h4 className="font-bold mb-1">Localização</h4>{restaurant.address && <p className="text-site-fg/70">{restaurant.address}</p>}{restaurant.city && <p className="text-site-fg/70">{restaurant.city}</p>}</div>
        )}
      </div>
      <div className="text-center text-xs text-site-fg/50 mt-8 pt-6 border-t border-site-border">© {new Date().getFullYear()} {restaurant.name}. Todos os direitos reservados.</div>
    </footer>
  );
}

import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-ink text-bone border-t-[3px] border-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="font-heading font-bold text-2xl uppercase text-white mb-4">
              FOOD TRUCK FRIDAY KONA
            </h3>
            <p className="text-bone/70 text-sm leading-reading max-w-xs">
              Weekly street food gathering on the Kona Coast.
              Trucks, music, community. Every Friday.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-mono text-sm uppercase tracking-wide text-yellow mb-4">
              Pages
            </h4>
            <div className="flex flex-col gap-2">
              <Link to="/" className="text-bone/70 hover:text-yellow text-sm no-underline transition-colors">Home</Link>
              <Link to="/about" className="text-bone/70 hover:text-yellow text-sm no-underline transition-colors">About</Link>
              <Link to="/vendors" className="text-bone/70 hover:text-yellow text-sm no-underline transition-colors">Vendors</Link>
              <Link to="/apply" className="text-bone/70 hover:text-yellow text-sm no-underline transition-colors">Apply to Vend</Link>
              <Link to="/contact" className="text-bone/70 hover:text-yellow text-sm no-underline transition-colors">Contact</Link>
            </div>
          </div>

          {/* Location */}
          <div>
            <h4 className="font-mono text-sm uppercase tracking-wide text-yellow mb-4">
              Find Us
            </h4>
            <a
              href="https://maps.google.com/?cid=11699502220731997097"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2 text-bone/70 hover:text-yellow text-sm no-underline transition-colors"
            >
              <MapPin size={16} className="mt-0.5 flex-shrink-0" />
              <span>
                74-5475 Kamakaeha Ave<br />
                Kailua-Kona, HI 96740
              </span>
            </a>
          </div>
        </div>

        <hr className="border-bone/20 my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-bone/50 text-xs font-mono uppercase tracking-wide">
          <span>&copy; {new Date().getFullYear()} Food Truck Friday Kona</span>
          <span>Kailua-Kona, Big Island, Hawaii</span>
        </div>
      </div>
    </footer>
  );
}

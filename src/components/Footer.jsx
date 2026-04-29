import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-forest text-ivory/70 font-body">
      <div className="max-w-6xl mx-auto px-5 py-12 grid md:grid-cols-3 gap-8">

        {/* Brand */}
        <div>
          <p className="font-display text-ivory text-lg font-semibold mb-1">Burkes' Paradise</p>
          <p className="text-amber text-xs tracking-[0.2em] uppercase mb-3">Backpackers & Campsite</p>
          <p className="text-sm leading-relaxed">
            11 Inverleith Drive, Burnside,<br />
            Bulawayo, Zimbabwe
          </p>
          <p className="text-sm mt-2">
            <a href="tel:+263782311011" className="hover:text-gold transition-colors">
              +263-782-311-011
            </a>
          </p>
          <p className="text-sm">
            <a href="mailto:info@burkes-paradise.com" className="hover:text-gold transition-colors">
              info@burkes-paradise.com
            </a>
          </p>
        </div>

        {/* Quick links */}
        <div>
          <p className="text-ivory font-semibold mb-3 text-sm tracking-widest uppercase">Quick Links</p>
          <ul className="space-y-1.5 text-sm">
            {[
              ['/', 'Home'],
              ['/about', 'About'],
              ['/rates', 'Rates & Prices'],
              ['/faq', 'FAQ'],
              ['/gallery', 'Gallery'],
              ['/directions', 'Directions'],
              ['/contact', 'Contact'],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="hover:text-gold transition-colors">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Social / external */}
        <div>
          <p className="text-ivory font-semibold mb-3 text-sm tracking-widest uppercase">Find Us Online</p>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                href="http://www.tripadvisor.co.uk/Hotel_Review-g298091-d3979671-Reviews-Burkes_Backpackers_Paradise-Bulawayo_Bulawayo_Province.html"
                target="_blank" rel="noopener noreferrer"
                className="hover:text-gold transition-colors flex items-center gap-2"
              >
                ★ TripAdvisor Reviews
              </a>
            </li>
            <li>
              <a
                href="http://www.facebook.com/burkesparadise"
                target="_blank" rel="noopener noreferrer"
                className="hover:text-gold transition-colors"
              >
                Facebook Photos
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/263782311011"
                target="_blank" rel="noopener noreferrer"
                className="hover:text-gold transition-colors"
              >
                💬 WhatsApp Us
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-leaf/20 text-center py-4 text-xs text-ivory/40">
        © {new Date().getFullYear()} Burkes' Paradise for Backpackers · Bulawayo, Zimbabwe
      </div>
    </footer>
  )
}

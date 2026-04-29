import { Link } from 'react-router-dom'

const features = [
  { icon: '🏊', label: 'Swimming Pool', desc: 'Relax poolside with sun loungers' },
  { icon: '📶', label: 'Free Wi-Fi',    desc: 'Stay connected in the bush' },
  { icon: '🍳', label: 'Self-Catering', desc: 'Two shared kitchens on site' },
  { icon: '🚿', label: 'Hot Showers',   desc: 'Clean, hot water every day' },
  { icon: '🛏️', label: 'Private Rooms', desc: 'Twin, double, and dorm options' },
  { icon: '⛺', label: 'Camping',       desc: 'Pitches across the garden' },
]

export default function Home() {
  return (
    <div>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-forest">
        {/* Layered background */}
        <div className="absolute inset-0">
          {/* Gradient mesh */}
          <div className="absolute inset-0 bg-gradient-to-br from-forest via-canopy/80 to-bark/60" />
          {/* Decorative organic circles */}
          <div className="absolute -top-24 -right-24 w-[500px] h-[500px] rounded-full bg-leaf/20 blur-3xl" />
          <div className="absolute bottom-0 -left-24 w-[400px] h-[400px] rounded-full bg-amber/10 blur-3xl" />
          {/* Subtle grid */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}
          />
        </div>

        <div className="relative z-10 text-center px-5 max-w-4xl mx-auto">
          {/* Eyebrow */}
          <p className="fade-up font-body text-amber tracking-[0.3em] uppercase text-xs mb-6">
            Bulawayo, Zimbabwe
          </p>

          <h1 className="fade-up fade-up-delay-1 font-display text-ivory leading-tight text-shadow">
            <span className="block text-5xl md:text-7xl font-bold">Burkes'</span>
            <span className="block text-5xl md:text-7xl font-light italic text-gold">Paradise</span>
          </h1>

          <p className="fade-up fade-up-delay-2 font-body text-ivory/80 text-lg md:text-xl mt-6 max-w-xl mx-auto leading-relaxed">
            A family-run backpackers' hostel &amp; campsite set on 12 beautiful acres of
            natural bush — the ideal budget stay for travellers and overlanders.
          </p>

          <div className="fade-up fade-up-delay-3 flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <Link
              to="/rates"
              className="bg-amber hover:bg-gold text-forest font-body font-bold px-8 py-3.5 rounded transition-colors duration-200 text-sm tracking-wide"
            >
              View Rates
            </Link>
            <Link
              to="/contact"
              className="border border-ivory/40 hover:border-ivory text-ivory font-body px-8 py-3.5 rounded transition-colors duration-200 text-sm tracking-wide"
            >
              Get in Touch
            </Link>
          </div>

          {/* Scroll hint */}
          <div className="fade-up fade-up-delay-4 mt-16 flex flex-col items-center gap-2 text-ivory/30">
            <span className="text-xs tracking-widest uppercase font-body">Scroll</span>
            <div className="w-px h-10 bg-gradient-to-b from-ivory/30 to-transparent" />
          </div>
        </div>
      </section>

      {/* ── Welcome strip ────────────────────────────────────── */}
      <section className="bg-amber py-3 px-5">
        <p className="text-center text-forest font-body text-sm font-bold tracking-wide">
          ⚠️ Cash only · Please bring US Dollars · Card facilities not available ·{' '}
          <Link to="/contact" className="underline underline-offset-2 hover:opacity-80">Questions? Contact us</Link>
        </p>
      </section>

      {/* ── Welcome prose ────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-5 py-20 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-amber font-body text-xs tracking-[0.3em] uppercase mb-3">Welcome</p>
          <h2 className="font-display text-4xl md:text-5xl text-forest leading-tight mb-6">
            Your home away<br />
            <span className="italic text-canopy">from home</span>
          </h2>
          <p className="font-body text-bark leading-relaxed mb-4">
            Burkes' Paradise is the ideal place to stay in Bulawayo for backpackers and campers.
            We provide self-catering accommodation for travellers on a tight budget.
          </p>
          <p className="font-body text-bark leading-relaxed mb-8">
            Come and enjoy comfortable, clean facilities set within a beautiful, spacious
            and relaxing environment — set on a 12-acre plot covered in natural bush and
            well-maintained lawns.
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link
              to="/about"
              className="font-body text-sm text-canopy border-b border-canopy hover:text-amber hover:border-amber transition-colors pb-0.5"
            >
              Why Paradise? →
            </Link>
            <Link
              to="/rates"
              className="font-body text-sm text-canopy border-b border-canopy hover:text-amber hover:border-amber transition-colors pb-0.5"
            >
              See Rates →
            </Link>
          </div>
        </div>

        {/* Stats card */}
        <div className="grid grid-cols-2 gap-4">
          {[
            { num: '12', unit: 'acres', desc: 'of natural paradise' },
            { num: '4',  unit: '+',     desc: 'room types available' },
            { num: '$10',unit: '/night', desc: 'camping per person' },
            { num: '∞',  unit: '',       desc: 'tranquillity' },
          ].map(stat => (
            <div key={stat.num} className="bg-ivory border border-leaf/20 rounded-lg p-6 text-center">
              <p className="font-display text-4xl text-forest font-bold">
                {stat.num}<span className="text-amber text-2xl">{stat.unit}</span>
              </p>
              <p className="font-body text-bark text-sm mt-1">{stat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Facilities ───────────────────────────────────────── */}
      <section className="bg-forest py-20 px-5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-amber font-body text-xs tracking-[0.3em] uppercase mb-3">On Site</p>
            <h2 className="font-display text-4xl text-ivory">What we offer</h2>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {features.map(f => (
              <div
                key={f.label}
                className="bg-canopy/40 border border-leaf/20 rounded-xl p-6 hover:bg-canopy/60 transition-colors duration-200 group"
              >
                <span className="text-3xl block mb-3 group-hover:scale-110 transition-transform duration-200 inline-block">{f.icon}</span>
                <h3 className="font-display text-ivory text-lg mb-1">{f.label}</h3>
                <p className="font-body text-ivory/60 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TripAdvisor CTA ──────────────────────────────────── */}
      <section className="max-w-3xl mx-auto text-center py-20 px-5">
        <p className="text-amber font-body text-xs tracking-[0.3em] uppercase mb-3">Reviews</p>
        <h2 className="font-display text-3xl text-forest mb-4">See what travellers say</h2>
        <p className="font-body text-bark mb-8">
          Burkes' Paradise is listed in Lonely Planet and Rough Guide and celebrated by
          hundreds of travellers on TripAdvisor.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="http://www.tripadvisor.co.uk/Hotel_Review-g298091-d3979671-Reviews-Burkes_Backpackers_Paradise-Bulawayo_Bulawayo_Province.html"
            target="_blank" rel="noopener noreferrer"
            className="bg-forest hover:bg-canopy text-ivory font-body font-bold px-8 py-3.5 rounded text-sm tracking-wide transition-colors"
          >
            TripAdvisor ★
          </a>
          <a
            href="http://www.facebook.com/burkesparadise"
            target="_blank" rel="noopener noreferrer"
            className="border border-forest/40 hover:border-forest text-forest font-body px-8 py-3.5 rounded text-sm tracking-wide transition-colors"
          >
            Photos on Facebook
          </a>
        </div>
      </section>
    </div>
  )
}

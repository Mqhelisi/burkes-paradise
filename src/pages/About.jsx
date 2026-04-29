import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'

const why = [
  {
    icon: '🌳',
    title: 'Tranquil Gardens',
    desc: 'The tranquillity of spacious gardens with wide lawns and shady trees.',
  },
  {
    icon: '💧',
    title: 'Cascading Water',
    desc: 'The soothing sound of cascading water as it trickles between two large fish ponds.',
  },
  {
    icon: '🐦',
    title: 'Birdsong',
    desc: 'The flutter and songs of the numerous birds that have made Paradise their home.',
  },
]

export default function About() {
  return (
    <div>
      <PageHeader
        eyebrow="Our Story"
        title="About Paradise"
        subtitle="A family-run slice of Zimbabwean paradise since the early 2000s"
      />

      <section className="max-w-6xl mx-auto px-5 py-20 grid md:grid-cols-2 gap-16 items-start">
        {/* Text */}
        <div className="fade-up">
          <h2 className="font-display text-3xl text-forest mb-6">The Burke Family</h2>
          <p className="font-body text-bark leading-relaxed mb-4">
            Burkes' Paradise is a family-run business, presently run by Adam Burke,
            assisted by his wife Vicki and entertained by his children Daniel, Johnny
            &amp; Gracie-Joy. They all live on site at Burkes' Paradise.
          </p>
          <p className="font-body text-bark leading-relaxed mb-4">
            We also have 3 dogs who enjoy the numerous guests who come to visit.
          </p>
          <p className="font-body text-bark leading-relaxed mb-6">
            As the popularity of Burkes' Paradise has grown it has been listed in many
            travellers' guide books including Lonely Planet and Rough Guide.
          </p>
          <p className="font-body text-bark leading-relaxed mb-8">
            Although it was originally known as Backpackers Paradise it is now called
            Burkes' Paradise or Burkes' Backpackers Paradise to distinguish it from
            other establishments in Bulawayo who have mimicked the name.
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link
              to="/reviews"
              className="font-body text-sm bg-amber hover:bg-gold text-forest font-bold px-6 py-2.5 rounded transition-colors"
            >
              Read Reviews
            </Link>
            <Link
              to="/rates"
              className="font-body text-sm border border-canopy text-canopy hover:bg-canopy hover:text-ivory px-6 py-2.5 rounded transition-colors"
            >
              Our Rates
            </Link>
          </div>
        </div>

        {/* Why Paradise */}
        <div className="fade-up fade-up-delay-2">
          <div className="bg-ivory border border-leaf/20 rounded-2xl p-8">
            <h2 className="font-display text-2xl text-forest mb-2 italic">Why "Paradise"?</h2>
            <p className="font-body text-bark text-sm mb-6">
              Although this might not be some people's view of paradise, our guests
              have discovered why we've named this spot Paradise.
            </p>
            <div className="space-y-5">
              {why.map(w => (
                <div key={w.title} className="flex gap-4 items-start">
                  <span className="text-2xl flex-shrink-0">{w.icon}</span>
                  <div>
                    <p className="font-display text-forest font-semibold">{w.title}</p>
                    <p className="font-body text-bark text-sm leading-relaxed">{w.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="font-display italic text-canopy text-lg mt-8 border-t border-leaf/20 pt-6">
              "Why don't you come and share our piece of Paradise…"
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

import PageHeader from '../components/PageHeader'

const reviews = [
  {
    source: 'Lonely Planet',
    subtitle: 'Zimbabwe – 4th Revised edition (2002)',
    authors: 'Deanna Swaney & Myra Shackley',
    isbn: '978-1740590433 · Page 285',
    text: `About 5km from the town centre you'll find this friendly, secure and quiet lodge run by Allan Burke.
    Rates include linen and the use of the pool, barbecue, video, laundry and cooking facilities.
    You can catch a commuter minibus from the corner of Twelfth Ave and Josiah Tongogara St for US$0.50.
    It's on a large and leafy estate and the entrance is only 200m from the Mabukuwene Nature Reserve.`,
  },
  {
    source: 'Rough Guide',
    subtitle: 'Zimbabwe – 4th Revised edition (2000)',
    authors: 'Tony Pinchuck & Barbara McCrea',
    isbn: '978-1858285320 · Page 154',
    text: `6km south of the centre is unquestionably the coolest hostel in town. Set in twelve rambling acres
    of peaceful garden, it has a block of five no-frills double rooms next to the pool, and a detached cottage
    that contains a five-bed dorm, kitchen and a small shop selling bread, cheese, milk, oats, fruit and
    vegetables. The owners, who live on the same property, are friendly and obliging.`,
  },
]

export default function Reviews() {
  return (
    <div>
      <PageHeader
        eyebrow="What People Say"
        title="Reviews"
        subtitle="Published reviews from well-known travel guides"
      />

      <section className="max-w-4xl mx-auto px-5 py-20 space-y-10">
        {reviews.map(r => (
          <div
            key={r.source}
            className="bg-ivory border-l-4 border-amber rounded-r-2xl p-8 shadow-sm fade-up"
          >
            <div className="flex items-start justify-between flex-wrap gap-4 mb-5">
              <div>
                <p className="font-display text-2xl text-forest font-bold">{r.source}</p>
                <p className="font-body text-bark text-sm mt-0.5">{r.subtitle}</p>
                <p className="font-body text-bark/70 text-xs mt-0.5">{r.authors}</p>
              </div>
              <span className="bg-amber/20 text-amber font-body text-xs px-3 py-1 rounded-full tracking-wide">
                Published Review
              </span>
            </div>
            <blockquote className="font-body text-bark leading-relaxed text-base italic border-l border-leaf/30 pl-4">
              {r.text}
            </blockquote>
            <p className="font-body text-bark/50 text-xs mt-4">{r.isbn}</p>
          </div>
        ))}

        {/* TripAdvisor */}
        <div className="bg-forest rounded-2xl p-8 text-ivory text-center fade-up fade-up-delay-2">
          <p className="font-display text-2xl mb-2">TripAdvisor</p>
          <p className="font-body text-ivory/70 mb-6 text-sm">
            Read what hundreds of travellers have to say about their stay with us.
          </p>
          <a
            href="http://www.tripadvisor.co.uk/Hotel_Review-g298091-d3979671-Reviews-Burkes_Backpackers_Paradise-Bulawayo_Bulawayo_Province.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-amber hover:bg-gold text-forest font-body font-bold px-8 py-3 rounded transition-colors text-sm"
          >
            Read TripAdvisor Reviews ★
          </a>
        </div>
      </section>
    </div>
  )
}

import PageHeader from '../components/PageHeader'

export default function Directions() {
  return (
    <div>
      <PageHeader
        eyebrow="Getting Here"
        title="Directions"
        subtitle="Finding Burkes' Paradise in Bulawayo"
      />

      <section className="max-w-5xl mx-auto px-5 py-20">
        {/* GPS */}
        <div className="bg-forest text-ivory rounded-2xl p-8 mb-10 flex flex-col sm:flex-row gap-8 items-center fade-up">
          <div className="text-center">
            <p className="text-amber text-xs tracking-[0.3em] uppercase font-body mb-2">GPS Coordinates</p>
            <p className="font-display text-2xl">📍</p>
          </div>
          <div className="font-body flex gap-10">
            <div>
              <p className="text-ivory/60 text-xs uppercase tracking-widest mb-1">South</p>
              <p className="text-xl font-semibold text-gold font-display">20° 12.75'</p>
            </div>
            <div>
              <p className="text-ivory/60 text-xs uppercase tracking-widest mb-1">East</p>
              <p className="text-xl font-semibold text-gold font-display">28° 36.05'</p>
            </div>
          </div>
          <a
            href="https://maps.google.co.zw/maps?saddr=Samuel+Parirenyatwa+Rd,+Bulawayo&daddr=Burke's+Paradise,+Bulawayo"
            target="_blank" rel="noopener noreferrer"
            className="ml-auto bg-amber hover:bg-gold text-forest font-body font-bold px-6 py-2.5 rounded transition-colors text-sm whitespace-nowrap"
          >
            Open in Google Maps
          </a>
        </div>

        {/* Transport options */}
        <div className="space-y-6">
          {[
            {
              icon: '🚗',
              title: 'Driving',
              content: (
                <div className="font-body text-bark leading-relaxed space-y-3 text-sm">
                  <p>
                    Roads from Beit Bridge, Harare, and Plumtree all lead directly into central Bulawayo.
                    From Victoria Falls, turn left from Lady Stanley St onto Masotsha Ndlovu Ave at the T-Junction,
                    then right into Main St at the first traffic lights.
                  </p>
                  <p>
                    At the eastern edge of the central grid is <strong>Samuel Parirenyatwa Road</strong>.
                    Head south towards Hillside (the road becomes Hillside Road). You will pass through two sets
                    of traffic lights — at 23rd Ave and Cecil Ave. Proceed straight through both.
                  </p>
                  <p>
                    <strong>2.5km after the Cecil Ave lights</strong>, turn right into <strong>Inverleith Drive</strong>.
                    Look for a large mobile phone tower on the right — Inverleith Drive is the next right after the tower.
                  </p>
                  <p>
                    A few hundred metres up Inverleith Drive you'll see two stone pillars on the left marked{' '}
                    <strong>"11 Burkes Paradise"</strong>. Follow the 100m driveway to the end and park at Paradise.
                    If no one comes out to greet you — hoot!
                  </p>
                </div>
              ),
            },
            {
              icon: '🚌',
              title: 'Minibus Taxi (Combi / ET / Chova)',
              content: (
                <div className="font-body text-bark leading-relaxed space-y-3 text-sm">
                  <p>
                    From central Bulawayo, head to the minibus terminus on the{' '}
                    <strong>8th Avenue side of City Hall</strong>. Ask for a minibus going to <strong>Burnside</strong>.
                    The fare is around <strong>R5 (≈ US$0.50)</strong>.
                  </p>
                  <p>After leaving the city centre the minibus passes through 2 sets of traffic lights about 2km apart. After those lights:</p>
                  <ul className="list-disc list-inside space-y-1 ml-2">
                    <li>If on the <strong>right side</strong>: watch for a mobile phone tower on the right, then ask to stop at the next road ("Inverleith please").</li>
                    <li>If on the <strong>left side</strong>: watch for <em>Whitestone Way</em>, then ask to stop at the next road.</li>
                  </ul>
                  <p>
                    Walk up Inverleith Drive and look for the stone pillars on the left with <strong>"11 Burkes Paradise"</strong>.
                    Walk up the 100m driveway and knock on the door.
                  </p>
                </div>
              ),
            },
            {
              icon: '🚕',
              title: 'Taxi',
              content: (
                <div className="font-body text-bark leading-relaxed text-sm">
                  <p>
                    Taxis are available at the train station and bus stops. We are about{' '}
                    <strong>10 minutes</strong> from central Bulawayo and the fare should be around{' '}
                    <strong>US$8–10</strong>. The driving directions above may help if your driver isn't
                    familiar with all street names.
                  </p>
                </div>
              ),
            },
          ].map(section => (
            <div key={section.title} className="bg-ivory border border-leaf/20 rounded-2xl p-8 fade-up">
              <div className="flex items-center gap-3 mb-5">
                <span className="text-3xl">{section.icon}</span>
                <h2 className="font-display text-forest text-2xl">{section.title}</h2>
              </div>
              {section.content}
            </div>
          ))}
        </div>

        {/* Address card */}
        <div className="mt-10 bg-forest rounded-2xl p-8 text-ivory text-center fade-up">
          <p className="font-display text-2xl mb-2">Our Address</p>
          <p className="font-body text-ivory/80 text-lg">11 Inverleith Drive, Burnside</p>
          <p className="font-body text-ivory/80">Bulawayo, Zimbabwe</p>
          <a
            href="https://maps.google.co.uk/maps?ie=UTF8&cid=2033339201760143464&q=Burke's+Backpackers'+Paradise+Lodge"
            target="_blank" rel="noopener noreferrer"
            className="inline-block mt-6 bg-amber hover:bg-gold text-forest font-body font-bold px-8 py-3 rounded transition-colors text-sm"
          >
            View on Google Maps
          </a>
        </div>
      </section>
    </div>
  )
}

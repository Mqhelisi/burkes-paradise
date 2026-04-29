import PageHeader from '../components/PageHeader'

// Placeholder gallery items — replace src values with actual photos
const photos = [
  { id: 1,  label: 'Entrance Pillars',     color: '#1b3a28', src: '/1.webp' },
  { id: 2,  label: 'Swimming Pool',        color: '#2a5c3f', src: '/2.webp' },
  { id: 3,  label: 'Garden & Lawns',       color: '#3d7a55', src: '/3.webp' },
  { id: 4,  label: 'Dorm Room',            color: '#6b4f37', src: '/4.webp' },
  { id: 5,  label: 'Twin Room',            color: '#c4873a', src: '/5.webp' },
  { id: 6,  label: 'Self-Catering Kitchen',color: '#1b3a28', src: '/6.webp' },
  { id: 7,  label: 'Fish Ponds',           color: '#2a5c3f', src: '/7.webp' },
  { id: 8,  label: 'Bush & Birds',         color: '#3d7a55', src: '/8.webp' },
  { id: 9,  label: 'Camping Area',         color: '#c27a5a', src: '/9.webp' },
]

export default function Gallery() {
  return (
    <div>
      <PageHeader
        eyebrow="Photos"
        title="Gallery"
        subtitle="A glimpse of life at Burkes' Paradise"
      />

      <section className="max-w-6xl mx-auto px-5 py-20">
        <p className="font-body text-bark text-center mb-10 max-w-xl mx-auto">
          Replace the placeholder tiles below with your own photos. More photos are
          available on our{' '}
          <a
            href="http://www.facebook.com/burkesparadise"
            target="_blank" rel="noopener noreferrer"
            className="text-canopy underline hover:text-amber transition-colors"
          >
            Facebook page
          </a>.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {photos.map(p => (
            <div
              key={p.id}
              className="relative rounded-xl overflow-hidden aspect-[4/3] group cursor-pointer hover:shadow-xl transition-shadow"
              style={{ backgroundColor: p.color }}
            >
              {/* Placeholder */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl opacity-30">📸</span>
              </div>
              {/* Hover overlay */}
              <img
                src={p.src}
                alt={p.label}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-200 flex items-end p-4">
              

                <p className="font-body text-ivory text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-200">
                  {p.label}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Facebook CTA */}
        <div className="text-center mt-14">
          <a
            href="http://www.facebook.com/burkesparadise"
            target="_blank" rel="noopener noreferrer"
            className="inline-block bg-forest hover:bg-canopy text-ivory font-body font-bold px-10 py-3.5 rounded transition-colors text-sm"
          >
            See More Photos on Facebook
          </a>
        </div>
      </section>
    </div>
  )
}

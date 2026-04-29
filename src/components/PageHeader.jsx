export default function PageHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="bg-forest px-5 py-20 text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-forest to-canopy opacity-80" />
      <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-leaf/10 blur-3xl" />
      <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full bg-amber/10 blur-3xl" />
      <div className="relative z-10 max-w-3xl mx-auto fade-up">
        {eyebrow && (
          <p className="text-amber font-body text-xs tracking-[0.3em] uppercase mb-3">{eyebrow}</p>
        )}
        <h1 className="font-display text-ivory text-4xl md:text-5xl font-bold mb-4">{title}</h1>
        {subtitle && (
          <p className="font-body text-ivory/70 text-lg">{subtitle}</p>
        )}
      </div>
    </div>
  )
}

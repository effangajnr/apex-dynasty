export default function PageHeader({ title, subtitle }) {
  return (
    <div className="bg-gradient-to-br from-primary to-primary-light pt-36 pb-20 text-center text-white px-6">
      <div className="max-w-[1200px] mx-auto">
        <span className="badge">Apex Dynasty Schools</span>
        <h1 className="text-4xl md:text-5xl font-display text-white mb-4">{title}</h1>
        {subtitle && (
          <p className="text-lg text-white/80 max-w-xl mx-auto">{subtitle}</p>
        )}
      </div>
    </div>
  )
}
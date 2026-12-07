
function PageHeader({ title, subtitle, label }) {
  return (
    <section className="bg-[#174638] text-white px-6 py-16 md:py-20">
      <div className="max-w-7xl mx-auto">

        {label && (
          <p className="text-yellow-300 text-sm font-bold uppercase tracking-widest mb-4">
            {label}
          </p>
        )}

        <h1 className="text-4xl md:text-5xl font-extrabold mb-5">
          {title}
        </h1>

        <p className="text-gray-200 text-lg max-w-2xl leading-relaxed">
          {subtitle}
        </p>

      </div>
    </section>
  )
}

export default PageHeader

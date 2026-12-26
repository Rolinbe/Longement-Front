import React from 'react'

function PageHero({ breadcrumb, title, subtitle, action }) {
  return (
    <section className="page-hero mb-7 flex min-h-[180px] flex-col justify-center rounded-[24px] p-8 text-white shadow-[0_10px_30px_rgba(22,41,74,0.16)] md:p-10">
      <div className="flex w-full flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
        <div className="min-w-0">
          <p className="text-xs font-bold tracking-wide text-white/80">{breadcrumb}</p>
          <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">{title}</h1>
          <p className="mt-2 text-sm leading-relaxed text-white/85">{subtitle}</p>
        </div>
        {action && <div className="page-hero-action w-full shrink-0 sm:w-auto">{action}</div>}
      </div>
    </section>
  )
}

export default PageHero

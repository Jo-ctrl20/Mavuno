const packages = [
  {
    title: 'Pre-Primary (PP1–PP2)',
    meta: 'Per term · Inclusive of snacks & lunch',
    price: 'KES 12,500',
    note: 'Optional transport available',
  },
  {
    title: 'Primary (Grades 1–6)',
    meta: 'Per term · Includes CBC workbooks & lunch',
    price: 'KES 16,500',
    note: 'Installment plans supported',
    popular: true,
  },
  {
    title: 'Junior School (Grades 7–9)',
    meta: 'Per term · Includes STEM & coding labs',
    price: 'KES 21,000',
    note: 'Lab & assessment fees included',
  },
]

export default function Fees() {
  return (
    <section id="fees" className="bg-primary-light/60 border-y border-outline">
      <div className="max-w-7xl mx-auto px-lg py-2xl md:py-3xl flex flex-col gap-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-md">
          <div className="flex flex-col gap-sm max-w-prose">
            <h2 className="font-headline text-headline-lg text-on-surface text-balance">Transparent termly fees</h2>
            <p className="font-body text-body-lg text-muted text-pretty">
              All-inclusive tuition covering nutritious hot lunches, CBC learning materials, and co-curricular
              clubs. Pay securely via M-Pesa Paybill or bank transfer.
            </p>
          </div>
          <div className="inline-flex items-center gap-sm px-md py-sm rounded bg-surface border border-outline self-start">
            <span className="material-symbols-outlined text-[20px] text-primary" aria-hidden="true">smartphone</span>
            <span className="font-label text-label-lg text-on-surface">M-Pesa Paybill Accepted</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch">
          {packages.map((pkg) => (
            <article
              key={pkg.title}
              className={`bg-surface rounded-md p-lg shadow-[0_1px_3px_rgba(0,0,0,0.06)] flex flex-col justify-between gap-md h-full border ${
                pkg.popular ? 'border-primary' : 'border-outline'
              }`}
            >
              <header className="flex flex-col gap-xs">
                <div className="flex items-center justify-between gap-sm">
                  <h3 className="font-title text-title-md text-on-surface">{pkg.title}</h3>
                  {pkg.popular && (
                    <span className="px-sm py-xs rounded-full bg-accent text-on-accent font-label text-label-md whitespace-nowrap">
                      Popular
                    </span>
                  )}
                </div>
                <p className="font-body text-body-md text-muted">{pkg.meta}</p>
              </header>
              <p className="font-headline text-headline-lg text-primary tabular-nums">{pkg.price}</p>
              <footer className="pt-sm border-t border-outline flex items-center justify-between gap-sm">
                <span className="font-caption text-caption text-muted">{pkg.note}</span>
                <a
                  href="../parent-registration/ParentRegistration.html"
                  className="font-label text-label-lg text-primary hover:text-primary-dark whitespace-nowrap"
                >
                  Apply →
                </a>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

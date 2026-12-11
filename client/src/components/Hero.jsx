import Button from './Button'

const stats = [
  { value: '98%', label: 'KPSEA transition readiness' },
  { value: '1:18', label: 'Facilitator-to-learner ratio' },
  { value: 'PP1–G9', label: 'Full CBC pathway' },
]

export default function Hero() {
  return (
    <section className="bg-surface border-b border-outline">
      <div className="max-w-7xl mx-auto px-lg py-2xl md:py-3xl grid grid-cols-1 lg:grid-cols-12 gap-xl items-center">
        <div className="lg:col-span-6 flex flex-col items-start gap-lg">
          <div className="inline-flex items-center gap-sm px-md py-xs rounded-full bg-primary-light border border-primary/20 text-on-primary-light">
            <span className="material-symbols-outlined text-[18px] text-primary" aria-hidden="true">verified</span>
            <span className="font-label text-label-md text-primary">
              Accredited by the Ministry of Education · Kenya
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Growing every learner
          </h1>

          <p className="font-body text-body-lg text-muted text-pretty max-w-prose">
            Mavuno School nurtures curious, confident Kenyan learners from PP1 through Grade 9. With
            Competency Based Curriculum (CBC) mastery tracking, dedicated facilitators, and seamless
            M-Pesa parent portals, every child&#39;s harvest of potential is supported.
          </p>

          <div className="flex flex-wrap items-center gap-md pt-xs">
            <Button href="../parent-registration/ParentRegistration.html">
              Apply Now
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">arrow_forward</span>
            </Button>
            <Button variant="secondary" href="../login/Login.html">
              Parent Login
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-sm sm:gap-lg pt-md border-t border-outline w-full">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="font-headline text-headline-sm sm:text-headline-md text-primary tabular-nums">
                  {stat.value}
                </span>
                <span className="font-caption text-caption text-muted">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 w-full">
          <div className="relative rounded-lg overflow-hidden border border-outline shadow-[0_1px_3px_rgba(0,0,0,0.06)] bg-surface-variant">
            <img
              src="https://lh3.googleusercontent.com/aida/ALJJyrAz8XGjPpJIrP1T3xOfkRoaLLHNrz9jKIfwCoJLpmbBxhVtiNypIHKFedF4MSVIT7ltTHBN8F-U5VqN8qEgi36z3qZp1Cmndvxdo9L3AAb7UK6H8DOwHxYBrd0mJrN2DKqMqprNmHjuuvURAeZYEmJefIwC9oIOni4OdZ4nPH6ASZfrN7CQLKrDWJl6uJMGNJEmpbycY69f4MS2I4U3x4NW0aWxs_wVVqUL_tf2hJa4W0f8x5E"
              alt="Mavuno School learners in forest green and gold uniforms collaborating in the sunlit Nairobi campus courtyard"
              loading="eager"
              className="w-full h-[300px] sm:h-[420px] object-cover"
            />
            <div className="p-md bg-surface border-t border-outline flex flex-col items-start gap-sm sm:flex-row sm:items-center sm:justify-between sm:gap-md">
              <div className="flex items-center gap-sm">
                <span className="w-8 h-8 rounded-full bg-accent text-on-accent flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">calendar_month</span>
                </span>
                <div className="flex flex-col">
                  <span className="font-label text-label-lg text-on-surface">2026 Admissions Open</span>
                  <span className="font-caption text-caption text-muted">
                    Term 1 &amp; mid-year transfers welcome
                  </span>
                </div>
              </div>
              <span className="px-sm py-xs rounded-full bg-primary-light text-primary font-label text-label-md whitespace-nowrap">
                Nairobi Campus
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

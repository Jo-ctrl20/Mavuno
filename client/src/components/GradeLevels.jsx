const levels = [
  {
    icon: 'child_care',
    title: 'Pre-Primary (PP1–PP2)',
    description: 'Ages 4–5. Play-based language, early numeracy, psychomotor, and creative activities.',
    tag: 'Early Years Foundation',
  },
  {
    icon: 'menu_book',
    title: 'Lower Primary (Grades 1–3)',
    description: 'Ages 6–8. English, Kiswahili, mathematics, environmental studies, and guided reading.',
    tag: 'Core Literacy & Numeracy',
  },
  {
    icon: 'science',
    title: 'Upper Primary (Grades 4–6)',
    description: 'Ages 9–11. Science & technology, agriculture, social studies, and KPSEA preparation.',
    tag: 'Inquiry & Projects',
  },
  {
    icon: 'biotech',
    title: 'Junior School (Grades 7–9)',
    description: 'Ages 12–14. Integrated science, pre-technical studies, coding labs, and career pathways.',
    tag: 'STEM & Pathways',
  },
]

export default function GradeLevels() {
  return (
    <section id="grade-levels" className="bg-surface border-y border-outline">
      <div className="max-w-7xl mx-auto px-lg py-2xl md:py-3xl flex flex-col gap-xl">
        <div className="flex flex-col gap-sm max-w-prose">
          <h2 className="font-headline text-headline-lg text-on-surface text-balance">Grade levels offered</h2>
          <p className="font-body text-body-lg text-muted text-pretty">
            Structured stages designed around each learner&#39;s developmental milestones under the Kenyan
            CBC framework.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg items-stretch">
          {levels.map((level) => (
            <article
              key={level.title}
              className="bg-surface rounded-md border border-outline p-lg shadow-[0_1px_3px_rgba(0,0,0,0.06)] flex flex-col justify-between gap-md h-full"
            >
              <div className="flex flex-col gap-sm">
                <div className="w-10 h-10 rounded bg-primary-light text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">{level.icon}</span>
                </div>
                <h3 className="font-title text-title-md text-on-surface">{level.title}</h3>
                <p className="font-body text-body-md text-muted text-pretty">{level.description}</p>
              </div>
              <span className="font-label text-label-md text-primary">{level.tag}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

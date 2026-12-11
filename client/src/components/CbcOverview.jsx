const masteryLevels = [
  {
    code: 'EE1',
    color: 'bg-cbc-ee',
    title: 'Exceeding Expectations',
    description: 'Applies concepts independently',
  },
  {
    code: 'ME1',
    color: 'bg-cbc-me',
    title: 'Meeting Expectations',
    description: 'Consistently demonstrates skill',
  },
  {
    code: 'AE1',
    color: 'bg-cbc-ae',
    title: 'Approaching Expectations',
    description: 'Building confidence with support',
  },
  {
    code: 'BE1',
    color: 'bg-cbc-be',
    title: 'Below Expectations',
    description: 'Targeted facilitator coaching',
  },
]

export default function CbcOverview() {
  return (
    <section id="cbc-overview" className="max-w-7xl mx-auto px-lg py-2xl md:py-3xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-center">
        <div className="lg:col-span-5 w-full">
          <div className="rounded-md overflow-hidden border border-outline shadow-[0_1px_3px_rgba(0,0,0,0.06)] bg-surface">
            <img
              src="https://lh3.googleusercontent.com/aida/ALJJyrCxS0gUk3RJmoe6wFI_mh6NkTsfgaVhD9aNkKDfHB1YlNEj7b7kSy4RSpAYInzYQoByCRpiUnSS4PB-rmhWtiFkBYoK_EMMZ8clzEYG2ktjKzm2p4Lt9mv-A2IrnHV5WWvlhbb9VHlMmY89Z-fzJ-KwTN_HJLOpuZoMX2HyGzjGTjNJ9hd8v-qQCBfjChtJMd2G_f1hapjjs0eSOVwq66B2L52wqGE0_gTPUMkQejh_MwKW5aJ9"
              alt="Kenyan primary learners engaged in a hands-on CBC science and digital literacy lesson"
              loading="lazy"
              className="w-full h-[260px] sm:h-[360px] object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-lg">
          <div className="flex flex-col gap-sm">
            <h2 className="font-headline text-headline-lg text-on-surface text-balance">
              Competency Based Curriculum, built for real growth
            </h2>
            <p className="font-body text-body-lg text-muted text-pretty max-w-prose">
              Rather than memorizing for a single exam, learners build practical mastery across
              Literacy, STEM, Creative Arts, and Digital Skills. Parents receive clear, encouraging
              termly updates with actionable guidance.
            </p>
          </div>

          <div className="bg-surface rounded-md border border-outline p-lg shadow-[0_1px_3px_rgba(0,0,0,0.06)] flex flex-col gap-md">
            <div className="flex items-center justify-between gap-md">
              <h3 className="font-title text-title-md text-on-surface">How we track CBC mastery</h3>
              <span className="font-caption text-caption text-muted">KICD Rubrics</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
              {masteryLevels.map((level) => (
                <div key={level.code} className="flex items-start gap-sm p-sm rounded bg-surface-variant">
                  <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-surface border border-outline text-on-surface font-label text-label-md shrink-0">
                    <span className={`w-2 h-2 rounded-full ${level.color}`} aria-hidden="true" />
                    {level.code}
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-lg text-on-surface">{level.title}</span>
                    <span className="font-caption text-caption text-muted">{level.description}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

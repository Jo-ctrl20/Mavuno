const testimonials = [
  {
    quote:
      '“The termly CBC reports tell us exactly how Amani is progressing in English and Mathematics, and paying fees via M-Pesa takes less than a minute.”',
    initials: 'GW',
    name: 'Grace Wanjiku',
    role: 'Parent of Amani Wanjiru · Grade 5 East',
    avatar: 'bg-primary-light text-primary',
  },
  {
    quote:
      '“Brian joined Grade 7 shy about science. Within two terms of hands-on lab projects, he is leading his group\u2019s solar irrigation prototype.”',
    initials: 'DO',
    name: 'David Otieno',
    role: 'Parent of Brian Otieno · Grade 7 North',
    avatar: 'bg-primary-light text-primary',
  },
  {
    quote:
      '“Every facilitator has clear learner rubrics and parent communication tools in one place, so no child falls behind unnoticed.”',
    initials: 'JK',
    name: 'Mr. Joseph Kamau',
    role: 'Senior CBC Facilitator · Upper Primary',
    avatar: 'bg-accent text-on-accent',
  },
]

export default function Testimonials() {
  return (
    <section className="max-w-7xl mx-auto px-lg py-2xl md:py-3xl flex flex-col gap-xl">
      <div className="flex flex-col gap-sm max-w-prose">
        <h2 className="font-headline text-headline-lg text-on-surface text-balance">
          Trusted by Mavuno families &amp; educators
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch">
        {testimonials.map((testimonial) => (
          <article
            key={testimonial.name}
            className="bg-surface rounded-md border border-outline p-lg shadow-[0_1px_3px_rgba(0,0,0,0.06)] flex flex-col justify-between gap-md h-full"
          >
            <p className="font-body text-body-md text-on-surface text-pretty">{testimonial.quote}</p>
            <div className="flex items-center gap-sm pt-sm border-t border-outline">
              <div
                className={`w-10 h-10 rounded-full ${testimonial.avatar} font-label text-label-lg flex items-center justify-center shrink-0`}
              >
                {testimonial.initials}
              </div>
              <div className="flex flex-col">
                <span className="font-label text-label-lg text-on-surface">{testimonial.name}</span>
                <span className="font-caption text-caption text-muted">{testimonial.role}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

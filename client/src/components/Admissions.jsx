import Button from './Button'

const steps = [
  {
    number: '1',
    icon: 'person_add',
    title: 'Register',
    description: 'Create your parent account with phone & OTP.',
  },
  {
    number: '2',
    icon: 'edit_document',
    title: 'Apply',
    description: 'Submit learner details, birth certificate & grade.',
  },
  {
    number: '3',
    icon: 'task_alt',
    title: 'Get accepted',
    description: 'Receive admission decision & placement letter.',
  },
  {
    number: '4',
    icon: 'payments',
    title: 'Pay',
    description: 'Settle term fees seamlessly via M-Pesa STK push.',
    accent: true,
  },
  {
    number: '5',
    icon: 'school',
    title: 'Learn',
    description: 'Join class and track CBC progress every week.',
    last: true,
  },
]

export default function Admissions() {
  return (
    <section id="admissions" className="max-w-7xl mx-auto px-lg py-2xl md:py-3xl flex flex-col gap-xl">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-md">
        <div className="flex flex-col gap-sm max-w-prose">
          <h2 className="font-headline text-headline-lg text-on-surface text-balance">Simple 5-step admissions</h2>
          <p className="font-body text-body-lg text-muted text-pretty">
            Complete your child&#39;s application online in minutes and track every stage from your Parent
            Portal.
          </p>
        </div>
        <Button
          href="../parent-registration/ParentRegistration.html"
          className="self-start"
        >
          Start Registration
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-md items-stretch">
        {steps.map((step) => (
          <div
            key={step.number}
            className={`bg-surface rounded-md border border-outline p-md shadow-[0_1px_3px_rgba(0,0,0,0.06)] flex flex-col gap-sm ${
              step.last ? 'sm:col-span-2 lg:col-span-1' : ''
            }`}
          >
            <div className="flex items-center justify-between">
              <span
                className={`w-8 h-8 rounded-full font-label text-label-lg flex items-center justify-center tabular-nums ${
                  step.accent ? 'bg-accent text-on-accent' : 'bg-primary text-on-primary'
                }`}
              >
                {step.number}
              </span>
              <span className="material-symbols-outlined text-[20px] text-primary" aria-hidden="true">
                {step.icon}
              </span>
            </div>
            <h3 className="font-title text-title-md text-on-surface">{step.title}</h3>
            <p className="font-body text-body-md text-muted">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

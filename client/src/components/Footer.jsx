const admissionsLinks = [
  { href: '../parent-registration/ParentRegistration.html', label: 'Parent Registration' },
  { href: '../login/Login.html', label: 'Parent & Staff Login' },
  { href: '#fees', label: 'Termly Fee Structure' },
  { href: '#cbc-overview', label: 'CBC Curriculum' },
]

export default function Footer() {
  return (
    <footer id="contact" className="bg-primary-dark text-on-primary-dark">
      <div className="max-w-7xl mx-auto px-lg py-2xl grid grid-cols-1 md:grid-cols-4 gap-xl">
        <div className="md:col-span-2 flex flex-col gap-md">
          <div className="flex items-center gap-sm">
            <div className="w-9 h-9 rounded bg-accent text-on-accent flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">eco</span>
            </div>
            <span className="font-title text-title-md text-on-primary-dark">Mavuno School</span>
          </div>
          <p className="font-body text-body-md text-primary-light max-w-prose">
            Growing every learner through warm mentorship, CBC mastery, and strong family partnerships.
            Accredited by the Ministry of Education, Republic of Kenya.
          </p>
        </div>

        <div className="flex flex-col gap-sm">
          <h3 className="font-label text-label-lg text-accent">Admissions &amp; Portal</h3>
          {admissionsLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-body text-body-md text-primary-light hover:text-on-primary-dark"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-sm">
          <h3 className="font-label text-label-lg text-accent">Contact Us</h3>
          <p className="font-body text-body-md text-primary-light">Kileleshwa Ring Road, Nairobi</p>
          <p className="font-body text-body-md text-primary-light tabular-nums">+254 712 345 678</p>
          <p className="font-body text-body-md text-primary-light">admissions@mavunoschool.ac.ke</p>
          <p className="font-caption text-caption text-primary-light/80">Mon–Fri, 7:30 AM – 4:30 PM EAT</p>
        </div>
      </div>

      <div className="border-t border-on-primary-dark/15">
        <div className="max-w-7xl mx-auto px-lg py-md flex flex-col sm:flex-row items-center justify-between gap-sm">
          <span className="font-caption text-caption text-primary-light/80">
            © 2026 Mavuno School. All rights reserved.
          </span>
          <span className="font-caption text-caption text-primary-light/80 text-center sm:text-right">
            Ministry of Education Reg. No. MOE/CBC/2026/0418
          </span>
        </div>
      </div>
    </footer>
  )
}

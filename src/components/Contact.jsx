import { FadeUp, SectionHeading } from './ui'
import { EMAIL, SOCIAL_LINKS } from '../data/portfolioData'

export default function Contact() {
  return (
    <section id="contact" className="py-[120px] px-[5%] bg-bg-card">
      <div className="max-w-[600px] mx-auto text-center">
        <SectionHeading label="Get in touch" title="Let's build something great." />

        <FadeUp delay={0}>
          <p className="text-fg-muted text-base leading-relaxed mb-10">
            Open to roles, freelance projects, and collaborations. Feel free to get in touch by email.
          </p>
        </FadeUp>

        <FadeUp delay={100}>
          <a className="btn-primary inline-flex justify-center py-3.5" href={`mailto:${EMAIL}`}>
            Send an email
          </a>
        </FadeUp>

        <FadeUp delay={200}>
          <div className="flex gap-6 justify-center mt-10 flex-wrap">
            {[{ label: EMAIL, url: `mailto:${EMAIL}` }, ...SOCIAL_LINKS.slice(0, 2)].map(s => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-fg-muted transition-colors duration-200 hover:text-accent-primary"
              >
                {s.label}
              </a>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
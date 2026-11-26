import { FadeUp, SectionHeading } from './ui'
import { ABOUT_CARDS } from '../data/portfolioData'

export default function About() {
  return (
    <section id="about" className="py-[120px] px-[5%] max-w-[1100px] mx-auto">
      <SectionHeading label="About Me" title="Passionate developer who builds." />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <FadeUp delay={0}>
          <div>
            <p className="text-base text-fg-muted leading-relaxed mb-5">
              Full Stack Developer based in Islamabad with hands-on experience in <span className="text-accent-primary">React, Next.js, TypeScript, Laravel, PHP, and MySQL</span>. I currently build responsive interfaces for blockchain and Web3 products at Ovex Technologies.
            </p>
            <p className="text-base text-fg-muted leading-relaxed mb-5">
              Previously, I developed backend features and full-stack applications at Ovex, including a travel booking platform with an AI-powered RAG chatbot. My work also includes Flutter mobile development and Python-based AI integration.
            </p>
            <p className="text-base text-fg-muted leading-relaxed">
              I enjoy solving problems and writing clean, maintainable code that creates useful experiences.
            </p>
          </div>
        </FadeUp>

        <FadeUp delay={150}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ABOUT_CARDS.map((c) => (
              <div key={c.title} className="card-glass p-5">
                <div className="text-[28px] mb-2.5">{c.icon}</div>
                <div className="font-semibold text-sm mb-1.5">{c.title}</div>
                <div className="text-[13px] text-fg-muted leading-relaxed">{c.desc}</div>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
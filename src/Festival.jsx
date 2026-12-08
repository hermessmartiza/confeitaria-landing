import { FESTIVAL, festivalDemoLink } from './festivalContent'

export default function Festival({ whatsappNumber }) {
  const demoLink = festivalDemoLink(whatsappNumber)

  return (
    <section id="festival" className="festival-section" aria-labelledby="festival-title">
      <div className="container">
        <p className="section-kicker">{FESTIVAL.kicker}</p>
        <h2 id="festival-title">{FESTIVAL.title}</h2>
        <p className="section-intro">{FESTIVAL.intro}</p>
        <ol className="festival-steps">
          {FESTIVAL.steps.map((step, index) => (
            <li key={step.title}>
              <span className="festival-step-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="festival-actions">
          {demoLink && <a className="btn btn-primary" href={demoLink}>{FESTIVAL.demoLabel}</a>}
          <a className={demoLink ? 'festival-plan-link' : 'btn btn-primary'} href="#oferta">Ver planos e preços</a>
        </div>
        <p className="festival-costs">{FESTIVAL.costs}</p>
      </div>
    </section>
  )
}

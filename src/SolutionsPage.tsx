import './App.css'

export default function SolutionsPage() {
  return (
    <div className="page-container">
      <section className="section solutions">
        <h1>Solutions</h1>
        <p className="section-intro">
          One integrated platform, four powerful programs — built to deliver better outcomes
          at scale.
        </p>
        <div className="solutions-grid">
          <article className="solution-card">
            <h3>Thrive</h3>
            <p>AI physical pain care from home for muscle and joint conditions.</p>
            <a href="#thrive">Learn more</a>
          </article>
          <article className="solution-card">
            <h3>Bloom</h3>
            <p>AI pelvic care for women at every life stage, from postpartum to menopause.</p>
            <a href="#bloom">Learn more</a>
          </article>
          <article className="solution-card">
            <h3>Move</h3>
            <p>Proactive movement health to reduce injury risk and improve resilience.</p>
            <a href="#move">Learn more</a>
          </article>
          <article className="solution-card">
            <h3>Predict</h3>
            <p>
              AI engine built to detect members at highest risk for avoidable surgery and
              intervene early.
            </p>
            <a href="#predict">Learn more</a>
          </article>
        </div>
      </section>

      <section className="section platform">
        <h2>Meet Fuji36</h2>
        <p className="section-intro">
          The first end‑to‑end care platform that combines artificial intelligence with
          clinical expertise to expand access to world‑class care.
        </p>
        <div className="platform-grid">
          <div className="platform-card">
            <h3>Fewer surgeries, faster recoveries</h3>
            <p>
              Digital physical therapy for MSK conditions that pairs AI motion intelligence
              with licensed clinicians — proven to reduce medical spend and speed recovery.
            </p>
          </div>
          <div className="platform-card">
            <h3>Close the care gap in women's health</h3>
            <p>
              Discreet, expert‑led programs for pelvic pain, bladder leaks, menopause symptoms,
              postpartum issues, and more.
            </p>
          </div>
          <div className="platform-card">
            <h3>Prevent injuries and get members moving</h3>
            <p>
              Personalized movement plans that build whole‑body strength, reduce injury risk,
              and help members stay healthier and more productive.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

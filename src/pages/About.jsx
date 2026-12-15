import PageHeader from '../components/PageHeader.jsx'

function About() {
  return (
    <>
      <PageHeader
        title="About Project"
        description="Learn about HillSafe's purpose, scope, and environmental monitoring goals."
      />
      <section className="placeholder-panel">
        <span className="placeholder-label">Phase 2 placeholder</span>
        <h2>Project overview</h2>
        <p>
          Detailed project information, methodology, and data disclosures will be added in a later phase.
        </p>
      </section>
    </>
  )
}

export default About

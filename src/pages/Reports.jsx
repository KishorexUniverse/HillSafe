import PageHeader from '../components/PageHeader.jsx'

function Reports() {
  return (
    <>
      <PageHeader
        title="Reports & History"
        description="Review past assessments, monitoring records, and generated reports."
      />
      <section className="placeholder-panel">
        <span className="placeholder-label">Phase 2 placeholder</span>
        <h2>Assessment history</h2>
        <p>
          Report generation and historical data views will be implemented in a later phase.
        </p>
      </section>
    </>
  )
}

export default Reports

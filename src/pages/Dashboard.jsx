import PageHeader from '../components/PageHeader.jsx'

function Dashboard() {
  return (
    <>
      <PageHeader
        title="Dashboard"
        description="A central overview for hill road conditions, monitoring activity, and risk alerts."
      />
      <section className="placeholder-panel">
        <span className="placeholder-label">Phase 2 placeholder</span>
        <h2>Monitoring overview</h2>
        <p>
          Dashboard summaries and operational indicators will be added in a later phase.
        </p>
      </section>
    </>
  )
}

export default Dashboard

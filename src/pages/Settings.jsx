import PageHeader from '../components/PageHeader.jsx'

function Settings() {
  return (
    <>
      <PageHeader
        title="Settings"
        description="Manage application preferences and future workspace configuration."
      />
      <section className="placeholder-panel">
        <span className="placeholder-label">Phase 2 placeholder</span>
        <h2>Application preferences</h2>
        <p>
          Configurable settings and account preferences will be implemented in a later phase.
        </p>
      </section>
    </>
  )
}

export default Settings

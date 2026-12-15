function PageHeader({ title, description }) {
  return (
    <header className="page-header">
      <h2 className="page-title">{title}</h2>
      <p className="page-description">{description}</p>
    </header>
  )
}

export default PageHeader

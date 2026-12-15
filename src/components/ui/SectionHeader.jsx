function SectionHeader({
  action,
  className = '',
  description,
  eyebrow,
  title,
}) {
  return (
    <header className={`ui-section-header ${className}`.trim()}>
      <div>
        {eyebrow && <p className="ui-eyebrow">{eyebrow}</p>}
        <h2 className="ui-section-title">{title}</h2>
        {description && <p className="ui-section-description">{description}</p>}
      </div>
      {action && <div className="ui-section-action">{action}</div>}
    </header>
  )
}

export default SectionHeader

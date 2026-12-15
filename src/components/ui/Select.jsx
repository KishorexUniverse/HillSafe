function Select({
  children,
  className = '',
  error,
  hint,
  id,
  label,
  required = false,
  ...props
}) {
  const descriptionId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [descriptionId, errorId].filter(Boolean).join(' ') || undefined

  return (
    <div className="ui-field">
      {label && (
        <label className="ui-label" htmlFor={id}>
          {label}
          {required && <span className="ui-required">Required</span>}
        </label>
      )}
      <select
        id={id}
        className={`ui-select ${error ? 'ui-input-error' : ''} ${className}`.trim()}
        aria-describedby={describedBy}
        aria-invalid={error ? 'true' : undefined}
        required={required}
        {...props}
      >
        {children}
      </select>
      {hint && (
        <p id={descriptionId} className="ui-field-hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="ui-field-error">
          {error}
        </p>
      )}
    </div>
  )
}

export default Select

function Button({
  children,
  className = '',
  disabled = false,
  iconOnly = false,
  size = 'medium',
  type = 'button',
  variant = 'primary',
  ...props
}) {
  const classes = [
    'ui-button',
    `ui-button-${variant}`,
    `ui-button-${size}`,
    iconOnly ? 'ui-button-icon' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button type={type} className={classes} disabled={disabled} {...props}>
      {children}
    </button>
  )
}

export default Button

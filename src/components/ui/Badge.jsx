function Badge({ children, className = '', variant = 'pending', ...props }) {
  const classes = ['ui-badge', `ui-badge-${variant}`, className]
    .filter(Boolean)
    .join(' ')

  return (
    <span className={classes} {...props}>
      {children}
    </span>
  )
}

export default Badge

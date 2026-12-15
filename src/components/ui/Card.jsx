function Card({
  children,
  className = '',
  as: Component = 'section',
  padding = 'default',
  variant = 'standard',
  ...props
}) {
  const classes = [
    'ui-card',
    `ui-card-${variant}`,
    `ui-card-padding-${padding}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Component className={classes} {...props}>
      {children}
    </Component>
  )
}

export default Card

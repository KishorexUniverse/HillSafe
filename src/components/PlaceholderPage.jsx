import Badge from './ui/Badge.jsx'
import Card from './ui/Card.jsx'
import PageHeader from './PageHeader.jsx'

function PlaceholderPage({ description, title, contentTitle, content }) {
  return (
    <>
      <PageHeader title={title} description={description} />
      <Card variant="highlight" padding="large" className="placeholder-panel">
        <Badge variant="pending">Phase 2 placeholder</Badge>
        <h2>{contentTitle}</h2>
        <p>{content}</p>
      </Card>
    </>
  )
}

export default PlaceholderPage

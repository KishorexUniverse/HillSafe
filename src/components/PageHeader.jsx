import SectionHeader from './ui/SectionHeader.jsx'

function PageHeader({ title, description }) {
  return (
    <div className="page-header">
      <SectionHeader title={title} description={description} />
    </div>
  )
}

export default PageHeader

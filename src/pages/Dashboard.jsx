import { useMemo, useState } from 'react'
import {
  ArrowRight,
  CalendarDays,
  FileImage,
  Map,
  MapPinned,
  RefreshCw,
  ScanLine,
  ShieldAlert,
  TriangleAlert,
  Upload,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import Badge from '../components/ui/Badge.jsx'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import SectionHeader from '../components/ui/SectionHeader.jsx'
import LiveDashboardOverview from '../components/dashboard/LiveDashboardOverview.jsx'
import {
  dashboardStats,
  locationOverview,
  recentAnalyses,
  riskDistributionData,
  roadDamageData,
} from '../data/dashboardData.js'
import './Dashboard.css'

const statIcons = [FileImage, ScanLine, TriangleAlert, ShieldAlert]

const statusVariants = {
  Completed: 'success',
  'Review Needed': 'moderate',
}

function Dashboard() {
  const [lastUpdated, setLastUpdated] = useState(() => new Date())

  const currentDate = useMemo(
    () =>
      new Intl.DateTimeFormat('en', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(new Date()),
    [],
  )

  const formattedUpdateTime = useMemo(
    () =>
      new Intl.DateTimeFormat('en', {
        hour: 'numeric',
        minute: '2-digit',
      }).format(lastUpdated),
    [lastUpdated],
  )

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <h2 className="page-title">Welcome to HillSafe</h2>
          <p className="page-description">
            Monitor sample road-condition records and review demonstration risk
            information from one workspace.
          </p>
          <p className="dashboard-date">
            <CalendarDays size={15} aria-hidden="true" /> {currentDate}
          </p>
        </div>
        <Button variant="outline" onClick={() => setLastUpdated(new Date())}>
          <RefreshCw size={17} aria-hidden="true" />
          Refresh
        </Button>
      </header>

      <div className="dashboard-demo-note">
        <Badge variant="pending">DEMO DATA</Badge>
        <span>All dashboard values and records are illustrative samples.</span>
        <span aria-live="polite">Updated {formattedUpdateTime}</span>
      </div>

      <LiveDashboardOverview />

      <section className="dashboard-stats-grid" aria-label="Demonstration monitoring summary">
        {dashboardStats.map((stat, index) => {
          const Icon = statIcons[index]

          return (
            <Card
              key={stat.label}
              variant="statistic"
              padding="default"
              className="dashboard-stat-card"
            >
              <div className="dashboard-stat-top">
                <span className="dashboard-stat-icon" aria-hidden="true">
                  <Icon size={21} />
                </span>
                <Badge variant="pending">Demo</Badge>
              </div>
              <p className="dashboard-stat-label">{stat.label}</p>
              <p className="dashboard-stat-value">{stat.value}</p>
              <p className="dashboard-stat-detail">{stat.detail}</p>
            </Card>
          )
        })}
      </section>

      <section className="dashboard-chart-grid" aria-label="Demonstration analysis charts">
        <Card padding="large" className="dashboard-chart-card">
          <SectionHeader
            eyebrow="Sample analysis"
            title="Road Damage Categories"
            description="Illustrative counts grouped by visible damage category."
          />
          <div className="dashboard-chart" aria-label="Bar chart of sample road damage categories">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={roadDamageData} margin={{ top: 8, right: 8, left: -16, bottom: 12 }}>
                <CartesianGrid stroke="#E2E8F0" strokeDasharray="4 4" vertical={false} />
                <XAxis
                  dataKey="category"
                  tick={{ fill: '#64748B', fontSize: 11 }}
                  tickLine={false}
                  interval={0}
                  angle={-18}
                  textAnchor="end"
                  height={68}
                />
                <YAxis tick={{ fill: '#64748B', fontSize: 12 }} tickLine={false} axisLine={false} />
                <Tooltip
                  cursor={{ fill: '#F1F5F9' }}
                  contentStyle={{
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px',
                    boxShadow: '0 4px 16px rgba(15, 23, 42, 0.08)',
                  }}
                />
                <Bar dataKey="value" fill="#059669" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="dashboard-chart-caption">Sample values only — not real-world measurements.</p>
        </Card>

        <Card padding="large" className="dashboard-chart-card">
          <SectionHeader
            eyebrow="Sample distribution"
            title="Risk Distribution"
            description="Illustrative share across four risk bands."
          />
          <div className="dashboard-chart" aria-label="Pie chart of sample risk distribution">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={riskDistributionData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius="48%"
                  outerRadius="74%"
                  paddingAngle={3}
                >
                  {riskDistributionData.map((item) => (
                    <Cell key={item.name} fill={item.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px',
                    boxShadow: '0 4px 16px rgba(15, 23, 42, 0.08)',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="dashboard-risk-legend">
            {riskDistributionData.map((item) => (
              <span className="dashboard-risk-legend-item" key={item.name}>
                <span
                  className="dashboard-risk-legend-dot"
                  style={{ backgroundColor: item.color }}
                  aria-hidden="true"
                />
                {item.name}: {item.value}%
              </span>
            ))}
          </div>
          <p className="dashboard-chart-caption">Sample values only — not AI predictions.</p>
        </Card>
      </section>

      <Card padding="large" className="dashboard-table-card">
        <SectionHeader
          eyebrow="Sample records"
          title="Recent Analysis"
          description="Illustrative recent entries from the future analysis workflow."
          action={<Badge variant="pending">DEMO DATA</Badge>}
        />
        <div className="dashboard-table-scroll">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th scope="col">Image Name</th>
                <th scope="col">Location</th>
                <th scope="col">Analysis Date</th>
                <th scope="col">Analysis Type</th>
                <th scope="col">Status</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {recentAnalyses.map((record) => (
                <tr key={record.imageName}>
                  <td className="dashboard-table-name">{record.imageName}</td>
                  <td>{record.location}</td>
                  <td>{record.date}</td>
                  <td>{record.type}</td>
                  <td>
                    <Badge variant={statusVariants[record.status]}>{record.status}</Badge>
                  </td>
                  <td>
                    <Link className="dashboard-table-action" to="/analysis">
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <section className="dashboard-bottom-grid">
        <Card padding="large">
          <SectionHeader
            eyebrow="Workspace"
            title="Quick Actions"
            description="Move directly to the next monitoring workflow."
          />
          <div className="dashboard-actions">
            <Link className="dashboard-action-link" to="/analysis">
              <span>
                <Upload size={18} aria-hidden="true" />
                Upload Image
              </span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link className="dashboard-action-link" to="/risk-map">
              <span>
                <Map size={18} aria-hidden="true" />
                View Risk Map
              </span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link className="dashboard-action-link" to="/reports">
              <span>
                <FileImage size={18} aria-hidden="true" />
                View Reports
              </span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </Card>

        <Card padding="large">
          <SectionHeader
            eyebrow="Demo location"
            title="Location Overview"
            description="A compact summary for a future monitored area."
          />
          <div className="dashboard-location-grid">
            <div className="dashboard-location-item">
              <span>Location</span>
              <strong>{locationOverview.name}</strong>
            </div>
            <div className="dashboard-location-item">
              <span>Region</span>
              <strong>{locationOverview.region}</strong>
            </div>
            <div className="dashboard-location-item">
              <span>Monitored segments</span>
              <strong>{locationOverview.monitoredSegments}</strong>
            </div>
            <div className="dashboard-location-item">
              <span>Latest review</span>
              <strong>{locationOverview.latestReview}</strong>
            </div>
          </div>
          <p className="dashboard-location-summary">
            <MapPinned size={16} aria-hidden="true" /> {locationOverview.summary}
          </p>
        </Card>
      </section>
    </div>
  )
}

export default Dashboard

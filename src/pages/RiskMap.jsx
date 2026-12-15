import { useEffect, useMemo, useState } from 'react'
import { MapPin, MousePointer2 } from 'lucide-react'
import L from 'leaflet'
import { MapContainer, Marker, TileLayer, Tooltip, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import Badge from '../components/ui/Badge.jsx'
import Card from '../components/ui/Card.jsx'
import Button from '../components/ui/Button.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Select from '../components/ui/Select.jsx'
import { demoLocations, riskCategories } from '../data/riskMapData.js'
import useReports from '../hooks/useReports.js'
import { isSupabaseConfigured } from '../lib/supabase.js'
import './RiskMap.css'

const categoryColors = {
  low: '#059669',
  moderate: '#D97706',
  high: '#EA580C',
  critical: '#DC2626',
  unknown: '#64748B',
}

const categoryLabels = {
  low: 'Low risk',
  moderate: 'Moderate risk',
  high: 'High risk',
  critical: 'Critical risk',
  unknown: 'Unknown or pending',
}

const markerIcons = Object.fromEntries(
  Object.entries(categoryColors).map(([category, color]) => [
    category,
    L.divIcon({
      className: 'risk-map-marker',
      html: `<span style="--marker-color:${color}"></span>`,
      iconSize: [24, 24],
      iconAnchor: [12, 12],
      tooltipAnchor: [0, -12],
    }),
  ]),
)

function MapViewport({ locations }) {
  const map = useMap()

  useEffect(() => {
    if (locations.length === 0) {
      return
    }

    const bounds = L.latLngBounds(
      locations.map((location) => [location.latitude, location.longitude]),
    )
    map.fitBounds(bounds, { padding: [52, 52], maxZoom: 12 })
  }, [locations, map])

  return null
}

function RiskMap() {
  const [dataSource, setDataSource] = useState(
    isSupabaseConfigured ? 'live' : 'demo',
  )
  const [riskFilter, setRiskFilter] = useState('all')
  const [selectedLocation, setSelectedLocation] = useState(null)
  const {
    error,
    isLoading,
    loadReports,
    reports: savedReports,
  } = useReports(dataSource)

  const locations = useMemo(
    () =>
      dataSource === 'demo'
        ? demoLocations
        : savedReports
            .filter(
              (report) =>
                Number.isFinite(report.latitude) &&
                Number.isFinite(report.longitude),
            )
            .map((report) => ({
              id: report.id,
              name: report.locationName || 'Unnamed location',
              location: report.locationName || 'Location name unavailable',
              latitude: report.latitude,
              longitude: report.longitude,
              riskCategory: report.riskLevel,
              status: report.analysisStatus,
              analysisSummary: report.analysisResult
                ? `Verified analysis available${report.analysisResult.modelVersion ? ` (${report.analysisResult.modelVersion})` : ''}.`
                : 'No verified analysis data is available for this report.',
            })),
    [dataSource, savedReports],
  )

  const filteredLocations = useMemo(
    () =>
      riskFilter === 'all'
        ? locations
        : locations.filter((location) => location.riskCategory === riskFilter),
    [locations, riskFilter],
  )

  useEffect(() => {
    setSelectedLocation(filteredLocations[0] || null)
  }, [filteredLocations])

  useEffect(() => {
    if (
      selectedLocation &&
      !filteredLocations.some((location) => location.id === selectedLocation.id)
    ) {
      setSelectedLocation(filteredLocations[0] || null)
    }
  }, [filteredLocations, selectedLocation])

  return (
    <div className="risk-map-page">
      <PageHeader
        title="Risk Assessment Map"
        description="Explore monitored hill-road locations and available analysis details."
      />

      <div className="risk-map-demo-note">
        <Badge variant={dataSource === 'demo' ? 'pending' : 'success'}>
          {dataSource === 'demo' ? 'DEMO DATA' : 'SAVED REPORTS'}
        </Badge>
        <span>
          {dataSource === 'demo'
            ? 'The locations and risk categories shown are illustrative and are not live GPS or verified risk classifications.'
            : 'Only saved reports with valid coordinates are displayed. Risk categories are shown only when available in saved analysis data.'}
        </span>
      </div>

      <div className="risk-map-source-tabs" role="group" aria-label="Map data source">
        <Button
          variant={dataSource === 'live' ? 'primary' : 'outline'}
          onClick={() => setDataSource('live')}
        >
          Saved reports
        </Button>
        <Button
          variant={dataSource === 'demo' ? 'primary' : 'outline'}
          onClick={() => setDataSource('demo')}
        >
          Demo data
        </Button>
        {dataSource === 'live' && (
          <Button variant="ghost" onClick={loadReports}>
            Refresh
          </Button>
        )}
      </div>

      {isLoading && (
        <Card padding="large" className="risk-map-state">
          Loading saved report locations...
        </Card>
      )}

      {error && (
        <Card padding="large" className="risk-map-state risk-map-error" role="alert">
          <strong>Saved locations unavailable</strong>
          <p>{error}</p>
          <Button variant="outline" onClick={loadReports}>
            Try again
          </Button>
        </Card>
      )}

      <Card padding="large" className="risk-map-controls">
        <Select
          id="risk-category-filter"
          label="Filter locations"
          value={riskFilter}
          onChange={(event) => setRiskFilter(event.target.value)}
        >
          {riskCategories.map((category) => (
            <option key={category.value} value={category.value}>
              {category.label}
            </option>
          ))}
        </Select>
        <div className="risk-map-count" aria-live="polite">
          <MapPin size={17} aria-hidden="true" />
          <span>
            <strong>{filteredLocations.length}</strong>{' '}
            {dataSource === 'demo' ? 'demonstration' : 'saved'} locations
          </span>
        </div>
      </Card>

      <div className="risk-map-layout">
        <Card padding="compact" className="risk-map-container-card">
          {!isLoading && !error && filteredLocations.length > 0 ? (
            <MapContainer
              center={[27.3389, 88.6065]}
              zoom={11}
              scrollWheelZoom
              zoomControl
              className="risk-map"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <MapViewport locations={filteredLocations} />
              {filteredLocations.map((location) => (
                <Marker
                  key={location.id}
                  position={[location.latitude, location.longitude]}
                  icon={markerIcons[location.riskCategory]}
                  eventHandlers={{
                    click: () => setSelectedLocation(location),
                  }}
                >
                  <Tooltip direction="top" offset={[0, -10]}>
                    {location.name}
                  </Tooltip>
                </Marker>
              ))}
            </MapContainer>
          ) : !isLoading && !error ? (
            <div className="risk-map-empty">
              <MapPin size={26} aria-hidden="true" />
              <strong>No locations in this category</strong>
              <span>Choose another risk category to display locations.</span>
            </div>
          ) : null}
        </Card>

        <aside className="risk-map-sidebar" aria-label="Map location details">
          <Card padding="large" className="risk-map-details">
            <div className="risk-map-details-heading">
              <MousePointer2 size={19} aria-hidden="true" />
              <div>
                <span>Selected location</span>
                <h2>{selectedLocation?.name || 'No location selected'}</h2>
              </div>
            </div>

            {selectedLocation ? (
              <>
                <Badge variant={selectedLocation.riskCategory}>
                  {categoryLabels[selectedLocation.riskCategory]}
                </Badge>
                <dl className="risk-map-detail-list">
                  <div>
                    <dt>Location</dt>
                    <dd>{selectedLocation.location}</dd>
                  </div>
                  <div>
                    <dt>Coordinates</dt>
                    <dd>
                      {selectedLocation.latitude.toFixed(4)},{' '}
                      {selectedLocation.longitude.toFixed(4)}
                    </dd>
                  </div>
                  <div>
                    <dt>Analysis status</dt>
                    <dd>{selectedLocation.status}</dd>
                  </div>
                </dl>
                <p className="risk-map-analysis-summary">
                  {selectedLocation.analysisSummary}
                </p>
              </>
            ) : (
              <p className="risk-map-analysis-summary">
                Select a marker or choose a category with available locations.
              </p>
            )}
          </Card>

          <Card padding="large" className="risk-map-legend">
            <h2>Map legend</h2>
            <div>
              {riskCategories.slice(1).map((category) => (
                <span key={category.value}>
                  <i
                    style={{ backgroundColor: categoryColors[category.value] }}
                    aria-hidden="true"
                  />
                  {category.label}
                </span>
              ))}
            </div>
          </Card>
        </aside>
      </div>
    </div>
  )
}

export default RiskMap

export const dashboardStats = [
  {
    label: 'Total Images Analyzed',
    value: '248',
    detail: 'Demo sample count',
  },
  {
    label: 'Road Damage Cases',
    value: '76',
    detail: 'Demo sample count',
  },
  {
    label: 'Landslide-Affected Areas',
    value: '31',
    detail: 'Demo sample count',
  },
  {
    label: 'High-Risk Locations',
    value: '12',
    detail: 'Demo sample count',
  },
]

export const roadDamageData = [
  { category: 'Cracks', value: 42 },
  { category: 'Potholes', value: 31 },
  { category: 'Surface Deformation', value: 24 },
  { category: 'Other Visible Damage', value: 18 },
]

export const riskDistributionData = [
  { name: 'Low Risk', value: 42, color: '#059669' },
  { name: 'Moderate Risk', value: 28, color: '#D97706' },
  { name: 'High Risk', value: 18, color: '#EA580C' },
  { name: 'Critical Risk', value: 12, color: '#DC2626' },
]

export const recentAnalyses = [
  {
    imageName: 'ridge-road-042.jpg',
    location: 'North Ridge Corridor',
    date: '12 Dec 2026',
    type: 'Road Image',
    status: 'Completed',
  },
  {
    imageName: 'satellite-sector-18.webp',
    location: 'Eastern Slope Sector',
    date: '11 Dec 2026',
    type: 'Satellite Image',
    status: 'Completed',
  },
  {
    imageName: 'bend-view-107.png',
    location: 'Highland Bend',
    date: '10 Dec 2026',
    type: 'Road Image',
    status: 'Review Needed',
  },
  {
    imageName: 'valley-road-026.jpg',
    location: 'Valley Approach',
    date: '09 Dec 2026',
    type: 'Road Image',
    status: 'Completed',
  },
]

export const locationOverview = {
  name: 'North Ridge Monitoring Area',
  region: 'Highland corridor',
  monitoredSegments: 18,
  latestReview: '12 Dec 2026',
  summary: 'Demonstration location summary for the future monitoring workspace.',
}

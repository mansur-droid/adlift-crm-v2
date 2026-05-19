import Layout from '../components/layout/Layout'
import Card from '../components/ui/Card'
import { useClientSubmissions } from '../hooks/useClientSubmissions'
import { useLeads } from '../hooks/useLeads'
import { useFreelancers } from '../hooks/useFreelancers'

export default function Dashboard() {
  const { submissions } = useClientSubmissions()
  const { leads } = useLeads()
  const { freelancers } = useFreelancers()

  const stats = [
    {
      label: 'Total Client Submissions',
      value: submissions.length,
      color: 'bg-blue-50',
    },
    {
      label: 'New Submissions (Today)',
      value: submissions.filter(s => {
        const today = new Date().toDateString()
        return new Date(s.created_at).toDateString() === today
      }).length,
      color: 'bg-green-50',
    },
    {
      label: 'Total Leads',
      value: leads.length,
      color: 'bg-purple-50',
    },
    {
      label: 'Qualified Leads',
      value: leads.filter(l => l.stage === 'qualified').length,
      color: 'bg-yellow-50',
    },
    {
      label: 'Active Advertising Specialists',
      value: freelancers.filter(f => f.status === 'active').length,
      color: 'bg-pink-50',
    },
  ]

  const recentSubmissions = submissions.slice(0, 5)
  const recentLeads = leads.slice(0, 5)

  return (
    <Layout title="Dashboard">
      <div className="dashboard-grid">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <Card key={index} className={`${stat.color}`}>
              <h3 className="text-sm font-medium text-gray-600">{stat.label}</h3>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
            </Card>
          ))}
        </div>

        <div className="recent-activity">
          <Card>
            <h3 className="text-lg font-semibold mb-4">Recent Client Submissions</h3>
            {recentSubmissions.length === 0 ? (
              <p className="text-gray-500">No submissions yet</p>
            ) : (
              <div className="space-y-3">
                {recentSubmissions.map((submission) => (
                  <div key={submission.id} className="flex justify-between items-center py-2 border-b">
                    <div>
                      <p className="font-medium">{submission.full_name}</p>
                      <p className="text-sm text-gray-500">{submission.email}</p>
                    </div>
                    <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                      {submission.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </Card>

          <Card>
            <h3 className="text-lg font-semibold mb-4">Recent Leads</h3>
            {recentLeads.length === 0 ? (
              <p className="text-gray-500">No leads yet</p>
            ) : (
              <div className="space-y-3">
                {recentLeads.map((lead) => (
                  <div key={lead.id} className="flex justify-between items-center py-2 border-b">
                    <div>
                      <p className="font-medium">{lead.full_name}</p>
                      <p className="text-sm text-gray-500">{lead.email || 'No email'}</p>
                    </div>
                    <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                      {lead.stage}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </Layout>
  )
}

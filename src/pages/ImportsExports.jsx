import Layout from '../components/layout/Layout'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'

export default function ImportsExports() {
  return (
    <Layout title="Imports / Exports">
      <div className="imports-exports-page">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <h3 className="text-lg font-semibold mb-4">Google Form / Sheet Import</h3>
            <p className="text-gray-600 mb-4">
              Import Google Form responses directly into the Client Submissions table.
              This will only affect the client_submissions table.
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 mb-4">
              <li>Go to Client Submissions page</li>
              <li>Click "Import Google Form CSV"</li>
              <li>Select your CSV file</li>
              <li>Data maps to dedicated columns</li>
            </ul>
            <Button onClick={() => window.location.href = '/client-submissions'}>
              Go to Client Submissions
            </Button>
          </Card>

          <Card>
            <h3 className="text-lg font-semibold mb-4">Cold Calling CSV Import</h3>
            <p className="text-gray-600 mb-4">
              Import cold calling leads into the Leads table.
              This will only affect the leads table.
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 mb-4">
              <li>Go to Cold Calling page</li>
              <li>Click "Import CSV"</li>
              <li>Select your CSV file</li>
              <li>Data imports as cold_call source</li>
            </ul>
            <Button onClick={() => window.location.href = '/cold-calling'}>
              Go to Cold Calling
            </Button>
          </Card>

          <Card>
            <h3 className="text-lg font-semibold mb-4">Export Client Submissions</h3>
            <p className="text-gray-600 mb-4">
              Export all client submissions to CSV format.
            </p>
            <p className="text-sm text-gray-500 mb-4">
              Feature coming soon
            </p>
            <Button disabled>Export CSV</Button>
          </Card>

          <Card>
            <h3 className="text-lg font-semibold mb-4">Export Leads</h3>
            <p className="text-gray-600 mb-4">
              Export all leads to CSV format.
            </p>
            <p className="text-sm text-gray-500 mb-4">
              Feature coming soon
            </p>
            <Button disabled>Export CSV</Button>
          </Card>
        </div>

        <Card className="mt-6">
          <h3 className="text-lg font-semibold mb-4">Important Notes</h3>
          <div className="space-y-2 text-sm text-gray-600">
            <p><strong>Client Submissions</strong> are for Google Form responses only. They use the client_submissions table.</p>
            <p><strong>Leads</strong> are for cold calling, CSV imports, and manual entries. They use the leads table.</p>
            <p>These two systems are completely separate and do not mix data.</p>
          </div>
        </Card>
      </div>
    </Layout>
  )
}

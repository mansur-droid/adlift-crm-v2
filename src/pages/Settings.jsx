import Layout from '../components/layout/Layout'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'

export default function Settings() {
  return (
    <Layout title="Settings">
      <div className="settings-page">
        <div className="space-y-6">
          <Card>
            <h3 className="text-lg font-semibold mb-4">Supabase Configuration</h3>
            <p className="text-gray-600 mb-4">
              Configure your Supabase connection in the .env.local file.
            </p>
            <div className="bg-gray-50 p-4 rounded-lg text-sm">
              <p className="font-mono mb-2">VITE_SUPABASE_URL=your_supabase_url</p>
              <p className="font-mono">VITE_SUPABASE_ANON_KEY=your_supabase_anon_key</p>
            </div>
          </Card>

          <Card>
            <h3 className="text-lg font-semibold mb-4">Database Schema</h3>
            <p className="text-gray-600 mb-4">
              Run the SQL schema file in your Supabase SQL editor to set up the database tables.
            </p>
            <p className="text-sm text-gray-500 mb-4">
              Schema file: supabase/schema.sql
            </p>
            <Button onClick={() => window.open('/supabase/schema.sql', '_blank')}>
              View Schema
            </Button>
          </Card>

          <Card>
            <h3 className="text-lg font-semibold mb-4">Application Info</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p><strong>Version:</strong> AdLift CRM v2.0</p>
              <p><strong>Tech Stack:</strong> React + Vite + Supabase</p>
              <p><strong>Architecture:</strong> Clean separation of client_submissions and leads tables</p>
            </div>
          </Card>

          <Card>
            <h3 className="text-lg font-semibold mb-4">Data Separation</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p><strong>client_submissions table:</strong> Google Form responses only</p>
              <p><strong>leads table:</strong> Cold calling, CSV imports, manual leads</p>
              <p><strong>freelancers table:</strong> Advertising specialists only</p>
              <p>These tables are completely separate and do not mix data.</p>
            </div>
          </Card>
        </div>
      </div>
    </Layout>
  )
}

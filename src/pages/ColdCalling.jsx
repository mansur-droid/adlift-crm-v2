import { useState } from 'react'
import Layout from '../components/layout/Layout'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Table from '../components/ui/Table'
import Modal from '../components/ui/Modal'
import { useLeads } from '../hooks/useLeads'
import { supabase } from '../lib/supabase'

export default function ColdCalling() {
  const { leads, loading, error, createLead, checkDuplicate } = useLeads()
  const [isImportModalOpen, setIsImportModalOpen] = useState(false)
  const [csvFile, setCsvFile] = useState(null)
  const [stats, setStats] = useState({
    dials: 0,
    pickups: 0,
    conversations: 0,
    pitches: 0,
    resonations: 0,
    appointments: 0,
  })

  const coldCallLeads = leads.filter(lead => lead.source === 'cold_call' || lead.batch_name?.toLowerCase().includes('cold'))

  const columns = [
    { key: 'full_name', label: 'Full Name' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'city', label: 'City' },
    { key: 'state', label: 'State' },
    { key: 'batch_name', label: 'Batch Name' },
    { key: 'stage', label: 'Stage' },
  ]

  const handleImportCSV = async (e) => {
    e.preventDefault()
    if (!csvFile) return

    const reader = new FileReader()
    reader.onload = async (event) => {
      const text = event.target.result
      const lines = text.split('\n').filter(line => line.trim())
      
      if (lines.length < 2) return

      // Parse header row
      const headerLine = lines[0]
      const headers = headerLine.split(',').map(h => h.trim().replace(/^"|"$/g, ''))

      // Create header to index mapping
      const headerMap = {}
      headers.forEach((header, index) => {
        headerMap[header] = index
      })

      let importedCount = 0
      let duplicateCount = 0

      // Process data rows
      for (let i = 1; i < lines.length; i++) {
        const line = lines[i]
        const values = line.split(',').map(v => v.trim().replace(/^"|"$/g, ''))

        const lead = {
          full_name: values[headerMap['Full Name']] || '',
          email: values[headerMap['Email']] || '',
          phone: values[headerMap['Phone']] || '',
          city: values[headerMap['City']] || '',
          state: values[headerMap['State']] || '',
          source: 'cold_call',
          batch_name: csvFile.name.replace('.csv', ''),
          stage: 'new',
          status: 'active',
        }

        // Check for duplicate by email
        if (lead.email) {
          const existingId = await checkDuplicate(lead.email)
          if (existingId) {
            duplicateCount++
            continue
          }
        }

        if (lead.full_name) {
          await createLead(lead)
          importedCount++
        }
      }

      console.log(`Imported ${importedCount} leads, skipped ${duplicateCount} duplicates`)
      setIsImportModalOpen(false)
      setCsvFile(null)
    }
    reader.readAsText(csvFile)
  }

  const handleStatChange = (key, value) => {
    setStats(prev => ({ ...prev, [key]: parseInt(value) || 0 }))
  }

  const handleSaveStats = async () => {
    try {
      const { error } = await supabase
        .from('cold_call_stats')
        .insert([{
          date: new Date().toISOString().split('T')[0],
          dials: stats.dials,
          pickups: stats.pickups,
          conversations: stats.conversations,
          pitches: stats.pitches,
          resonations: stats.resonations,
          appointments_set: stats.appointments,
        }])

      if (error) throw error
      alert('Stats saved successfully')
    } catch (err) {
      console.error('Error saving stats:', err)
      alert('Failed to save stats')
    }
  }

  if (loading) return <Layout title="Cold Calling"><p>Loading...</p></Layout>
  if (error) return <Layout title="Cold Calling"><p className="text-red-500">{error}</p></Layout>

  return (
    <Layout title="Cold Calling">
      <div className="cold-calling-page">
        <div className="page-header mb-6">
          <Button onClick={() => setIsImportModalOpen(true)}>Import CSV</Button>
        </div>

        <div className="stats-grid mb-6">
          <Card className="stat-card">
            <div className="stat-label">Dials</div>
            <Input
              type="number"
              value={stats.dials}
              onChange={(e) => handleStatChange('dials', e.target.value)}
              className="stat-input"
            />
          </Card>
          <Card className="stat-card">
            <div className="stat-label">Pickups</div>
            <Input
              type="number"
              value={stats.pickups}
              onChange={(e) => handleStatChange('pickups', e.target.value)}
              className="stat-input"
            />
          </Card>
          <Card className="stat-card">
            <div className="stat-label">Conversations</div>
            <Input
              type="number"
              value={stats.conversations}
              onChange={(e) => handleStatChange('conversations', e.target.value)}
              className="stat-input"
            />
          </Card>
          <Card className="stat-card">
            <div className="stat-label">Pitches</div>
            <Input
              type="number"
              value={stats.pitches}
              onChange={(e) => handleStatChange('pitches', e.target.value)}
              className="stat-input"
            />
          </Card>
          <Card className="stat-card">
            <div className="stat-label">Resonations</div>
            <Input
              type="number"
              value={stats.resonations}
              onChange={(e) => handleStatChange('resonations', e.target.value)}
              className="stat-input"
            />
          </Card>
          <Card className="stat-card">
            <div className="stat-label">Appointments</div>
            <Input
              type="number"
              value={stats.appointments}
              onChange={(e) => handleStatChange('appointments', e.target.value)}
              className="stat-input"
            />
          </Card>
        </div>

        <div className="mb-6">
          <Button onClick={handleSaveStats}>Save Daily Stats</Button>
        </div>

        <Card>
          <h3 className="text-lg font-semibold mb-4">Cold Calling Leads</h3>
          <Table
            columns={columns}
            data={coldCallLeads}
          />
        </Card>

        <Modal isOpen={isImportModalOpen} onClose={() => setIsImportModalOpen(false)} title="Import Cold Calling CSV">
          <form onSubmit={handleImportCSV}>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">CSV File</label>
              <Input
                type="file"
                accept=".csv"
                onChange={(e) => setCsvFile(e.target.files[0])}
              />
            </div>
            <p className="text-sm text-gray-600 mb-4">
              Expected columns: Full Name, Email, Phone, City, State
            </p>
            <Button type="submit" disabled={!csvFile}>Import</Button>
          </form>
        </Modal>
      </div>
    </Layout>
  )
}

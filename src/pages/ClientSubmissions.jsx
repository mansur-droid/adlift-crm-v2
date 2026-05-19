import { useState } from 'react'
import Layout from '../components/layout/Layout'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Select from '../components/ui/Select'
import Table from '../components/ui/Table'
import Modal from '../components/ui/Modal'
import { useClientSubmissions } from '../hooks/useClientSubmissions'
import { useFreelancers } from '../hooks/useFreelancers'
import { useGoogleFormSync } from '../hooks/useGoogleFormSync'

export default function ClientSubmissions() {
  const { submissions, loading, error, createSubmission, updateSubmission, deleteSubmission, checkDuplicate } = useClientSubmissions()
  const { freelancers } = useFreelancers()
  const {
    syncUrl,
    setSyncUrl,
    autoSyncEnabled,
    setAutoSyncEnabled,
    lastSynced,
    syncStatus,
    syncMessage,
    syncStats,
    syncNow,
  } = useGoogleFormSync()
  const [isImportModalOpen, setIsImportModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [selectedSubmission, setSelectedSubmission] = useState(null)
  const [csvFile, setCsvFile] = useState(null)

  const statusOptions = [
    { value: 'new', label: 'New' },
    { value: 'contacted', label: 'Contacted' },
    { value: 'qualified', label: 'Qualified' },
    { value: 'appointment_set', label: 'Appointment Set' },
    { value: 'closed', label: 'Closed' },
    { value: 'dead', label: 'Dead' },
  ]

  const columns = [
    { key: 'full_name', label: 'Full Name' },
    { key: 'email', label: 'Email Address' },
    { key: 'phone', label: 'Phone' },
    { key: 'preferred_client_type', label: 'Client Type' },
    { 
      key: 'assigned_ad_specialist', 
      label: 'Assigned To',
      render: (value, row) => {
        const specialist = freelancers.find(f => f.id === value)
        return specialist ? specialist.name : 'Unassigned'
      }
    },
    { key: 'status', label: 'Status' },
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

      // Expected Google Form headers
      const expectedHeaders = [
        'Timestamp',
        'Full Name',
        'Email Address',
        'Phone Number',
        'Are you currently working with buyer clients?',
        'How are you currently generating buyer leads?',
        'Are you open to receiving pre-qualified buyer appointments?',
        'Preferred Client Type'
      ]

      let importedCount = 0
      let duplicateCount = 0

      // Process data rows
      for (let i = 1; i < lines.length; i++) {
        const line = lines[i]
        const values = line.split(',').map(v => v.trim().replace(/^"|"$/g, ''))

        const submission = {
          full_name: values[headerMap['Full Name']] || '',
          email: values[headerMap['Email Address']] || '',
          phone: values[headerMap['Phone Number']] || '',
          working_with_buyer_clients: values[headerMap['Are you currently working with buyer clients?']] || '',
          buyer_lead_generation: values[headerMap['How are you currently generating buyer leads?']] || '',
          open_to_prequalified_appointments: values[headerMap['Are you open to receiving pre-qualified buyer appointments?']] || '',
          preferred_client_type: values[headerMap['Preferred Client Type']] || '',
          status: 'new',
        }

        // Check for duplicate by email
        if (submission.email) {
          const existingId = await checkDuplicate(submission.email)
          if (existingId) {
            duplicateCount++
            continue
          }
        }

        if (submission.full_name && submission.email) {
          await createSubmission(submission)
          importedCount++
        }
      }

      console.log(`Imported ${importedCount} submissions, skipped ${duplicateCount} duplicates`)
      setIsImportModalOpen(false)
      setCsvFile(null)
    }
    reader.readAsText(csvFile)
  }

  const handleEditClick = (submission) => {
    setSelectedSubmission(submission)
    setIsEditModalOpen(true)
  }

  const handleUpdateSubmission = async (e) => {
    e.preventDefault()
    await updateSubmission(selectedSubmission.id, {
      internal_notes: selectedSubmission.internal_notes,
      assigned_ad_specialist: selectedSubmission.assigned_ad_specialist,
      status: selectedSubmission.status,
    })
    setIsEditModalOpen(false)
    setSelectedSubmission(null)
  }

  const handleDeleteSubmission = async (id) => {
    if (window.confirm('Are you sure you want to delete this submission?')) {
      await deleteSubmission(id)
    }
  }

  if (loading) return <Layout title="Client Submissions"><p>Loading...</p></Layout>
  if (error) return <Layout title="Client Submissions"><p className="text-red-500">{error}</p></Layout>

  return (
    <Layout title="Client Submissions">
      <div className="client-submissions-page">
        <div className="page-header mb-6">
          <Button onClick={() => setIsImportModalOpen(true)}>Import Google Form CSV</Button>
        </div>

        <Card className="mb-6">
          <h3 className="text-lg font-semibold mb-4">Google Form Auto-Sync</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Google Sheets CSV URL</label>
              <Input
                type="text"
                placeholder="https://docs.google.com/spreadsheets/d/.../pub?output=csv"
                value={syncUrl}
                onChange={(e) => setSyncUrl(e.target.value)}
              />
              <p className="text-xs text-gray-500 mt-1">
                Publish your Google Sheet as CSV and paste the URL here
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={autoSyncEnabled}
                  onChange={(e) => setAutoSyncEnabled(e.target.checked)}
                  className="w-4 h-4"
                />
                <span className="text-sm">Enable auto-sync (every 5 minutes)</span>
              </label>
              <Button onClick={syncNow} disabled={syncStatus === 'syncing' || !syncUrl}>
                {syncStatus === 'syncing' ? 'Syncing...' : 'Sync Now'}
              </Button>
            </div>

            {lastSynced && (
              <p className="text-sm text-gray-600">
                Last synced: {lastSynced.toLocaleString()}
              </p>
            )}

            {syncMessage && (
              <div className={`p-3 rounded-lg ${syncStatus === 'error' ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
                <p className="text-sm">{syncMessage}</p>
                {syncStats.imported > 0 || syncStats.duplicates > 0 || syncStats.errors > 0 && (
                  <p className="text-xs mt-1">
                    Imported: {syncStats.imported} | Duplicates: {syncStats.duplicates} | Errors: {syncStats.errors}
                  </p>
                )}
              </div>
            )}
          </div>
        </Card>

        <Card>
          <Table
            columns={columns}
            data={submissions}
            onRowClick={handleEditClick}
          />
        </Card>

        <Modal isOpen={isImportModalOpen} onClose={() => setIsImportModalOpen(false)} title="Import Google Form CSV">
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
              Expected columns: Full Name, Email Address, Phone Number, Are you currently working with buyer clients?, 
              How are you currently generating buyer leads?, Are you open to receiving pre-qualified buyer appointments?, 
              Preferred Client Type
            </p>
            <Button type="submit" disabled={!csvFile}>Import</Button>
          </form>
        </Modal>

        <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Edit Submission">
          {selectedSubmission && (
            <form onSubmit={handleUpdateSubmission}>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Internal Notes</label>
                <textarea
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  rows={4}
                  value={selectedSubmission.internal_notes || ''}
                  onChange={(e) => setSelectedSubmission({ ...selectedSubmission, internal_notes: e.target.value })}
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Assigned Advertising Specialist</label>
                <Select
                  options={[
                    { value: '', label: 'Unassigned' },
                    ...freelancers.map(f => ({ value: f.id, label: f.name }))
                  ]}
                  value={selectedSubmission.assigned_ad_specialist || ''}
                  onChange={(e) => setSelectedSubmission({ ...selectedSubmission, assigned_ad_specialist: e.target.value })}
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Status</label>
                <Select
                  options={statusOptions}
                  value={selectedSubmission.status}
                  onChange={(e) => setSelectedSubmission({ ...selectedSubmission, status: e.target.value })}
                />
              </div>
              <div className="flex gap-2">
                <Button type="submit">Save Changes</Button>
                <Button variant="danger" onClick={() => handleDeleteSubmission(selectedSubmission.id)}>Delete</Button>
              </div>
            </form>
          )}
        </Modal>
      </div>
    </Layout>
  )
}

import { useState } from 'react'
import Layout from '../components/layout/Layout'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Select from '../components/ui/Select'
import Table from '../components/ui/Table'
import Modal from '../components/ui/Modal'
import { useLeads } from '../hooks/useLeads'

export default function LeadManagement() {
  const { leads, loading, error, createLead, updateLead, deleteLead } = useLeads()
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [selectedLead, setSelectedLead] = useState(null)
  const [newLead, setNewLead] = useState({
    full_name: '',
    email: '',
    phone: '',
    city: '',
    state: '',
    source: '',
    batch_name: '',
    stage: 'new',
    status: 'active',
    notes: '',
  })

  const stageOptions = [
    { value: 'new', label: 'New' },
    { value: 'contacted', label: 'Contacted' },
    { value: 'qualified', label: 'Qualified' },
    { value: 'appointment_set', label: 'Appointment Set' },
    { value: 'closed', label: 'Closed' },
    { value: 'dead', label: 'Dead' },
  ]

  const statusOptions = [
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
  ]

  const columns = [
    { key: 'full_name', label: 'Full Name' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'city', label: 'City' },
    { key: 'state', label: 'State' },
    { key: 'source', label: 'Source' },
    { key: 'batch_name', label: 'Batch Name' },
    { key: 'stage', label: 'Stage' },
    { key: 'status', label: 'Status' },
  ]

  const handleAddLead = async (e) => {
    e.preventDefault()
    await createLead(newLead)
    setIsAddModalOpen(false)
    setNewLead({
      full_name: '',
      email: '',
      phone: '',
      city: '',
      state: '',
      source: '',
      batch_name: '',
      stage: 'new',
      status: 'active',
      notes: '',
    })
  }

  const handleEditClick = (lead) => {
    setSelectedLead(lead)
    setIsEditModalOpen(true)
  }

  const handleUpdateLead = async (e) => {
    e.preventDefault()
    await updateLead(selectedLead.id, {
      stage: selectedLead.stage,
      status: selectedLead.status,
      notes: selectedLead.notes,
    })
    setIsEditModalOpen(false)
    setSelectedLead(null)
  }

  const handleDeleteLead = async (id) => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      await deleteLead(id)
    }
  }

  if (loading) return <Layout title="Lead Management"><p>Loading...</p></Layout>
  if (error) return <Layout title="Lead Management"><p className="text-red-500">{error}</p></Layout>

  return (
    <Layout title="Lead Management">
      <div className="lead-management-page">
        <div className="page-header mb-6">
          <Button onClick={() => setIsAddModalOpen(true)}>Add Lead</Button>
        </div>

        <Card>
          <Table
            columns={columns}
            data={leads}
            onRowClick={handleEditClick}
          />
        </Card>

        <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add Lead">
          <form onSubmit={handleAddLead}>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Full Name</label>
                <Input
                  value={newLead.full_name}
                  onChange={(e) => setNewLead({ ...newLead, full_name: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <Input
                  type="email"
                  value={newLead.email}
                  onChange={(e) => setNewLead({ ...newLead, email: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Phone</label>
                <Input
                  value={newLead.phone}
                  onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">City</label>
                <Input
                  value={newLead.city}
                  onChange={(e) => setNewLead({ ...newLead, city: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">State</label>
                <Input
                  value={newLead.state}
                  onChange={(e) => setNewLead({ ...newLead, state: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Source</label>
                <Input
                  value={newLead.source}
                  onChange={(e) => setNewLead({ ...newLead, source: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Batch Name</label>
                <Input
                  value={newLead.batch_name}
                  onChange={(e) => setNewLead({ ...newLead, batch_name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Stage</label>
                <Select
                  options={stageOptions}
                  value={newLead.stage}
                  onChange={(e) => setNewLead({ ...newLead, stage: e.target.value })}
                />
              </div>
            </div>
            <div className="mt-4">
              <label className="block text-sm font-medium mb-2">Notes</label>
              <textarea
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                rows={3}
                value={newLead.notes}
                onChange={(e) => setNewLead({ ...newLead, notes: e.target.value })}
              />
            </div>
            <Button type="submit" className="mt-4">Add Lead</Button>
          </form>
        </Modal>

        <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Edit Lead">
          {selectedLead && (
            <form onSubmit={handleUpdateLead}>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Stage</label>
                <Select
                  options={stageOptions}
                  value={selectedLead.stage}
                  onChange={(e) => setSelectedLead({ ...selectedLead, stage: e.target.value })}
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Status</label>
                <Select
                  options={statusOptions}
                  value={selectedLead.status}
                  onChange={(e) => setSelectedLead({ ...selectedLead, status: e.target.value })}
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Notes</label>
                <textarea
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  rows={4}
                  value={selectedLead.notes || ''}
                  onChange={(e) => setSelectedLead({ ...selectedLead, notes: e.target.value })}
                />
              </div>
              <div className="flex gap-2">
                <Button type="submit">Save Changes</Button>
                <Button variant="danger" onClick={() => handleDeleteLead(selectedLead.id)}>Delete</Button>
              </div>
            </form>
          )}
        </Modal>
      </div>
    </Layout>
  )
}

import { useState } from 'react'
import Layout from '../components/layout/Layout'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Select from '../components/ui/Select'
import Table from '../components/ui/Table'
import Modal from '../components/ui/Modal'
import { useFreelancers } from '../hooks/useFreelancers'

export default function AdvertisingSpecialists() {
  const { freelancers, loading, error, createFreelancer, updateFreelancer, deleteFreelancer } = useFreelancers()
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [selectedSpecialist, setSelectedSpecialist] = useState(null)
  const [newSpecialist, setNewSpecialist] = useState({
    name: '',
    email: '',
    role: 'advertising_specialist',
    status: 'active',
  })

  const roleOptions = [
    { value: 'advertising_specialist', label: 'Advertising Specialist' },
  ]

  const statusOptions = [
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
  ]

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'role', label: 'Role' },
    { key: 'status', label: 'Status' },
    { key: 'assigned_submissions_count', label: 'Assigned Submissions' },
  ]

  const handleAddSpecialist = async (e) => {
    e.preventDefault()
    await createFreelancer(newSpecialist)
    setIsAddModalOpen(false)
    setNewSpecialist({
      name: '',
      email: '',
      role: 'advertising_specialist',
      status: 'active',
    })
  }

  const handleEditClick = (specialist) => {
    setSelectedSpecialist(specialist)
    setIsEditModalOpen(true)
  }

  const handleUpdateSpecialist = async (e) => {
    e.preventDefault()
    await updateFreelancer(selectedSpecialist.id, {
      name: selectedSpecialist.name,
      email: selectedSpecialist.email,
      status: selectedSpecialist.status,
    })
    setIsEditModalOpen(false)
    setSelectedSpecialist(null)
  }

  const handleDeleteSpecialist = async (id) => {
    if (window.confirm('Are you sure you want to delete this specialist?')) {
      await deleteFreelancer(id)
    }
  }

  if (loading) return <Layout title="Advertising Specialists"><p>Loading...</p></Layout>
  if (error) return <Layout title="Advertising Specialists"><p className="text-red-500">{error}</p></Layout>

  return (
    <Layout title="Advertising Specialists">
      <div className="advertising-specialists-page">
        <div className="page-header mb-6">
          <Button onClick={() => setIsAddModalOpen(true)}>Add Specialist</Button>
        </div>

        <Card>
          <Table
            columns={columns}
            data={freelancers}
            onRowClick={handleEditClick}
          />
        </Card>

        <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add Advertising Specialist">
          <form onSubmit={handleAddSpecialist}>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Name</label>
              <Input
                value={newSpecialist.name}
                onChange={(e) => setNewSpecialist({ ...newSpecialist, name: e.target.value })}
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Email</label>
              <Input
                type="email"
                value={newSpecialist.email}
                onChange={(e) => setNewSpecialist({ ...newSpecialist, email: e.target.value })}
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Role</label>
              <Select
                options={roleOptions}
                value={newSpecialist.role}
                onChange={(e) => setNewSpecialist({ ...newSpecialist, role: e.target.value })}
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Status</label>
              <Select
                options={statusOptions}
                value={newSpecialist.status}
                onChange={(e) => setNewSpecialist({ ...newSpecialist, status: e.target.value })}
              />
            </div>
            <Button type="submit">Add Specialist</Button>
          </form>
        </Modal>

        <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Edit Specialist">
          {selectedSpecialist && (
            <form onSubmit={handleUpdateSpecialist}>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Name</label>
                <Input
                  value={selectedSpecialist.name}
                  onChange={(e) => setSelectedSpecialist({ ...selectedSpecialist, name: e.target.value })}
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Email</label>
                <Input
                  type="email"
                  value={selectedSpecialist.email}
                  onChange={(e) => setSelectedSpecialist({ ...selectedSpecialist, email: e.target.value })}
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Status</label>
                <Select
                  options={statusOptions}
                  value={selectedSpecialist.status}
                  onChange={(e) => setSelectedSpecialist({ ...selectedSpecialist, status: e.target.value })}
                />
              </div>
              <div className="flex gap-2">
                <Button type="submit">Save Changes</Button>
                <Button variant="danger" onClick={() => handleDeleteSpecialist(selectedSpecialist.id)}>Delete</Button>
              </div>
            </form>
          )}
        </Modal>
      </div>
    </Layout>
  )
}

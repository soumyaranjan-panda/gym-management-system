import { useState, useEffect } from 'react'
import { getAllMembers, deleteMember, searchMembers } from '../services/api'
import MemberForm from '../components/MemberForm'

function Members() {
  const [members, setMembers] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingMember, setEditingMember] = useState(null)

  useEffect(() => {
    fetchMembers()
  }, [])

  const fetchMembers = async () => {
    try {
      const response = await getAllMembers()
      setMembers(response.data)
    } catch (error) {
      console.error('Error fetching members:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async (e) => {
    const query = e.target.value
    setSearchQuery(query)
    try {
      if (query.trim()) {
        const response = await searchMembers(query)
        setMembers(response.data)
      } else {
        fetchMembers()
      }
    } catch (error) {
      console.error('Error searching:', error)
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this member?')) {
      try {
        await deleteMember(id)
        fetchMembers()
      } catch (error) {
        console.error('Error deleting member:', error)
      }
    }
  }

  const handleAdd = () => {
    setEditingMember(null)
    setShowModal(true)
  }

  const handleEdit = (member) => {
    setEditingMember(member)
    setShowModal(true)
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setEditingMember(null)
  }

  const handleSave = () => {
    fetchMembers()
    handleCloseModal()
  }

  const getStatusBadge = (member) => {
    const status = member.membershipStatus || getMemberStatus(member)
    const statusClass = {
      'ACTIVE': 'status-active',
      'EXPIRED': 'status-expired',
      'EXPIRING_SOON': 'status-expiring'
    }[status] || 'status-active'

    return <span className={`status-badge ${statusClass}`}>{status}</span>
  }

  const getMemberStatus = (member) => {
    const today = new Date()
    const endDate = new Date(member.endDate)
    if (today > endDate) return 'EXPIRED'
    const fiveDaysFromNow = new Date()
    fiveDaysFromNow.setDate(fiveDaysFromNow.getDate() + 5)
    if (fiveDaysFromNow >= endDate) return 'EXPIRING_SOON'
    return 'ACTIVE'
  }

  if (loading) return <div>Loading...</div>

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Members</h1>
        <button className="btn btn-primary" onClick={handleAdd}>+ Add Member</button>
      </div>

      <div className="table-container">
        <div className="table-header">
          <input
            type="text"
            placeholder="Search by name or phone..."
            className="search-input"
            value={searchQuery}
            onChange={handleSearch}
          />
        </div>

        {members.length === 0 ? (
          <div className="no-data">No members found</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Phone</th>
                <th>Plan</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {members.map((member) => (
                <tr key={member.id}>
                  <td>{member.fullName}</td>
                  <td>{member.phoneNumber}</td>
                  <td>{member.membershipPlan}</td>
                  <td>{member.startDate}</td>
                  <td>{member.endDate}</td>
                  <td>₹{member.amountPaid}</td>
                  <td>{getStatusBadge(member)}</td>
                  <td className="actions">
                    <button className="btn btn-sm btn-secondary" onClick={() => handleEdit(member)}>Edit</button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(member.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <MemberForm member={editingMember} onSave={handleSave} onCancel={handleCloseModal} />
          </div>
        </div>
      )}
    </div>
  )
}

export default Members
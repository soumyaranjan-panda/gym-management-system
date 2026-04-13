import { useState, useEffect } from 'react'
import { getAllMembers } from '../services/api'
import { getAllTransfers, transferMembership, getMemberById } from '../services/api'

function Transfers() {
  const [transfers, setTransfers] = useState([])
  const [members, setMembers] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({
    fromMemberId: '',
    toMemberId: '',
    notes: ''
  })
  const [calculating, setCalculating] = useState(false)
  const [transferDetails, setTransferDetails] = useState(null)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [transfersRes, membersRes] = await Promise.all([
        getAllTransfers(),
        getAllMembers()
      ])
      setTransfers(transfersRes.data)
      setMembers(membersRes.data)
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
    setTransferDetails(null)
  }

  const calculateTransfer = async () => {
    if (!formData.fromMemberId || !formData.toMemberId) return
    
    if (formData.fromMemberId === formData.toMemberId) {
      alert('Cannot transfer to the same member')
      return
    }

    setCalculating(true)
    try {
      const fromMember = await getMemberById(formData.fromMemberId)
      const toMember = await getMemberById(formData.toMemberId)
      
      const fromM = fromMember.data
      const today = new Date()
      const endDate = new Date(fromM.endDate)
      
      const remainingDays = Math.ceil((endDate - today) / (1000 * 60 * 60 * 24))
      const isFreeTransfer = fromM.membershipStatus === 'EXPIRED' ? false : remainingDays > 0
      
      setTransferDetails({
        fromMember: fromM.fullName,
        toMember: toMember.data.fullName,
        originalEndDate: fromM.endDate,
        remainingDays: remainingDays,
        newEndDate: fromM.endDate,
        transferFee: 500,
        isFreeTransfer: false
      })
    } catch (error) {
      console.error('Error calculating transfer:', error)
    } finally {
      setCalculating(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.fromMemberId || !formData.toMemberId) {
      alert('Please select both members')
      return
    }
    if (formData.fromMemberId === formData.toMemberId) {
      alert('Cannot transfer to the same member')
      return
    }

    try {
      await transferMembership({
        fromMemberId: parseInt(formData.fromMemberId),
        toMemberId: parseInt(formData.toMemberId),
        notes: formData.notes
      })
      alert('Transfer completed successfully!')
      handleCloseModal()
      fetchData()
    } catch (error) {
      console.error('Error transferring:', error)
      alert('Failed to transfer membership')
    }
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setFormData({
      fromMemberId: '',
      toMemberId: '',
      notes: ''
    })
    setTransferDetails(null)
  }

  const getMemberName = (memberId) => {
    const member = members.find(m => m.id === memberId)
    return member ? member.fullName : 'Unknown'
  }

  if (loading) return <div>Loading...</div>

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Membership Transfers</h1>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ New Transfer</button>
      </div>

      {transfers.length === 0 ? (
        <div className="no-data">No transfers found</div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>From Member</th>
                <th>To Member</th>
                <th>Transfer Date</th>
                <th>Remaining Days</th>
                <th>Transfer Fee</th>
                <th>Free Transfer</th>
                <th>New End Date</th>
              </tr>
            </thead>
            <tbody>
              {transfers.map((transfer) => (
                <tr key={transfer.id}>
                  <td>{transfer.id}</td>
                  <td>{getMemberName(transfer.fromMemberId)}</td>
                  <td>{getMemberName(transfer.toMemberId)}</td>
                  <td>{transfer.transferDate}</td>
                  <td>{transfer.remainingDays} days</td>
                  <td>₹{transfer.transferFee}</td>
                  <td>
                    <span className={`status-badge ${transfer.isFreeTransfer ? 'status-active' : 'status-expired'}`}>
                      {transfer.isFreeTransfer ? 'Yes' : 'No'}
                    </span>
                  </td>
                  <td>{transfer.newEndDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Transfer Membership</h2>
              <button className="close-btn" onClick={handleCloseModal}>&times;</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>From Member (Current Owner) *</label>
                <select name="fromMemberId" value={formData.fromMemberId} onChange={handleChange} required>
                  <option value="">Select member</option>
                  {members.map(member => (
                    <option key={member.id} value={member.id}>
                      {member.fullName} - {member.membershipPlan} ({member.membershipStatus})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>To Member (New Owner) *</label>
                <select name="toMemberId" value={formData.toMemberId} onChange={handleChange} required>
                  <option value="">Select member</option>
                  {members.map(member => (
                    <option key={member.id} value={member.id}>
                      {member.fullName} - {member.membershipPlan || 'No Plan'}
                    </option>
                  ))}
                </select>
              </div>

              <button type="button" className="btn btn-secondary" onClick={calculateTransfer} style={{ marginBottom: '20px' }}>
                {calculating ? 'Calculating...' : 'Calculate Transfer Details'}
              </button>

              {transferDetails && (
                <div className="transfer-preview">
                  <h4>Transfer Preview</h4>
                  <div className="transfer-details">
                    <p><strong>From:</strong> {transferDetails.fromMember}</p>
                    <p><strong>To:</strong> {transferDetails.toMember}</p>
                    <p><strong>Remaining Days:</strong> {transferDetails.remainingDays} days</p>
                    <p><strong>New End Date:</strong> {transferDetails.newEndDate}</p>
                    <p><strong>Transfer Fee:</strong> ₹{transferDetails.transferFee}</p>
                    {transferDetails.isFreeTransfer && (
                      <p className="free-transfer">Free Transfer Applied!</p>
                    )}
                  </div>
                </div>
              )}

              <div className="form-group">
                <label>Notes</label>
                <textarea name="notes" value={formData.notes} onChange={handleChange} rows="2" placeholder="Optional notes..." />
              </div>

              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>Cancel</button>
                <button type="submit" className="btn btn-primary">Transfer Membership</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Transfers
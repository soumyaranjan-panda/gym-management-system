import { useState, useEffect } from 'react'
import { addMember, updateMember, getActivePlans } from '../services/api'

function MemberForm({ member, onSave, onCancel }) {
  const [plans, setPlans] = useState([])
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    age: '',
    gender: '',
    address: '',
    membershipPlan: '',
    planId: '',
    startDate: new Date().toISOString().split('T')[0],
    amountPaid: '',
    paymentStatus: 'PENDING',
    paymentMethod: 'CASH'
  })
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetchPlans()
  }, [])

  useEffect(() => {
    if (member) {
      setFormData({
        ...member,
        startDate: member.startDate || new Date().toISOString().split('T')[0]
      })
    }
  }, [member])

  const fetchPlans = async () => {
    try {
      const response = await getActivePlans()
      setPlans(response.data)
      if (response.data.length > 0 && !member) {
        setFormData(prev => ({
          ...prev,
          membershipPlan: response.data[0].name,
          planId: response.data[0].id,
          amountPaid: response.data[0].price
        }))
      }
    } catch (error) {
      console.error('Error fetching plans:', error)
    }
  }

  const validateForm = () => {
    const newErrors = {}
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required'
    if (!formData.phoneNumber.trim()) newErrors.phoneNumber = 'Phone number is required'
    else if (!/^[0-9]{10,15}$/.test(formData.phoneNumber)) newErrors.phoneNumber = 'Invalid phone number'
    if (!formData.startDate) newErrors.startDate = 'Start date is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
    if (errors[name]) setErrors({ ...errors, [name]: '' })
    
    if (name === 'planId' && value) {
      const selectedPlan = plans.find(p => p.id === parseInt(value))
      if (selectedPlan) {
        setFormData(prev => ({
          ...prev,
          planId: value,
          membershipPlan: selectedPlan.name,
          amountPaid: selectedPlan.price
        }))
      }
    }
  }

  const calculateEndDate = () => {
    if (!formData.startDate || !formData.planId) return ''
    const selectedPlan = plans.find(p => p.id === parseInt(formData.planId))
    if (!selectedPlan) return ''
    
    const start = new Date(formData.startDate)
    const end = new Date(start)
    end.setMonth(end.getMonth() + selectedPlan.durationMonths)
    return end.toISOString().split('T')[0]
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateForm()) return

    setSaving(true)
    try {
      const payload = {
        ...formData,
        planId: formData.planId ? parseInt(formData.planId) : null,
        age: formData.age ? parseInt(formData.age) : null,
        amountPaid: formData.amountPaid ? parseFloat(formData.amountPaid) : null
      }

      if (member) {
        await updateMember(member.id, payload)
      } else {
        await addMember(payload)
      }
      onSave()
    } catch (error) {
      console.error('Error saving member:', error)
      alert('Failed to save member')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="modal-header">
        <h2>{member ? 'Edit Member' : 'Add New Member'}</h2>
        <button type="button" className="close-btn" onClick={onCancel}>&times;</button>
      </div>

      <div className="form-group">
        <label>Full Name *</label>
        <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} />
        {errors.fullName && <span className="error">{errors.fullName}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Phone Number *</label>
          <input type="text" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} />
          {errors.phoneNumber && <span className="error">{errors.phoneNumber}</span>}
        </div>
        <div className="form-group">
          <label>Email</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Age</label>
          <input type="number" name="age" value={formData.age} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Gender</label>
          <select name="gender" value={formData.gender} onChange={handleChange}>
            <option value="">Select</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <label>Address</label>
        <textarea name="address" value={formData.address} onChange={handleChange} rows="2" />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Membership Plan *</label>
          <select name="planId" value={formData.planId} onChange={handleChange} required>
            <option value="">Select a plan</option>
            {plans.map(plan => (
              <option key={plan.id} value={plan.id}>
                {plan.name} - ₹{plan.price} ({plan.durationMonths} month{plan.durationMonths > 1 ? 's' : ''})
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Start Date *</label>
          <input type="date" name="startDate" value={formData.startDate} onChange={handleChange} />
          {errors.startDate && <span className="error">{errors.startDate}</span>}
        </div>
      </div>

      <div className="form-group">
        <label>End Date (Auto-calculated)</label>
        <input type="text" value={calculateEndDate()} disabled />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Amount Paid</label>
          <input type="number" name="amountPaid" value={formData.amountPaid} onChange={handleChange} step="0.01" />
        </div>
        <div className="form-group">
          <label>Payment Status</label>
          <select name="paymentStatus" value={formData.paymentStatus} onChange={handleChange}>
            <option value="PENDING">PENDING</option>
            <option value="PAID">PAID</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <label>Payment Method</label>
        <select name="paymentMethod" value={formData.paymentMethod} onChange={handleChange}>
          <option value="CASH">CASH</option>
          <option value="UPI">UPI</option>
          <option value="CARD">CARD</option>
        </select>
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancel</button>
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? 'Saving...' : 'Save'}
        </button>
      </div>
    </form>
  )
}

export default MemberForm
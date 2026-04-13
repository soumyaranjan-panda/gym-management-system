import { useState, useEffect } from 'react'
import { getAllPlans, createPlan, updatePlan, deletePlan } from '../services/api'

function Plans() {
  const [plans, setPlans] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingPlan, setEditingPlan] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    durationMonths: 1,
    price: '',
    description: '',
    features: '',
    isFreeTransfer: false,
    transferFee: 500
  })

  useEffect(() => {
    fetchPlans()
  }, [])

  const fetchPlans = async () => {
    try {
      const response = await getAllPlans()
      setPlans(response.data)
    } catch (error) {
      console.error('Error fetching plans:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData({ 
      ...formData, 
      [name]: type === 'checkbox' ? checked : value 
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const payload = {
        name: formData.name,
        durationMonths: parseInt(formData.durationMonths),
        price: parseFloat(formData.price),
        description: formData.description,
        features: formData.features,
        isFreeTransfer: formData.isFreeTransfer,
        transferFee: parseFloat(formData.transferFee) || 500
      }
      
      if (editingPlan) {
        await updatePlan(editingPlan.id, payload)
      } else {
        await createPlan(payload)
      }
      fetchPlans()
      handleCloseModal()
    } catch (error) {
      console.error('Error saving plan:', error)
      alert('Failed to save plan')
    }
  }

  const handleEdit = (plan) => {
    setEditingPlan(plan)
    setFormData({
      name: plan.name,
      durationMonths: plan.durationMonths,
      price: plan.price,
      description: plan.description || '',
      features: plan.features || '',
      isFreeTransfer: plan.isFreeTransfer || false,
      transferFee: plan.transferFee || 500
    })
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this plan?')) {
      try {
        await deletePlan(id)
        fetchPlans()
      } catch (error) {
        console.error('Error deleting plan:', error)
      }
    }
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setEditingPlan(null)
    setFormData({
      name: '',
      durationMonths: 1,
      price: '',
      description: '',
      features: '',
      isFreeTransfer: false,
      transferFee: 500
    })
  }

  if (loading) return <div>Loading...</div>

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Membership Plans</h1>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ Add Plan</button>
      </div>

      <div className="plans-grid">
        {plans.length === 0 ? (
          <div className="no-data">No plans found. Create your first plan!</div>
        ) : (
          plans.map((plan) => (
            <div key={plan.id} className="plan-card">
              <div className="plan-header">
                <h3>{plan.name}</h3>
                <span className="plan-price">₹{plan.price}</span>
              </div>
              <div className="plan-duration">{plan.durationMonths} Month{plan.durationMonths > 1 ? 's' : ''}</div>
              <p className="plan-description">{plan.description}</p>
              {plan.features && (
                <div className="plan-features">
                  <strong>Features:</strong>
                  <ul>
                    {plan.features.split(',').map((feature, idx) => (
                      <li key={idx}>{feature.trim()}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="plan-transfer-info">
                {plan.isFreeTransfer ? (
                  <span className="free-transfer-badge">Free Transfer</span>
                ) : (
                  <span>Transfer Fee: ₹{plan.transferFee || 500}</span>
                )}
              </div>
              <div className="plan-actions">
                <button className="btn btn-sm btn-secondary" onClick={() => handleEdit(plan)}>Edit</button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(plan.id)}>Delete</button>
              </div>
            </div>
          ))
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingPlan ? 'Edit Plan' : 'Add New Plan'}</h2>
              <button className="close-btn" onClick={handleCloseModal}>&times;</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Plan Name *</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} required />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Duration (Months) *</label>
                  <input type="number" name="durationMonths" value={formData.durationMonths} onChange={handleChange} min="1" required />
                </div>
                <div className="form-group">
                  <label>Price (₹) *</label>
                  <input type="number" name="price" value={formData.price} onChange={handleChange} step="0.01" required />
                </div>
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea name="description" value={formData.description} onChange={handleChange} rows="2" />
              </div>
              <div className="form-group">
                <label>Features (comma separated)</label>
                <input type="text" name="features" value={formData.features} onChange={handleChange} placeholder="Gym Access,Pool,Personal Trainer" />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>
                    <input 
                      type="checkbox" 
                      name="isFreeTransfer" 
                      checked={formData.isFreeTransfer} 
                      onChange={handleChange}
                      style={{ marginRight: '8px' }}
                    />
                    Free Transfer
                  </label>
                  <small style={{ color: '#64748b' }}>Allow free membership transfer</small>
                </div>
                {!formData.isFreeTransfer && (
                  <div className="form-group">
                    <label>Transfer Fee (₹)</label>
                    <input type="number" name="transferFee" value={formData.transferFee} onChange={handleChange} step="0.01" />
                  </div>
                )}
              </div>
              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editingPlan ? 'Update' : 'Create'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Plans
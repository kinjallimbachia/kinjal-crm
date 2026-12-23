
import { useState, useEffect } from 'react'

function CustomerForm({
  onAddCustomer,
  editingCustomer,
  onUpdateCustomer,
  onCancelEdit
}) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  useEffect(() => {
    if (editingCustomer) {
      setName(editingCustomer.name)
      setEmail(editingCustomer.email)
    } else {
      setName('')
      setEmail('')
    }
  }, [editingCustomer])

  function handleSubmit(event) {
    event.preventDefault()

    if (!name.trim() || !email.trim()) {
      return
    }

    if (editingCustomer) {
      onUpdateCustomer(name, email)
    } else {
      onAddCustomer(name, email)
    }

    setName('')
    setEmail('')
  }

  return (
    <div className="customer-form">
      <h2>
        {editingCustomer ? 'Edit Customer' : 'Add New Customer'}
      </h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter customer name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Enter email address"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <button type="submit">
          {editingCustomer ? 'Update Customer' : 'Add Customer'}
        </button>

        {editingCustomer && (
          <button type="button" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </form>
    </div>
  )
}

export default CustomerForm

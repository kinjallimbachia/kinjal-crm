
import { useState } from 'react'

function CustomerList({ customers, onDeleteCustomer, onEditCustomer }) {

  const [searchTerm, setSearchTerm] = useState('')

  const filteredCustomers = customers.filter((customer) =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="customer-list">

      <h2>Recent Customers</h2>

      <input
        type="text"
        placeholder="Search by name or email..."
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
      />

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredCustomers.length > 0 ? (
            filteredCustomers.map((customer) => (
              <tr key={customer.id}>
                <td>{customer.name}</td>
                <td>{customer.email}</td>
                <td>{customer.status}</td>
                <td>
                  <button onClick={() => onEditCustomer(customer)}>
                    Edit
                  </button>

                  <button onClick={() => onDeleteCustomer(customer.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">No customers found.</td>
            </tr>
          )}
        </tbody>
      </table>

    </div>
  )
}

export default CustomerList

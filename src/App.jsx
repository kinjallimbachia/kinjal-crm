
import { useState , useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import DashboardCards from './components/DashboardCards'
import CustomerList from './components/CustomerList'
import CustomerForm from './components/CustomerForm'

function App() {

  const [editingCustomer, setEditingCustomer] = useState(null)
  const [customers, setCustomers] = useState(() => {
  const savedCustomers = localStorage.getItem('customers')
  

  if (savedCustomers) {
    return JSON.parse(savedCustomers)
  }

return[
  {
      id: 1,
      name: 'Rahul Patel',
      email: 'rahul@example.com',
      status: 'Active'
    },
    {
      id: 2,
      name: 'Priya Shah',
      email: 'priya@example.com',
      status: 'Active'
    },
    {
      id: 3,
      name: 'Amit Desai',
      email: 'amit@example.com',
      status: 'Inactive'
     }
  ]
  
})

 // ADD useEffect HERE
  useEffect(() => {
    localStorage.setItem('customers', JSON.stringify(customers))
  }, [customers])

    // Existing addCustomer function comes below
  function addCustomer(name, email) {
    const newCustomer = {
      id: Date.now(),
      name: name,
      email: email,
      status: 'Active'
    }

    setCustomers((previousCustomers) => [
      ...previousCustomers,
      newCustomer
    ])
  }
  function deleteCustomer(id) {
  setCustomers((previousCustomers) =>
    previousCustomers.filter((customer) => customer.id !== id)
  )
}


function editCustomer(customer) {
  setEditingCustomer(customer)
}

function updateCustomer(updatedName, updatedEmail) {
  setCustomers((previousCustomers) =>
    previousCustomers.map((customer) =>
      customer.id === editingCustomer.id
        ? {
            ...customer,
            name: updatedName,
            email: updatedEmail
          }
        : customer
    )
  )

  setEditingCustomer(null)
}

  return (
    <>
      <Header />

      <div className="dashboard-layout">
        <Sidebar />

        <main className="main-content">
          <h2>Welcome to Kinjal CRM</h2>
          <p>Your customer management dashboard.</p>

         <DashboardCards customers={customers} />

         <CustomerForm
            onAddCustomer={addCustomer}
            editingCustomer={editingCustomer}
            onUpdateCustomer={updateCustomer}
            onCancelEdit={() => setEditingCustomer(null)}
          />

          <CustomerList
            customers={customers}
            onDeleteCustomer={deleteCustomer}
            onEditCustomer={editCustomer}
          />

        </main>
      </div>
    </>
  )

}
export default App

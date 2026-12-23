
function DashboardCards({ customers }) {

  const totalCustomers = customers.length

  const activeCustomers = customers.filter(
    (customer) => customer.status === 'Active'
  ).length

  const inactiveCustomers = customers.filter(
    (customer) => customer.status === 'Inactive'
  ).length

  return (
    <div className="dashboard-cards">

      <div className="card">
        <h3>Total Customers</h3>
        <h2>{totalCustomers}</h2>
      </div>

      <div className="card">
        <h3>Active Customers</h3>
        <h2>{activeCustomers}</h2>
      </div>

      <div className="card">
        <h3>Inactive Customers</h3>
        <h2>{inactiveCustomers}</h2>
      </div>

    </div>
  )
}

export default DashboardCards

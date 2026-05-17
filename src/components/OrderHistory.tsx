const orders = [
  {
    id: "VS-1001",
    date: "2026-05-01",
    status: "Delivered",
    total: 187.95,
  },
  {
    id: "VS-1002",
    date: "2026-05-09",
    status: "Processing",
    total: 72.94,
  },
];

export default function OrderHistory() {
  return (
    <section className="rounded-box border border-base-200 bg-base-100 p-6 shadow-sm">
      <h2 className="text-2xl font-bold mb-6">Order History</h2>
      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Date</th>
              <th>Status</th>
              <th className="text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td className="font-semibold">{order.id}</td>
                <td>{order.date}</td>
                <td>
                  <span className="badge badge-primary">{order.status}</span>
                </td>
                <td className="text-right">${order.total.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

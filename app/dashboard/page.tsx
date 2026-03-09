export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gray-100 pb-20">

      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-white border-b">
        <div className="flex items-center gap-2">
          <span>📊</span>
          <h2 className="text-lg font-bold">Overview</h2>
        </div>

        <div className="flex gap-3">
          <button>🔔</button>
          <div className="w-8 h-8 rounded-full bg-blue-200"></div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 p-4">

        <div className="bg-white p-4 rounded-xl shadow">
          <p className="text-xs text-gray-500">Total Sales</p>
          <p className="text-xl font-bold">$12,450</p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <p className="text-xs text-gray-500">Customers</p>
          <p className="text-xl font-bold">1,280</p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <p className="text-xs text-gray-500">In Stock</p>
          <p className="text-xl font-bold">452</p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <p className="text-xs text-gray-500">Today's Orders</p>
          <p className="text-xl font-bold">18</p>
        </div>

      </div>

      {/* Quick Management */}
      <div className="p-4">

        <h3 className="font-bold mb-3">Quick Management</h3>

        <div className="flex flex-col gap-3">

          <div className="bg-white p-4 rounded-xl shadow">
            Customer Management
          </div>

          <div className="bg-white p-4 rounded-xl shadow">
            Product Inventory
          </div>

        </div>

      </div>

    </div>
  );
}
export default function OrderTracking() {
  return (
    <div className="relative flex h-screen w-full flex-col max-w-md mx-auto bg-gray-100 overflow-hidden">

      {/* Header */}
      <div className="flex items-center bg-white px-4 py-6 border-b">
        <button className="flex size-10 items-center justify-center rounded-full hover:bg-gray-100">
          ←
        </button>

        <div className="flex-1 ml-2">
          <h1 className="text-lg font-bold">
            Order #ORD-001245
          </h1>
          <p className="text-xs text-gray-500">
            Placed on Oct 20, 2023
          </p>
        </div>
      </div>

      {/* Status */}
      <div className="p-4">
        <div className="bg-white rounded-xl p-4 shadow">

          <div className="flex justify-between mb-3">
            <span className="px-3 py-1 bg-blue-100 text-blue-600 text-xs font-bold rounded-full">
              In Transit
            </span>

            <p className="text-gray-400 text-xs">
              75% Complete
            </p>
          </div>

          <div className="w-full bg-gray-200 h-2 rounded-full mb-3">
            <div className="bg-blue-500 h-2 rounded-full w-[75%]"></div>
          </div>

          <p className="text-sm text-gray-600">
            Your package is currently with our courier.
          </p>

        </div>
      </div>

      {/* Timeline */}
      <div className="px-6 py-4">

        <h3 className="text-base font-bold mb-6">
          Tracking Timeline
        </h3>

        <div className="space-y-6">

          <div>
            <p className="font-bold">Order Placed</p>
            <p className="text-xs text-gray-500">
              Oct 20, 09:00 AM
            </p>
          </div>

          <div>
            <p className="font-bold">Packaging</p>
            <p className="text-xs text-gray-500">
              Oct 20, 02:30 PM
            </p>
          </div>

          <div>
            <p className="font-bold text-blue-600">
              In Transit
            </p>
            <p className="text-xs text-gray-500">
              Oct 21, 08:15 AM
            </p>
          </div>

          <div>
            <p className="text-gray-400 font-bold">
              Delivered
            </p>
            <p className="text-xs text-gray-400">
              Expected Oct 23
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
export default function Checkout() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col max-w-md mx-auto">

      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <button>←</button>
        <h2 className="text-lg font-bold">Checkout</h2>
        <div></div>
      </div>

      <div className="flex flex-col gap-6 p-4">

        {/* Shipping */}
        <div>
          <h3 className="font-bold mb-2">Shipping Information</h3>

          <input
            className="w-full border p-3 rounded-lg mb-2"
            placeholder="Full Name"
          />

          <input
            className="w-full border p-3 rounded-lg mb-2"
            placeholder="Address"
          />

          <input
            className="w-full border p-3 rounded-lg"
            placeholder="Phone"
          />
        </div>

        {/* Payment */}
        <div>
          <h3 className="font-bold mb-2">Payment Method</h3>

          <label className="flex gap-2">
            <input type="radio" name="payment" />
            Credit Card
          </label>

          <label className="flex gap-2">
            <input type="radio" name="payment" />
            QR Payment
          </label>

          <label className="flex gap-2">
            <input type="radio" name="payment" />
            Cash on Delivery
          </label>
        </div>

        {/* Summary */}
        <div className="bg-white p-4 rounded-xl shadow">
          <p>Subtotal: $299</p>
          <p>Shipping: Free</p>
          <p>Tax: $24.50</p>

          <p className="font-bold text-lg mt-2">
            Total: $323.50
          </p>
        </div>

      </div>

      {/* Button */}
      <div className="p-4">
        <button className="w-full bg-blue-500 text-white p-4 rounded-xl">
          Confirm Order
        </button>
      </div>

    </div>
  );
}
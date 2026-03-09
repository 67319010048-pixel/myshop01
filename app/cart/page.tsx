export default function Cart() {
  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto bg-gray-100">

      {/* Header */}
      <div className="flex items-center p-4 border-b bg-white">
        <button className="mr-2">←</button>
        <h1 className="text-lg font-bold">Shopping Cart</h1>
      </div>

      {/* Cart Items */}
      <div className="flex-1 p-4 space-y-4">

        <div className="bg-white p-3 rounded-xl shadow">
          <p className="font-semibold">Premium Cotton Tee</p>
          <p>$29.00</p>
        </div>

        <div className="bg-white p-3 rounded-xl shadow">
          <p className="font-semibold">Minimalist Watch</p>
          <p>$120.00</p>
        </div>

        <div className="bg-white p-3 rounded-xl shadow">
          <p className="font-semibold">Leather Wallet</p>
          <p>$45.00</p>
        </div>

        {/* Summary */}
        <div className="bg-white p-4 rounded-xl shadow mt-6">
          <p>Subtotal: $194.00</p>
          <p>VAT: $13.58</p>

          <p className="font-bold text-lg mt-2">
            Total: $207.58
          </p>
        </div>

      </div>

      {/* Checkout Button */}
      <div className="p-4">
        <button className="w-full bg-blue-500 text-white p-4 rounded-xl">
          Proceed to Checkout
        </button>
      </div>

    </div>
  );
}
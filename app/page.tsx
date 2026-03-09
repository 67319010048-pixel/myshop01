"use client";

export default function HomePage() {
  return (
    <div className="bg-background-light text-slate-900 font-display">

      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white border-b">
        <div className="flex items-center justify-between px-4 py-3">
          <button className="p-2">
            <span className="material-symbols-outlined">menu</span>
          </button>

          <h1 className="text-xl font-bold text-primary">MyShop</h1>

          <div className="flex gap-2">
            <button className="p-2">
              <span className="material-symbols-outlined">search</span>
            </button>

            <button className="relative p-2">
              <span className="material-symbols-outlined">shopping_cart</span>
              <span className="absolute top-0 right-0 text-xs bg-blue-600 text-white rounded-full px-1">
                2
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="pb-24">

        {/* Hero */}
        <div className="p-4">
          <div
            className="rounded-xl text-white p-6 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1511707171634-5f897ff02aa9')",
            }}
          >
            <span className="bg-blue-600 px-2 py-1 text-xs rounded">
              New Launch
            </span>

            <h2 className="text-2xl font-bold mt-2">
              iPhone 15 Pro
            </h2>

            <button className="mt-4 bg-blue-600 px-4 py-2 rounded">
              Shop Now
            </button>
          </div>
        </div>

        {/* Categories */}
        <div className="px-4 py-4">
          <h3 className="text-lg font-bold mb-3">Categories</h3>

          <div className="flex gap-4 overflow-x-auto">

            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined">devices</span>
              </div>
              <span className="text-xs">Electronics</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined">apparel</span>
              </div>
              <span className="text-xs">Fashion</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined">watch</span>
              </div>
              <span className="text-xs">Accessories</span>
            </div>

          </div>
        </div>

        {/* Products */}
        <div className="px-4 py-4">
          <h3 className="text-lg font-bold mb-4">Trending Products</h3>

          <div className="grid grid-cols-2 gap-4">

            {/* Product 1 */}
            <div className="bg-white rounded-xl shadow">
              <img
                src="https://images.unsplash.com/photo-1695048133142-1a20484d2569"
                className="rounded-t-xl"
              />

              <div className="p-3">
                <p className="text-xs text-gray-500">Apple</p>
                <h4 className="font-bold">iPhone 15 Pro</h4>
                <p className="text-blue-600 font-bold">35,900 THB</p>

                <button className="mt-2 w-full bg-blue-600 text-white py-2 rounded">
                  Add
                </button>
              </div>
            </div>

            {/* Product 2 */}
            <div className="bg-white rounded-xl shadow">
              <img
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff"
                className="rounded-t-xl"
              />

              <div className="p-3">
                <p className="text-xs text-gray-500">Nike</p>
                <h4 className="font-bold">Air Max Pulse</h4>
                <p className="text-blue-600 font-bold">5,200 THB</p>

                <button className="mt-2 w-full bg-blue-600 text-white py-2 rounded">
                  Add
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Footer */}
        <footer className="bg-gray-100 mt-8 p-6">
          <div className="grid grid-cols-2 gap-4">

            <div>
              <h5 className="font-bold">Company</h5>
              <p className="text-sm">Home</p>
              <p className="text-sm">About</p>
            </div>

            <div>
              <h5 className="font-bold">Support</h5>
              <p className="text-sm">Contact</p>
              <p className="text-sm">Shipping</p>
            </div>

          </div>

          <p className="text-xs text-center mt-4">
            © 2024 MyShop
          </p>
        </footer>

      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t">
        <div className="flex justify-around py-2">

          <button className="flex flex-col items-center text-blue-600">
            <span className="material-symbols-outlined">home</span>
            <span className="text-xs">Home</span>
          </button>

          <button className="flex flex-col items-center">
            <span className="material-symbols-outlined">grid_view</span>
            <span className="text-xs">Categories</span>
          </button>

          <button className="flex flex-col items-center">
            <span className="material-symbols-outlined">receipt_long</span>
            <span className="text-xs">Orders</span>
          </button>

          <button className="flex flex-col items-center">
            <span className="material-symbols-outlined">person</span>
            <span className="text-xs">Profile</span>
          </button>

        </div>
      </nav>

    </div>
  );
}
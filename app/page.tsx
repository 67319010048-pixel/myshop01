export default function Home() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display">

      {/* Sticky Navbar */}
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-primary/10">
        <div className="flex items-center justify-between px-4 py-3">
          
          <button className="flex items-center justify-center p-2 rounded-lg hover:bg-primary/10">
            <span className="material-symbols-outlined">menu</span>
          </button>

          <a className="text-xl font-extrabold tracking-tight text-primary">
            MyShop
          </a>

          <div className="flex items-center gap-1">
            <button className="flex items-center justify-center p-2 rounded-lg hover:bg-primary/10">
              <span className="material-symbols-outlined">search</span>
            </button>

            <button className="flex items-center justify-center p-2 rounded-lg hover:bg-primary/10 relative">
              <span className="material-symbols-outlined">shopping_cart</span>

              <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                2
              </span>
            </button>
          </div>

        </div>
      </header>

      <main className="pb-24">

        {/* Hero */}
        <div className="px-4 py-4">
          <div className="relative overflow-hidden rounded-xl bg-slate-900 aspect-[16/9] flex items-end">
            <div className="p-6 w-full">
              <span className="inline-block px-2 py-1 mb-2 text-xs font-bold tracking-wider uppercase bg-primary text-white rounded">
                New Launch
              </span>

              <h2 className="text-2xl font-bold text-white mb-4">
                iPhone 15 Pro
              </h2>

              <button className="rounded-lg bg-primary px-6 py-3 text-sm font-bold text-white">
                Shop Now
              </button>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="px-4 py-4">
          <h3 className="text-lg font-bold mb-4">
            Trending Products
          </h3>

          <div className="grid grid-cols-2 gap-4">

            <div className="bg-white dark:bg-slate-800 rounded-xl p-3">
              <p className="text-xs text-slate-500 uppercase font-bold">
                Apple
              </p>

              <h4 className="font-bold text-sm">
                iPhone 15 Pro
              </h4>

              <p className="text-primary font-extrabold">
                35,900 THB
              </p>

              <button className="mt-2 w-full py-2 rounded-lg bg-primary text-white text-xs font-bold">
                Add
              </button>
            </div>

          </div>
        </div>

      </main>

    </div>
  );
}
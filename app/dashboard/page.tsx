"use client";

import Link from "next/link";

export default function AdminPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen font-display">

      <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden pb-24 max-w-md mx-auto">

        {/* Header */}
        <div className="flex items-center bg-white dark:bg-background-dark/50 p-4 sticky top-0 z-10 border-b border-slate-200 dark:border-slate-800 justify-between">

          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-3xl">
              dashboard
            </span>
            <h2 className="text-lg font-bold">
              Overview
            </h2>
          </div>

          <div className="flex items-center gap-3">

            <button className="relative flex items-center justify-center p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
              <span className="material-symbols-outlined text-slate-600 dark:text-slate-400">
                notifications
              </span>
              <span className="absolute top-2 right-2 flex h-2 w-2 rounded-full bg-red-500"></span>
            </button>

            <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center overflow-hidden">
              <div
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBaiIWx9J-O7Hjldr6dlefUHEunBB6Ans5xDtHUDgbP79pWrHrNAU4AbdSwH4Cltr_JK0Gmhe_Jv_nMgpNVWJ2fry_IpKoCHgA1HHoUd2jbx4anA1eMmYJTJF0Ha28WOrEXV0maWKEqrD_ry9Jka-EfArM5dOcvCp6HDAPAeIU_jpnuIQ_VfrBgUVLzdS88Hc7s6WpsVGNyakYoMJ3sbWPWc9AcPCs3XQkI8dSU3S8t-Ii5T845BuC0g5dJbDTwdiHN7hI1AwTSDdg')",
                }}
              />
            </div>

          </div>
        </div>

        {/* Profile */}
        <div className="flex p-4">

          <div className="flex w-full flex-col gap-4 bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">

            <div className="flex gap-4">

              <div
                className="aspect-square bg-cover rounded-full h-16 w-16 border-2 border-primary/20"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBiqTTASekkn5ORKS_iIkpoX9v7ipV6sNR02Yd5arA5qFSLqlOqTX3KHG3JSQBtrdnLWyQcTp_pa0RblSd7hfDCmSP_koryCbJlqv18Hr6G8cjZ8yYb4IVIQLGMPLj5lk7Gx63BGa_Q9GwoF5l0R3dC1mdqLIXsAy2n30TAfQg8zNBy3WWDRw3baVBACTpugi0rUfL2-RLHMmFBpDnpWR1jaSy4b2CFUybrmzlxd0strHnF2Bi0Lt3fjQyFzNrznyxV1dHdaWp73ew')",
                }}
              />

              <div className="flex flex-col justify-center">

                <p className="text-xl font-bold">
                  Alex Johnson
                </p>

                <div className="flex items-center gap-2 mt-1">

                  <span className="bg-primary/10 text-primary text-[10px] font-bold px-1.5 py-0.5 rounded uppercase">
                    Super Admin
                  </span>

                  <span className="text-xs text-slate-400">
                    • Active now
                  </span>

                </div>

              </div>

            </div>

            <div className="flex justify-between pt-3 border-t border-slate-200">

              <div className="flex flex-col">
                <span className="text-[10px] uppercase text-slate-400 font-bold">
                  Last Login
                </span>
                <span className="text-sm font-medium">
                  Today, 2:45 PM
                </span>
              </div>

              <button className="flex items-center gap-1 text-primary text-sm font-semibold">

                Edit Profile

                <span className="material-symbols-outlined text-sm">
                  chevron_right
                </span>

              </button>

            </div>

          </div>

        </div>

        {/* Stats */}
        <div className="px-4 py-2">

          <h3 className="text-base font-bold mb-3">
            Performance Summary
          </h3>

          <div className="grid grid-cols-2 gap-3">

            <StatCard icon="payments" label="Total Sales" value="$12,450" growth="+12%" />
            <StatCard icon="groups" label="Total Customers" value="1,280" growth="+5%" />
            <StatCard icon="inventory_2" label="In Stock" value="452" growth="-2%" />
            <StatCard icon="shopping_cart" label="Today's Orders" value="18" growth="+8%" />

          </div>

        </div>

        {/* Chart */}
        <div className="px-4 py-4">

          <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">

            <h3 className="font-bold mb-6">
              Sales Performance
            </h3>

            <div className="flex items-end justify-around h-32 gap-4">

              <Bar height="h-16" label="Jan" />
              <Bar height="h-24" label="Feb" />
              <Bar height="h-32" label="Mar" active />

            </div>

          </div>

        </div>

        {/* Quick Management */}
        <div className="px-4 py-2">

          <h3 className="text-base font-bold mb-3">
            Quick Management
          </h3>

          <div className="flex flex-col gap-2">

            <Link
              href="/admin/customers"
              className="flex items-center justify-between bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm"
            >
              <p className="font-bold text-sm">
                Customer Management
              </p>
              <span className="material-symbols-outlined">
                chevron_right
              </span>
            </Link>

            <Link
              href="/admin/products"
              className="flex items-center justify-between bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm"
            >
              <p className="font-bold text-sm">
                Product Inventory
              </p>
              <span className="material-symbols-outlined">
                chevron_right
              </span>
            </Link>

          </div>

        </div>

        {/* Bottom Nav */}
        <div className="fixed bottom-0 left-0 right-0 bg-white/80 dark:bg-background-dark/80 border-t border-slate-200 dark:border-slate-800 px-4 pb-6 pt-2">

          <div className="flex gap-2 max-w-md mx-auto">

            <Link
              href="/admin"
              className="flex flex-1 flex-col items-center text-primary"
            >
              <span className="material-symbols-outlined">
                grid_view
              </span>
              <p className="text-[10px] font-bold">
                Home
              </p>
            </Link>

            <Link
              href="/admin/orders"
              className="flex flex-1 flex-col items-center text-slate-400"
            >
              <span className="material-symbols-outlined">
                shopping_bag
              </span>
              <p className="text-[10px]">
                Orders
              </p>
            </Link>

            <Link
              href="/admin/products"
              className="flex flex-1 flex-col items-center text-slate-400"
            >
              <span className="material-symbols-outlined">
                inventory_2
              </span>
              <p className="text-[10px]">
                Products
              </p>
            </Link>

            <Link
              href="/admin/settings"
              className="flex flex-1 flex-col items-center text-slate-400"
            >
              <span className="material-symbols-outlined">
                settings
              </span>
              <p className="text-[10px]">
                Settings
              </p>
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}


function StatCard({ icon, label, value, growth }: any) {
  return (
    <div className="flex flex-col gap-2 rounded-xl p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">

      <div className="flex items-center justify-between">

        <span className="material-symbols-outlined text-primary">
          {icon}
        </span>

        <span className="text-xs font-bold text-emerald-500">
          {growth}
        </span>

      </div>

      <div>

        <p className="text-xs text-slate-400 uppercase">
          {label}
        </p>

        <p className="text-xl font-extrabold">
          {value}
        </p>

      </div>

    </div>
  );
}

function Bar({ height, label, active }: any) {
  return (
    <div className="flex flex-col items-center gap-2 w-full">

      <div className={`w-full ${height} ${active ? "bg-primary" : "bg-primary/30"} rounded-t-lg`} />

      <span className={`text-[10px] font-bold ${active ? "text-primary" : "text-slate-400"}`}>
        {label}
      </span>

    </div>
  );
}
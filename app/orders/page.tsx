"use client";

export default function OrderTrackingPage() {
  return (
    <div className="bg-background-light font-display text-slate-900 min-h-screen">

      <div className="relative flex h-screen w-full flex-col max-w-md mx-auto shadow-2xl overflow-hidden">

        {/* Header */}
        <div className="flex items-center bg-white px-4 py-6 border-b">
          
          <button
            onClick={() => window.history.back()}
            className="flex size-10 items-center justify-center rounded-full hover:bg-slate-100"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>

          <div className="flex-1 ml-2">
            <h1 className="text-lg font-bold">
              Order #ORD-001245
            </h1>
            <p className="text-slate-500 text-xs">
              Placed on Oct 20, 2023
            </p>
          </div>

          <button className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
            <span className="material-symbols-outlined">
              help_outline
            </span>
          </button>

        </div>

        {/* Scroll Area */}
        <div className="flex-1 overflow-y-auto pb-24">

          {/* Map */}
          <div className="relative w-full h-48 bg-slate-200 flex items-center justify-center overflow-hidden">

            <img
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b"
              className="w-full h-full object-cover"
            />

            <div className="absolute bottom-4 left-4 right-4 bg-white p-3 rounded-xl shadow-lg flex items-center gap-3">

              <div className="bg-primary/20 p-2 rounded-lg">
                <span className="material-symbols-outlined text-primary">
                  local_shipping
                </span>
              </div>

              <div>
                <p className="text-xs text-slate-500 font-semibold uppercase">
                  Estimated Arrival
                </p>

                <p className="text-sm font-bold">
                  Today, 2:30 PM - 4:00 PM
                </p>
              </div>

            </div>

          </div>

          {/* Status Card */}
          <div className="p-4">

            <div className="bg-white rounded-xl p-4 shadow-sm border">

              <div className="flex justify-between items-center mb-3">

                <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full">
                  In Transit
                </span>

                <p className="text-slate-400 text-xs">
                  75% Complete
                </p>

              </div>

              <div className="w-full bg-slate-100 h-2.5 rounded-full mb-3">

                <div className="bg-primary h-2.5 rounded-full w-[75%]"></div>

              </div>

              <p className="text-slate-600 text-sm">
                Your package is currently with our local courier and is on its
                way to your destination.
              </p>

            </div>

          </div>

          {/* Timeline */}
          <div className="px-6 py-4">

            <h3 className="text-base font-bold mb-6">
              Tracking Timeline
            </h3>

            <div className="relative space-y-1">

              <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-slate-200"></div>

              {/* Step 1 */}
              <div className="relative flex items-start gap-4 pb-8">

                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-white">
                  <span className="material-symbols-outlined text-[16px]">
                    check
                  </span>
                </div>

                <div>
                  <p className="text-sm font-bold">
                    Order Placed
                  </p>

                  <p className="text-xs text-slate-500">
                    Oct 20, 09:00 AM • We've received your order
                  </p>
                </div>

              </div>

              {/* Step 2 */}
              <div className="relative flex items-start gap-4 pb-8">

                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-white">
                  <span className="material-symbols-outlined text-[16px]">
                    check
                  </span>
                </div>

                <div>
                  <p className="text-sm font-bold">
                    Packaging
                  </p>

                  <p className="text-xs text-slate-500">
                    Oct 20, 02:30 PM • Items are packed
                  </p>
                </div>

              </div>

              {/* Step 3 */}
              <div className="relative flex items-start gap-4 pb-8">

                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-white ring-4 ring-primary/20">
                  <span className="material-symbols-outlined text-[16px]">
                    local_shipping
                  </span>
                </div>

                <div>
                  <p className="text-sm font-bold text-primary">
                    In Transit
                  </p>

                  <p className="text-xs text-slate-500">
                    Oct 21, 08:15 AM • Picked up by courier
                  </p>
                </div>

              </div>

              {/* Step 4 */}
              <div className="relative flex items-start gap-4">

                <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-slate-200 text-slate-300">
                  <span className="material-symbols-outlined text-[16px]">
                    inventory_2
                  </span>
                </div>

                <div>
                  <p className="text-sm font-bold text-slate-400">
                    Delivered
                  </p>

                  <p className="text-xs text-slate-400">
                    Expected Oct 23
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* Courier */}
          <div className="p-4">

            <div className="bg-slate-100 rounded-xl p-4 flex items-center gap-4">

              <img
                src="https://randomuser.me/api/portraits/men/32.jpg"
                className="h-12 w-12 rounded-full object-cover"
              />

              <div className="flex-1">
                <p className="text-xs text-slate-500">
                  Your Courier
                </p>

                <p className="text-sm font-bold">
                  David Henderson
                </p>
              </div>

              <div className="flex gap-2">

                <button className="size-9 rounded-full bg-white border flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">
                    call
                  </span>
                </button>

                <button className="size-9 rounded-full bg-white border flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">
                    chat_bubble
                  </span>
                </button>

              </div>

            </div>

          </div>

        </div>

        {/* Bottom Nav */}
        <div className="absolute bottom-0 left-0 right-0 border-t bg-white px-4 pb-6 pt-3">

          <div className="flex justify-between">

            <button className="flex flex-col items-center text-slate-400">
              <span className="material-symbols-outlined">home</span>
              <p className="text-[10px]">Home</p>
            </button>

            <button className="flex flex-col items-center text-slate-400">
              <span className="material-symbols-outlined">search</span>
              <p className="text-[10px]">Search</p>
            </button>

            <button className="flex flex-col items-center text-primary">
              <span className="material-symbols-outlined">package_2</span>
              <p className="text-[10px]">Orders</p>
            </button>

            <button className="flex flex-col items-center text-slate-400">
              <span className="material-symbols-outlined">
                shopping_cart
              </span>
              <p className="text-[10px]">Cart</p>
            </button>

            <button className="flex flex-col items-center text-slate-400">
              <span className="material-symbols-outlined">person</span>
              <p className="text-[10px]">Profile</p>
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}
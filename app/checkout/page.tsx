"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const router = useRouter();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100">

      <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark overflow-x-hidden max-w-[480px] mx-auto">

        {/* Top Navigation */}
        <div className="flex items-center p-4 pb-2 justify-between sticky top-0 z-10">

          <Link
            href="/cart"
            className="flex size-10 items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
          >
            <span className="material-symbols-outlined">
              arrow_back
            </span>
          </Link>

          <h2 className="text-lg font-bold flex-1 text-center pr-10">
            Checkout
          </h2>

        </div>

        <div className="flex flex-col gap-6 p-4">

          {/* Shipping */}
          <section className="flex flex-col gap-4">

            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">
                local_shipping
              </span>
              <h3 className="text-lg font-bold">
                Shipping Information
              </h3>
            </div>

            <div className="flex flex-col gap-4">

              <label className="flex flex-col w-full">
                <p className="text-sm font-semibold pb-2">
                  Full Name
                </p>
                <input
                  className="form-input w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 h-14 p-[15px]"
                  placeholder="Enter your full name"
                  type="text"
                />
              </label>

              <label className="flex flex-col w-full">
                <p className="text-sm font-semibold pb-2">
                  Address
                </p>
                <input
                  className="form-input w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 h-14 p-[15px]"
                  placeholder="Enter your delivery address"
                  type="text"
                />
              </label>

              <label className="flex flex-col w-full">
                <p className="text-sm font-semibold pb-2">
                  Phone Number
                </p>
                <input
                  className="form-input w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 h-14 p-[15px]"
                  placeholder="+1 (555) 000-0000"
                  type="tel"
                />
              </label>

            </div>

          </section>

          {/* Payment */}
          <section className="flex flex-col gap-4">

            <div className="flex items-center gap-2 pt-2">
              <span className="material-symbols-outlined text-primary">
                payments
              </span>
              <h3 className="text-lg font-bold">
                Payment Method
              </h3>
            </div>

            <div className="flex flex-col gap-3">

              <label className="flex items-center justify-between p-4 rounded-xl border-2 border-primary bg-primary/5 cursor-pointer">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">
                    credit_card
                  </span>
                  <span className="font-medium">
                    Credit Card
                  </span>
                </div>

                <input
                  type="radio"
                  name="payment"
                  className="w-5 h-5"
                  defaultChecked
                />
              </label>

              <label className="flex items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 cursor-pointer">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-slate-500">
                    qr_code_2
                  </span>
                  <span className="font-medium">
                    QR Payment
                  </span>
                </div>

                <input
                  type="radio"
                  name="payment"
                  className="w-5 h-5"
                />
              </label>

              <label className="flex items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 cursor-pointer">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-slate-500">
                    handshake
                  </span>
                  <span className="font-medium">
                    Cash on Delivery
                  </span>
                </div>

                <input
                  type="radio"
                  name="payment"
                  className="w-5 h-5"
                />
              </label>

            </div>

          </section>

          {/* Order Summary */}
          <section className="flex flex-col gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">

            <h3 className="text-base font-bold">
              Order Summary
            </h3>

            <div className="flex flex-col gap-2">

              <div className="flex justify-between text-sm">
                <span className="text-slate-500">
                  Subtotal (3 items)
                </span>
                <span className="font-medium">
                  $299.00
                </span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-slate-500">
                  Shipping
                </span>
                <span className="text-primary font-medium">
                  Free
                </span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-slate-500">
                  Tax
                </span>
                <span className="font-medium">
                  $24.50
                </span>
              </div>

              <div className="h-px bg-slate-100 dark:bg-slate-800 my-2"></div>

              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-primary">
                  $323.50
                </span>
              </div>

            </div>

          </section>

        </div>

        {/* Footer */}
        <div className="mt-auto p-4 pb-8 sticky bottom-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">

          <button
            onClick={() => router.push("/order-success")}
            className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 transition-transform active:scale-95"
          >
            <span>Confirm Order</span>
            <span className="material-symbols-outlined">
              arrow_forward
            </span>
          </button>

        </div>

      </div>

    </div>
  );
}
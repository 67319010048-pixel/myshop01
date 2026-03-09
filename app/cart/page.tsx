"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const router = useRouter();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 antialiased">

      <div className="relative flex h-screen w-full flex-col overflow-hidden max-w-md mx-auto shadow-xl">

        {/* Header */}
        <header className="flex items-center px-4 py-4 sticky top-0 z-10 border-b border-primary/10">

          <button
            onClick={() => router.push("/")}
            className="flex size-10 items-center justify-center rounded-full hover:bg-primary/10"
          >
            <span className="material-symbols-outlined">
              arrow_back
            </span>
          </button>

          <h1 className="text-lg font-bold flex-1 text-center pr-10">
            Shopping Cart
          </h1>

        </header>

        {/* Cart List */}
        <main className="flex-1 overflow-y-auto px-4 py-6 space-y-4 pb-24">

          {/* Item */}
          <CartItem
            name="Premium Cotton Tee"
            price="$29.00"
            img="https://lh3.googleusercontent.com/aida-public/AB6AXuAQcrdqfEBXwWmK7IfQiXgrS6TUySrQMlBQKeIDTgFcqEEHn53DhlwmnSf0_KAHG00u-1R1TzKnKs7RuGaEdhKFj3zgfbo85NRvtI7gvK2Pt93XF5vEh1UyLzNdkaqG_-WyfRmgra55YdJC-B7e661q-NfHaTSb9exn7lgooEg9u_GqrQ2aMhuiI8k13XcsZYI9k7CyzMeZJqUJLnOWGDXBzqfSCGrhvj7fOcJiDP_IZi2cAoZz1qIQgXJogO2pZ6UbsGFaTEgWk0Q"
          />

          <CartItem
            name="Minimalist Watch"
            price="$120.00"
            img="https://lh3.googleusercontent.com/aida-public/AB6AXuDWTkc9AOw5INCe0YVRn44ZKVvYpK-k8J858wB6MgEsSC9qQJO1Kam3-XeMbCBdPX3c-xJIMtv3KlDN4peQ6avrojGOmSlg31GA2Rsayz2uMUSnKh2KvROTVvc9-nw8mlQkDE09a4HrHKYNFIwgPTXXl1gkLbtUyXgPgwBQ--GaFftZ8CAgGzryqrdCs676DI0d4QeWFm3nh_xa6FVWQWVSkEZxIGzeB1jc5F13Ynd30ESsl6WkIvyn-4DSESlS2ajML99m68Rru4M"
          />

          <CartItem
            name="Leather Wallet"
            price="$45.00"
            img="https://lh3.googleusercontent.com/aida-public/AB6AXuAc-5qV1JNhMws7kjOX1zB22IL4zYkNdPkhmem5rdEdULMwBvTWzUJ1gW2DB0A5t_g9uyAEbw5GPDQb51z2xH5RHZGANyhPag-gCqtYUzmI8BPSp20tJgWT2sW7syRm0LvHxbS0IAgS1uS5oSkz1OweIrPyW38DiafmTG3yST48LhnfhFhZUR6r_v5ky2jnnvuqTsNWSJyzAr6hP4f97PXRmKQ5c5pTa4GZUKdPCRdbVse_85CLjt0Fe4cevMP4bRp6Ph55TaFhFuU"
          />

          {/* Summary */}
          <div className="mt-8 pt-6 border-t-2 border-dashed border-primary/10">

            <div className="flex justify-between py-2">
              <p className="text-sm text-slate-500">Subtotal</p>
              <p className="text-sm font-semibold">$194.00</p>
            </div>

            <div className="flex justify-between py-2">
              <p className="text-sm text-slate-500">VAT (7%)</p>
              <p className="text-sm font-semibold">$13.58</p>
            </div>

            <div className="flex justify-between py-4 mt-2">
              <p className="text-lg font-bold">Total</p>
              <p className="text-xl font-extrabold text-primary">$207.58</p>
            </div>

          </div>

        </main>

        {/* Checkout Button */}
        <div className="sticky bottom-[80px] px-4 py-4 border-t border-primary/10 bg-white/80 backdrop-blur-md">

          <button
            onClick={() => router.push("/checkout")}
            className="w-full bg-primary text-white font-bold py-4 rounded-xl shadow-lg flex items-center justify-center gap-2"
          >
            Proceed to Checkout
            <span className="material-symbols-outlined">
              arrow_forward
            </span>
          </button>

        </div>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 left-0 right-0 border-t border-primary/10 px-4 pb-6 pt-2 bg-background-light dark:bg-background-dark">

          <div className="flex justify-between max-w-md mx-auto">

            <Link href="/" className="flex flex-col items-center text-slate-500">
              <span className="material-symbols-outlined">home</span>
              <p className="text-[10px]">Home</p>
            </Link>

            <Link href="#" className="flex flex-col items-center text-slate-500">
              <span className="material-symbols-outlined">search</span>
              <p className="text-[10px]">Search</p>
            </Link>

            <Link href="/orders" className="flex flex-col items-center text-slate-500">
              <span className="material-symbols-outlined">receipt_long</span>
              <p className="text-[10px]">Orders</p>
            </Link>

            <Link href="/cart" className="flex flex-col items-center text-primary">
              <span className="material-symbols-outlined">shopping_cart</span>
              <p className="text-[10px] font-bold">Cart</p>
            </Link>

            <Link href="/profile" className="flex flex-col items-center text-slate-500">
              <span className="material-symbols-outlined">person</span>
              <p className="text-[10px]">Profile</p>
            </Link>

          </div>

        </nav>

      </div>

    </div>
  );
}


function CartItem({ name, price, img }: any) {
  return (
    <div className="flex items-center gap-4 bg-white dark:bg-slate-800 p-3 rounded-xl shadow-sm border border-primary/5">

      <div
        className="size-20 rounded-lg bg-cover bg-center"
        style={{ backgroundImage: `url(${img})` }}
      />

      <div className="flex flex-col flex-1 justify-between py-1">

        <div>
          <p className="font-semibold">{name}</p>
          <p className="text-sm text-slate-500">{price}</p>
        </div>

        <div className="flex items-center gap-3 mt-2 bg-background-light dark:bg-slate-700 rounded-full px-2 py-1">

          <button className="size-6 flex items-center justify-center bg-white dark:bg-slate-600 rounded-full">
            <span className="material-symbols-outlined text-sm">
              remove
            </span>
          </button>

          <span className="text-sm font-bold">1</span>

          <button className="size-6 flex items-center justify-center bg-white dark:bg-slate-600 rounded-full">
            <span className="material-symbols-outlined text-sm">
              add
            </span>
          </button>

        </div>

      </div>

    </div>
  );
}
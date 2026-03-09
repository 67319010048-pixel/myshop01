"use client";

export default function RegisterPage() {
  return (
    <div className="bg-background-light text-slate-900 min-h-screen flex flex-col">

      <div className="flex-1 flex flex-col max-w-md mx-auto w-full bg-white shadow-sm min-h-screen">

        {/* Header */}
        <div className="flex items-center p-4 pt-6 justify-between">
          <button
            className="text-slate-600 p-2 rounded-lg"
            onClick={() => window.history.back()}
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>

          <h2 className="text-xl font-bold flex-1 text-center pr-10">
            Create Account
          </h2>
        </div>

        {/* Tab */}
        <div className="mt-4 px-4">
          <div className="flex border-b">

            <button className="flex-1 border-b-2 border-primary pb-3 pt-2 text-primary font-bold text-sm">
              Customer
            </button>

            <button className="flex-1 border-b-2 border-transparent pb-3 pt-2 text-slate-500 text-sm">
              Seller
            </button>

          </div>
        </div>

        {/* Form */}
        <form className="flex-1 flex flex-col gap-5 px-4 py-8">

          <div className="space-y-4">

            {/* Full Name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold">
                Full Name
              </label>

              <div className="relative">

                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
                  person
                </span>

                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border rounded-lg"
                />

              </div>
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold">
                Email Address
              </label>

              <div className="relative">

                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
                  mail
                </span>

                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border rounded-lg"
                />

              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold">
                Password
              </label>

              <div className="relative">

                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
                  lock
                </span>

                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border rounded-lg"
                />

              </div>
            </div>

            {/* Confirm Password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold">
                Confirm Password
              </label>

              <div className="relative">

                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
                  lock_reset
                </span>

                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border rounded-lg"
                />

              </div>
            </div>

          </div>

          {/* Terms */}
          <div className="mt-4">
            <label className="flex items-center gap-3 cursor-pointer">

              <input
                type="checkbox"
                className="w-5 h-5"
              />

              <span className="text-sm text-slate-600">
                I agree to the{" "}
                <a className="text-primary font-medium">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a className="text-primary font-medium">
                  Privacy Policy
                </a>
              </span>

            </label>
          </div>

          {/* Register Button */}
          <button
            type="submit"
            className="w-full bg-primary text-white font-bold py-4 rounded-lg"
          >
            Create Account
          </button>

          {/* Divider */}
          <div className="flex items-center gap-4 my-2">

            <div className="h-px flex-1 bg-slate-200"></div>

            <span className="text-xs font-medium text-slate-400 uppercase">
              or continue with
            </span>

            <div className="h-px flex-1 bg-slate-200"></div>

          </div>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-4">

            <button
              type="button"
              className="flex items-center justify-center gap-2 py-3 border rounded-lg"
            >
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                className="w-4 h-4"
              />

              <span className="text-sm font-semibold">
                Google
              </span>

            </button>

            <button
              type="button"
              className="flex items-center justify-center gap-2 py-3 border rounded-lg"
            >
              <span className="material-symbols-outlined">
                ios
              </span>

              <span className="text-sm font-semibold">
                Apple
              </span>

            </button>

          </div>

        </form>

        {/* Login Link */}
        <p className="text-center text-sm text-slate-500 pb-24">
          Already have an account?{" "}
          <a className="text-primary font-bold">
            Sign In
          </a>
        </p>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t px-6 py-3 flex justify-between items-center">

          <button className="flex flex-col items-center text-slate-400">
            <span className="material-symbols-outlined">
              home
            </span>
            <span className="text-[10px]">
              Home
            </span>
          </button>

          <button className="flex flex-col items-center text-slate-400">
            <span className="material-symbols-outlined">
              search
            </span>
            <span className="text-[10px]">
              Search
            </span>
          </button>

          <button className="flex flex-col items-center text-slate-400">
            <span className="material-symbols-outlined">
              shopping_cart
            </span>
            <span className="text-[10px]">
              Cart
            </span>
          </button>

          <button className="flex flex-col items-center text-primary">
            <span className="material-symbols-outlined">
              person
            </span>
            <span className="text-[10px] font-bold">
              Profile
            </span>
          </button>

        </nav>

      </div>
    </div>
  );
}
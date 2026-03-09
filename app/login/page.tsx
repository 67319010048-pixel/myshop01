export default function Login() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">

      <div className="flex items-center p-4 pb-2 justify-between">
        <h2 className="text-lg font-bold flex-1 text-center">Login</h2>
      </div>

      <div className="flex flex-col px-6 pt-10 pb-4">
        <h1 className="text-[32px] font-bold">Welcome Back</h1>
        <p className="text-gray-500 mt-2">
          Enter your details to access your account.
        </p>
      </div>

      <div className="flex flex-col gap-6 px-6 py-8">

        <label className="flex flex-col w-full">
          <p className="text-sm font-semibold pb-2">Email</p>
          <input
            className="border rounded-lg h-14 p-4"
            placeholder="Enter your email"
            type="email"
          />
        </label>

        <label className="flex flex-col w-full">
          <p className="text-sm font-semibold pb-2">Password</p>
          <input
            className="border rounded-lg h-14 p-4"
            placeholder="Enter your password"
            type="password"
          />
        </label>

        <button className="w-full h-14 bg-blue-600 text-white font-bold rounded-xl">
          Login
        </button>

      </div>

    </div>
  );
}
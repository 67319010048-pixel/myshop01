export default function Register() {
  return (
    <div className="flex-1 flex flex-col max-w-md mx-auto w-full bg-white shadow-sm min-h-screen">

      <div className="flex items-center p-4 pt-6 justify-between">
        <h2 className="text-xl font-bold flex-1 text-center">
          Create Account
        </h2>
      </div>

      <form className="flex flex-col gap-5 px-4 py-8">

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold">Full Name</label>
          <input
            className="border rounded-lg p-3"
            placeholder="John Doe"
            type="text"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold">Email</label>
          <input
            className="border rounded-lg p-3"
            placeholder="john@example.com"
            type="email"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold">Password</label>
          <input
            className="border rounded-lg p-3"
            type="password"
          />
        </div>

        <button className="bg-blue-600 text-white py-3 rounded-lg font-bold">
          Create Account
        </button>

      </form>

    </div>
  );
}
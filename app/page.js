import Link from "next/link";

export default function Page() {
  return (
    <div>
      <section className="bg-white dark:bg-gray-900">
        <div className="py-8 px-4 mx-auto max-w-screen-xl lg:py-16 lg:px-6">
          <div className="mx-auto max-w-screen-sm text-center mb-8 lg:mb-16">
            <h1 className="text-2xl font-semibold text-[#8a4d52] mb-1">Welcome!</h1>
            <p className="text-sm text-black mb-6">
              Log in to your account to <span className="text-blue-600">continue!</span>
            </p>
          </div>
        </div>
      </section>

      <form className="max-w-sm mx-auto">
        {/* Email */}
        <div className="mb-5">
          <label htmlFor="email" className="block mb-2 text-sm font-medium text-[#8a4d52] dark:text-white">
            Email
          </label>
          <input
            type="email"
            id="email"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
            required
          />
        </div>

        {/* Password */}
        <div className="mb-5">
          <label htmlFor="password" className="block mb-2 text-sm font-medium text-[#8a4d52] dark:text-white">
            Password
          </label>
          <input
            type="password"
            id="password"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
            required
          />
        </div>

        {/* Tombol login */}
        <button
          type="submit"
          className="w-full bg-[#b67373] text-white font-semibold py-2.5 rounded-xl shadow-[0_4px_0_#8a4d52]"
        >
          Login
        </button>

        {/* Continue with */}
        <p className="text-center text-sm text-gray-500 mt-3">or continue with</p>

        <div className="flex justify-center space-x-4 mt-3">
          <button type="button" className="w-10 h-10 flex items-center justify-center bg-white rounded-md shadow-md">
            <img src="/foto/google.png" alt="Google" className="w-5 h-5" />
          </button>
          <button type="button" className="w-10 h-10 flex items-center justify-center bg-white rounded-md shadow-md">
            <img src="/foto/facebook.png" alt="Facebook" className="w-5 h-5" />
          </button>
        </div>

        {/* Link pindah halaman */}
        <div className="text-center mt-5">
          <Link href="/matchiww" className="text-[#8a4d52] hover:underline font-medium">
            pindah halaman
          </Link>
        </div>
      </form>
    </div>
  );
}

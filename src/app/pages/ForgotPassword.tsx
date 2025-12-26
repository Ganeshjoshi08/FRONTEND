import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function ForgotPassword() {
  const navigate = useNavigate();
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);

    // Navigate back to login after 3 seconds
    setTimeout(() => {
      navigate("/login");
    }, 3000);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <div className="mb-8 text-center">
          <h1 className="mb-2 tracking-[0.2em] text-sky-400">STARTO</h1>
          <p className="text-gray-600">Reset your password</p>
        </div>

        {success ? (
          <div className="rounded-lg bg-green-50 p-6 text-center">
            <div className="mb-3 text-green-600">
              <svg
                className="mx-auto h-16 w-16"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h3 className="mb-2 text-green-800">Success!</h3>
            <p className="text-green-700">
              Password reset link/OTP sent successfully
            </p>
            <p className="mt-4 text-gray-600">
              Redirecting to login page...
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="mb-2 block text-gray-700">
                Email or Phone Number
              </label>
              <input
                type="text"
                value={emailOrPhone}
                onChange={(e) => setEmailOrPhone(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none"
                placeholder="Enter your email or phone"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-blue-600 py-3 text-white transition-colors hover:bg-blue-700"
            >
              Reset Password
            </button>

            <button
              type="button"
              onClick={() => navigate("/login")}
              className="w-full text-gray-600 transition-colors hover:text-gray-900"
            >
              Back to Login
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

// components/AdminRoute.jsx
import { useUser } from "@clerk/clerk-react";
import { useState } from "react";

const ADMIN_IDS = [
  "user_3AIDpmajHnEJSfoWnFKKMdOLzUR",
  "user_2zHCrNwRoGF7cBmIVeobnD7SCuj",
  "user_3Da1rf9cIGTIybkAokrLHNKQBPn",
];
const HARD_CODED_ADMIN = {
  username: "admin",
  password: "123456", // change this!
};

export const AdminRoute = ({ children }) => {
  const { isLoaded, isSignedIn, user } = useUser();
  const [isLocalAdmin, setIsLocalAdmin] = useState(false);
  const [form, setForm] = useState({ username: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);

  if (!isLoaded) return <div className="text-center py-10">Loading...</div>;

  // If Clerk user is already in ADMIN_IDS → allow
  if (isSignedIn && ADMIN_IDS.includes(user.id)) {
    return children;
  }

  // If hardcoded admin login passed → allow
  if (isLocalAdmin) {
    return children;
  }

  // Otherwise → show custom login
  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      form.username === HARD_CODED_ADMIN.username &&
      form.password === HARD_CODED_ADMIN.password
    ) {
      setIsLocalAdmin(true);
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-semibold text-center mb-6 text-gray-800">
          Admin Access
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Username Field */}
          <div>
            <input
              type="text"
              placeholder="Username"
              value={form.username}
              onChange={(e) =>
                setForm({ ...form, username: e.target.value })
              }
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Password Field with Show/Hide */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pr-12"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700 text-sm"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

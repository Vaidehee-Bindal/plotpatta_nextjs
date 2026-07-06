import { useEffect, useState } from "react";

const ClerkUsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);



useEffect(() => {
  const fetchUsers = async () => {
    try {
      const response = await fetch(
        "https://kcwvbrzhvttmzjqgaqiz.supabase.co/functions/v1/clerk-users"
      );

      const data = await response.json();

      console.log("Response:", data);

      if (Array.isArray(data)) {
        setUsers(data);
      } else {
        setUsers([]);
        console.error("Expected array but got:", data);
      }
    } catch (error) {
      console.error(error);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  fetchUsers();
}, []);

const [searchTerm, setSearchTerm] = useState("");
const [roleFilter, setRoleFilter] = useState("all");
const [planFilter, setPlanFilter] = useState("all");

const filteredUsers = users.filter((user) => {
  const fullName =
    `${user.first_name || ""} ${user.last_name || ""}`.toLowerCase();

  const email =
    user.email_addresses?.[0]?.email_address?.toLowerCase() || "";

  const role =
    user.unsafe_metadata?.role?.toLowerCase() || "";

  const plan =
    user.unsafe_metadata?.plan?.toLowerCase() || "";

  const matchesSearch =
    fullName.includes(searchTerm.toLowerCase()) ||
    email.includes(searchTerm.toLowerCase());

  const matchesRole =
    roleFilter === "all" ||
    role === roleFilter.toLowerCase();

  const matchesPlan =
    planFilter === "all" ||
    plan === planFilter.toLowerCase();

  return (
    matchesSearch &&
    matchesRole &&
    matchesPlan
  );
});

const exportCSV = () => {
  const headers = [
    "Name",
    "Email",
    "Role",
    "Plan",
    "Joined On",
  ];

  const rows = filteredUsers.map((user) => [
    `${user.first_name || ""} ${user.last_name || ""}`,
    user.email_addresses?.[0]?.email_address || "",
    user.unsafe_metadata?.role || "",
    user.unsafe_metadata?.plan || "",
    user.created_at
      ? new Date(user.created_at).toLocaleString("en-IN")
      : "",
  ]);

  const csvContent = [
    headers.join(","),
    ...rows.map((row) =>
      row.map((cell) => `"${cell}"`).join(",")
    ),
  ].join("\n");

  const blob = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.setAttribute(
    "download",
    `clerk-users-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`
  );

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

  return (
  <div className="p-10 space-y-6 mt-14">

  {/* Header */}
  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
    <div>
      <h1 className="text-3xl font-bold text-gray-900">
        Clerk Users
      </h1>
      <p className="text-gray-500">
        Manage and export all registered users
      </p>
    </div>

    <button
      onClick={exportCSV}
      className="px-5 py-2.5 bg-[#145c52] hover:bg-[#0f4a42] text-white rounded-xl font-medium shadow-sm"
    >
      Export CSV
    </button>
  </div>

  {/* Stats Cards */}
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
    <div className="bg-white border rounded-2xl p-5">
      <p className="text-sm text-gray-500">Total Users</p>
      <h2 className="text-3xl font-bold mt-2">
        {users.length}
      </h2>
    </div>

    <div className="bg-white border rounded-2xl p-5">
      <p className="text-sm text-gray-500">Builders</p>
      <h2 className="text-3xl font-bold mt-2">
        {users.filter(
          (u) => u.unsafe_metadata?.role === "Builder"
        ).length}
      </h2>
    </div>

    <div className="bg-white border rounded-2xl p-5">
      <p className="text-sm text-gray-500">Brokers</p>
      <h2 className="text-3xl font-bold mt-2">
        {users.filter(
          (u) => u.unsafe_metadata?.role === "Broker"
        ).length}
      </h2>
    </div>
  </div>

  {/* Search */}
<div className="bg-white border rounded-xl p-4">
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

    <input
      type="text"
      placeholder="Search by name or email..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-[#145c52]"
    />

    <select
      value={roleFilter}
      onChange={(e) => setRoleFilter(e.target.value)}
      className="px-4 py-3 border rounded-lg"
    >
      <option value="all">All Roles</option>
      <option value="builder">Builder</option>
      <option value="broker">Broker</option>
      <option value="agent">Agent</option>
      <option value="seller">Seller</option>
    </select>

    <select
      value={planFilter}
      onChange={(e) => setPlanFilter(e.target.value)}
      className="px-4 py-3 border rounded-lg"
    >
      <option value="all">All Plans</option>
      <option value="free">Free</option>
      <option value="starter">Starter</option>
      <option value="premium">Premium</option>
    </select>

  </div>
</div>

  {/* Table */}
  <p className="text-gray-500">
  Showing {filteredUsers.length} of {users.length} users
</p>

  <div className="bg-white rounded-2xl border overflow-hidden shadow-sm">
    <div className="px-6 py-4 border-b bg-gray-50">
      <h3 className="font-semibold">
        Registered Users
      </h3>
    </div>

    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="bg-gray-50">
            <th className="px-6 py-4 text-left">
              User
            </th>
            <th className="px-6 py-4 text-left">
              Email
            </th>
            <th className="px-6 py-4 text-left">
              Role
            </th>
            <th className="px-6 py-4 text-left">
              Plan
            </th>
            <th className="px-6 py-4 text-left">
  Joined On
</th>
          </tr>
        </thead>

        

    <tbody>
  {loading ? (
    <tr>
      <td
        colSpan="4"
        className="text-center py-10 text-gray-500"
      >
        Loading users...
      </td>
    </tr>
  ) : filteredUsers.length === 0 ? (
    <tr>
      <td
        colSpan="4"
        className="text-center py-10"
      >
        <div className="flex flex-col items-center gap-2">
          <p className="font-medium text-gray-700">
            No users found
          </p>
          <p className="text-sm text-gray-500">
            Try changing your search or filters
          </p>
        </div>
      </td>
    </tr>
  ) : (
    filteredUsers.map((user) => (
      <tr
        key={user.id}
        className="border-t hover:bg-gray-50 transition-all"
      >
        <td className="px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-full bg-gradient-to-r from-[#145c52] to-[#1e887a] text-white flex items-center justify-center font-semibold">
              {user.first_name?.charAt(0) || "U"}
            </div>

            <div>
              <p className="font-semibold text-gray-900">
                {user.first_name} {user.last_name}
              </p>

              <p className="text-xs text-gray-500 truncate max-w-[200px]">
                {user.id}
              </p>
            </div>
          </div>
        </td>

        <td className="px-6 py-4 text-gray-700">
          {user.email_addresses?.[0]?.email_address || "-"}
        </td>

        <td className="px-6 py-4">
          <span
            className={`px-3 py-1 text-xs rounded-full font-medium ${
              user.unsafe_metadata?.role === "Builder"
                ? "bg-purple-100 text-purple-700"
                : user.unsafe_metadata?.role === "Broker"
                ? "bg-blue-100 text-blue-700"
                : "bg-gray-100 text-gray-700"
            }`}
          >
            {user.unsafe_metadata?.role || "User"}
          </span>
        </td>

        <td className="px-6 py-4">
          <span
            className={`px-3 py-1 text-xs rounded-full font-medium ${
              user.unsafe_metadata?.plan === "Premium"
                ? "bg-amber-100 text-amber-700"
                : "bg-green-100 text-green-700"
            }`}
          >
            {user.unsafe_metadata?.plan || "Free"}
          </span>
        </td>

        <td className="px-6 py-4 text-gray-600">
  {user.created_at
    ? new Date(user.created_at).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "-"}
</td>
      </tr>
    ))
  )}
</tbody>
      </table>
    </div>
  </div>

</div>
  );
};

export default ClerkUsersPage;
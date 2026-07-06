import React, { useEffect, useMemo, useState } from "react";
import { useAuth, useUser } from "@clerk/clerk-react";
import { Navigate } from "react-router-dom";
import {
  FaCopy,
  FaPhoneAlt,
  FaEnvelope,
  FaCheck,
} from "react-icons/fa";
import { supabase, supabaseUrl } from "@/lib/supabase";

import {

  Select,

  SelectContent,

  SelectGroup,

  SelectItem,

  SelectLabel,

  SelectTrigger,

  SelectValue,

} from "@/components/ui/select";


const ADMIN_IDS = [
  "user_3AIDpmajHnEJSfoWnFKKMdOLzUR",
  "user_33HMdVUbNfTt1JmYS0T8NDVs7fT",
];

const AdminPanelPayment = () => {
  
  const { user, isLoaded } = useUser();
  const { getToken, userId } = useAuth();
  const [updatingStatus, setUpdatingStatus] =
  useState(null);

  const [users, setUsers] = useState([]);
  const [plans, setPlans] = useState([]);
  

  const [loading, setLoading] = useState(true);
  const [assigning, setAssigning] = useState(null);
  const [deals, setDeals] = useState([]);
  const [selectedPlans, setSelectedPlans] = useState({});
  const [messages, setMessages] = useState({});
  const [roleFilter, setRoleFilter] = useState("all");
  const [activeTab, setActiveTab] =
  useState("payments");

  const [search, setSearch] = useState("");
const [statusFilter, setStatusFilter] =
  useState("all");

const [paymentFilter, setPaymentFilter] =
  useState("all");

const filteredDeals = deals.filter((deal) => {
  const matchesSearch =
    deal.customer_name
      ?.toLowerCase()
      .includes(search.toLowerCase()) ||
    deal.company_name
      ?.toLowerCase()
      .includes(search.toLowerCase()) ||
    deal.customer_email
      ?.toLowerCase()
      .includes(search.toLowerCase());

  const matchesStatus =
    statusFilter === "all"
      ? true
      : deal.status === statusFilter;

  const matchesPayment =
    paymentFilter === "all"
      ? true
      : deal.payment_mode === paymentFilter;

  return (
    matchesSearch &&
    matchesStatus &&
    matchesPayment
  );
});

const [copied, setCopied] =
  useState("");

const copyToClipboard = (
  text,
  type
) => {
  navigator.clipboard.writeText(text);

  setCopied(type);

  setTimeout(() => {
    setCopied("");
  }, 2000);
};

useEffect(() => {
  if (isLoaded && userId) {
    loadData();
  }
}, [isLoaded, userId]);

  const updateDealStatus = async (
  dealId,
  status
) => {
  try {
    setUpdatingStatus(dealId);

    const { error } = await supabase
      .from("sales_submissions")
      .update({
        status,
      })
      .eq("id", dealId);

    if (error) {
      console.log(error);
      return;
    }

    setDeals((prev) =>
      prev.map((deal) =>
        deal.id === dealId
          ? {
              ...deal,
              status,
            }
          : deal
      )
    );
  } catch (error) {
    console.log(error);
  } finally {
    setUpdatingStatus(null);
  }
};

const loadData = async () => {
  try {
    setLoading(true);

    const token = await getToken({
      template: "supabase",
    });

    if (!token) {
      console.log("No token found");
      return;
    }

    await supabase.auth.setSession({
      access_token: token,
      refresh_token: token,
    });

    // DEALS
    const {
      data: dealsData,
      error: dealsError,
    } = await supabase
      .from("sales_submissions")
      .select("*")
      .order("created_at", {
        ascending: false,
      });

    if (dealsError) {
      console.log(dealsError);
    }

    setDeals(dealsData || []);

    // USERS
    const usersRes = await fetch(
      `${supabaseUrl}/functions/v1/get-users-with-subs`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    ).then((r) => r.json());

    // PLANS
    const {
      data: plansData,
      error: plansError,
    } = await supabase
      .from("plans")
      .select("*")
      .eq("is_active", true)
      .order("category");

    if (plansError) {
      console.log(plansError);
    }

    setUsers(
      Array.isArray(usersRes)
        ? usersRes
        : []
    );

    setPlans(plansData || []);

  } catch (error) {
    console.error(error);

  } finally {
    setLoading(false);
  }
};

  const assignPlan = async (targetClerkId) => {
    try {
      const planId = selectedPlans[targetClerkId];

      if (!planId) {
        setMessages((prev) => ({
          ...prev,
          [targetClerkId]: "Select a plan first",
        }));
        return;
      }

      setAssigning(targetClerkId);

      const token = await getToken({
        template: "supabase",
      });

      const res = await fetch(
        `${supabaseUrl}/functions/v1/assign-plan`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            targetClerkId,
            planId,
            adminId: userId,
          }),
        }
      );

      const data = await res.json();

      if (data.success) {
        setMessages((prev) => ({
          ...prev,
          [targetClerkId]: `Assigned successfully`,
        }));

        loadData();
      } else {
        setMessages((prev) => ({
          ...prev,
          [targetClerkId]:
            "Error: " +
            (data.message ?? "Assignment failed"),
        }));
      }
    } catch (error) {
      console.error(error);
    } finally {
      setAssigning(null);
    }
  };

  const daysLeft = (expiresAt) => {
    return Math.max(
      0,
      Math.ceil(
        (new Date(expiresAt).getTime() -
          Date.now()) /
          86400000
      )
    );
  };

  const formatDuration = (days) => {


      // ✅ Lifetime plan
  if (
    days >= 3650
  ) {

    return "Lifetime";
  }

  if (!days) {
    return "0 days";
  }
  
    if (!days) return "0 days";

    const months = Math.floor(days / 30);
    const remainingDays = days % 30;

    const parts = [];

    if (months > 0) {
      parts.push(
        `${months} month${
          months > 1 ? "s" : ""
        }`
      );
    }

    if (remainingDays > 0) {
      parts.push(
        `${remainingDays} day${
          remainingDays > 1 ? "s" : ""
        }`
      );
    }

    return parts.join(" ");
  };

  const getExpiryColor = (days) => {
    if (days <= 7) {
      return "text-red-500 font-semibold";
    }

    if (days <= 30) {
      return "text-yellow-600 font-medium";
    }

    return "text-green-600";
  };

  const filteredUsers = useMemo(() => {
    const q = search.toLowerCase().trim();

    let filtered = users;

    if (roleFilter !== "all") {
      filtered = filtered.filter(
        (u) => (u.role ?? "agent") === roleFilter
      );
    }

    if (!q) return filtered;

    return filtered.filter(
      (u) =>
        u.email?.toLowerCase().includes(q) ||
        u.name?.toLowerCase().includes(q) ||
        u.clerk_id?.toLowerCase().includes(q)
    );
  }, [users, search, roleFilter]);

  const agentPlans = plans.filter(
    (p) => p.category === "agent"
  );

  const builderPlans = plans.filter(
    (p) => p.category === "builder"
  );

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!ADMIN_IDS.includes(user?.id)) {
    return <Navigate to="/" replace />;
  }

return (
  <div className="min-h-screen bg-gray-100 mt-16">
    <div className="flex">

      {/* SIDEBAR */}
  

<div
  className="
    w-72
    h-screen
    sticky
    top-0
    flex-shrink-0
    bg-white
    border-r
    border-gray-200
    p-6
    overflow-y-auto
  "
>
  {/* Logo */}
  <div className="mb-10">
    <h1 className="text-2xl font-bold text-gray-900">
      PlotPatta Admin
    </h1>

    <p className="mt-1 text-sm text-gray-500">
      Management Dashboard
    </p>
  </div>

  {/* Navigation */}
  <div className="space-y-2">

    {/* Payments */}
    <button
      onClick={() =>
        setActiveTab("payments")
      }
      className={`
        w-full
        flex
        items-center
        gap-3
        rounded-xl
        px-4
        py-3
        font-medium
        transition-all
        duration-200
        ${
          activeTab === "payments"
            ? `
              bg-blue-600
              text-white
              shadow-md
            `
            : `
              text-gray-700
              hover:bg-gray-100
            `
        }
      `}
    >
      <span className="text-lg">
        💳
      </span>

      Payments
    </button>

    {/* Deals */}
    <button
      onClick={() =>
        setActiveTab("deals")
      }
      className={`
        w-full
        flex
        items-center
        gap-3
        rounded-xl
        px-4
        py-3
        font-medium
        transition-all
        duration-200
        ${
          activeTab === "deals"
            ? `
              bg-blue-600
              text-white
              shadow-md
            `
            : `
              text-gray-700
              hover:bg-gray-100
            `
        }
      `}
    >
      <span className="text-lg">
        🤝
      </span>

      Deals
    </button>

    {/* Users */}
    <button
      onClick={() =>
        setActiveTab("users")
      }
      className={`
        w-full
        flex
        items-center
        gap-3
        rounded-xl
        px-4
        py-3
        font-medium
        transition-all
        duration-200
        ${
          activeTab === "users"
            ? `
              bg-blue-600
              text-white
              shadow-md
            `
            : `
              text-gray-700
              hover:bg-gray-100
            `
        }
      `}
    >
      <span className="text-lg">
        👥
      </span>

      Users
    </button>

    {/* Analytics */}
    <button
      onClick={() =>
        setActiveTab("analytics")
      }
      className={`
        w-full
        flex
        items-center
        gap-3
        rounded-xl
        px-4
        py-3
        font-medium
        transition-all
        duration-200
        ${
          activeTab === "analytics"
            ? `
              bg-blue-600
              text-white
              shadow-md
            `
            : `
              text-gray-700
              hover:bg-gray-100
            `
        }
      `}
    >
      <span className="text-lg">
        📊
      </span>

      Analytics
    </button>
  </div>
</div>

      {/* MAIN CONTENT */}
    <div className="flex-1 p-6 overflow-y-auto h-screen">

  {/* PAYMENTS TAB */}
  {activeTab === "payments" && (
    <div className="mx-auto max-w-7xl space-y-6">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Payment Management
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            {users.length} total users
          </p>
        </div>

        <button
          onClick={loadData}
          className="
            rounded-xl
            border
            border-gray-200
            bg-white
            px-5
            py-3
            text-sm
            font-medium
            transition
            hover:bg-gray-100
          "
        >
          Refresh
        </button>
      </div>

      {/* FILTERS */}
      <div
        className="
          rounded-2xl
          bg-white
          border
          border-gray-100
          p-4
          shadow-sm
        "
      >
        <div className="flex flex-wrap items-center gap-3">

          {/* Search */}
          <input
            type="text"
            placeholder="Search by name, email or user ID..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="
              w-full
              max-w-md
              rounded-xl
              border
              border-gray-200
              px-4
              py-3
              text-sm
              focus:outline-none
              focus:ring-2
              focus:ring-blue-500
            "
          />

          {/* Role Filter */}
       <Select
  value={roleFilter}
  onValueChange={
    setRoleFilter
  }
>

  <SelectTrigger
    className="
      w-[220px]
      rounded-2xl
      border
      border-gray-200
      bg-white
      px-4
      py-6
      text-sm
      shadow-sm
      focus:ring-2
      focus:ring-blue-500
    "
  >

    <SelectValue placeholder="Filter Users" />

  </SelectTrigger>

  <SelectContent
    className="
      rounded-2xl
      border
      border-gray-200
      shadow-2xl
    "
  >

    <SelectGroup>

      <SelectLabel
        className="
          text-xs
          font-black
          uppercase
          tracking-widest
          text-blue-600
        "
      >

        User Filters

      </SelectLabel>

      <SelectItem
        value="all"
        className="rounded-xl py-3"
      >

        👥 All Users

      </SelectItem>

      <SelectItem
        value="agent"
        className="rounded-xl py-3"
      >

        🏘️ Agents

      </SelectItem>

      <SelectItem
        value="builder"
        className="rounded-xl py-3"
      >

        🏗️ Builders

      </SelectItem>

    </SelectGroup>

  </SelectContent>

</Select>
        </div>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

        {[
          {
            label: "Total Users",
            value: users.length,
          },
          {
            label: "Active Plans",
            value: users.filter(
              (u) => u.subscription
            ).length,
          },
          {
            label: "Free Users",
            value: users.filter(
              (u) => !u.subscription
            ).length,
          },
        ].map((item) => (
          <div
            key={item.label}
            className="
              rounded-2xl
              border
              border-gray-100
              bg-white
              p-6
              shadow-sm
            "
          >
            <p className="text-4xl font-bold text-blue-600">
              {item.value}
            </p>

            <p className="mt-2 text-sm text-gray-500">
              {item.label}
            </p>
          </div>
        ))}
      </div>

      {/* TABLE */}
      {loading ? (
        <div className="py-20 text-center text-gray-400">
          Loading users...
        </div>
      ) : (
        <div
          className="
            overflow-hidden
            rounded-2xl
            border
            border-gray-100
            bg-white
            shadow-sm
          "
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm">

              <thead className="border-b border-gray-100 bg-gray-50">
                <tr>
                  {[
                    "User",
                    "Role",
                    "Current Plan",
                    "Expires",
                    "Source",
                    "Assign Plan",
                    "",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="
                        px-5
                        py-4
                        text-left
                        font-semibold
                        text-gray-600
                      "
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-50">
                {filteredUsers.map((u) => {
                  const remainingDays =
                    u.subscription?.expires_at
                      ? daysLeft(
                          u.subscription.expires_at
                        )
                      : 0;

                  return (
                    <tr
                      key={u.clerk_id}
                      className="
                        transition
                        hover:bg-gray-50
                      "
                    >

                      {/* USER */}
                      <td className="px-5 py-5">
                        <div className="flex items-center gap-3">

                          {u.image_url ? (
                            <img
                              src={u.image_url}
                              alt=""
                              className="
                                h-11
                                w-11
                                rounded-full
                                object-cover
                              "
                            />
                          ) : (
                            <div
                              className="
                                flex
                                h-11
                                w-11
                                items-center
                                justify-center
                                rounded-full
                                bg-blue-100
                                text-sm
                                font-semibold
                                text-blue-600
                              "
                            >
                              {u.name?.[0]?.toUpperCase() ??
                                "?"}
                            </div>
                          )}

                          <div>
                            <p className="font-medium text-gray-900">
                              {u.name ?? "—"}
                            </p>

                            <p className="text-xs text-gray-400">
                              {u.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* ROLE */}
                      <td className="px-5 py-5">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${
                            u.role === "builder"
                              ? "bg-purple-100 text-purple-700"
                              : "bg-blue-100 text-blue-700"
                          }`}
                        >
                          {u.role ?? "agent"}
                        </span>
                      </td>

                      {/* PLAN */}
                      <td className="px-5 py-5">
                        {u.subscription ? (
                          <span className="font-medium text-green-700">
                            {
                              u.subscription.plans
                                .name
                            }
                          </span>
                        ) : (
                          <span className="text-gray-400">
                            Free
                          </span>
                        )}
                      </td>

                      {/* EXPIRY */}
                      <td className="px-5 py-5">
                        {u.subscription ? (
                          <div>
                            <p
                              className={getExpiryColor(
                                remainingDays
                              )}
                            >
                              {formatDuration(
                                remainingDays
                              )}{" "}
                              left
                            </p>

                            <p className="mt-1 text-xs text-gray-400">
                              Expires on{" "}
                              {new Date(
                                u.subscription.expires_at
                              ).toLocaleDateString(
                                "en-IN"
                              )}
                            </p>
                          </div>
                        ) : (
                          "—"
                        )}
                      </td>

                      {/* SOURCE */}
                      <td className="px-5 py-5">
                        {u.subscription ? (
                          <span
                            className={`rounded-full px-3 py-1 text-xs ${
                              u.subscription.source ===
                              "admin"
                                ? "bg-amber-100 text-amber-700"
                                : "bg-green-100 text-green-700"
                            }`}
                          >
                            {u.subscription.source}
                          </span>
                        ) : (
                          "—"
                        )}
                      </td>

                      {/* PLAN SELECT */}
                  <td className="px-5 py-5">

  <Select

    value={
      selectedPlans[
        u.clerk_id
      ] || ""
    }

    onValueChange={(value) =>

      setSelectedPlans({

        ...selectedPlans,

        [u.clerk_id]:
          value,
      })
    }
  >

    <SelectTrigger
      className="
        w-72
        rounded-2xl
        border
        border-gray-200
        bg-white
        px-4
        py-6
        text-sm
        shadow-sm
        focus:ring-2
        focus:ring-blue-500
      "
    >

      <SelectValue placeholder="Select plan..." />

    </SelectTrigger>

    <SelectContent
      className="
        rounded-2xl
        border
        border-gray-200
        shadow-2xl
      "
    >

      {/* AGENT */}

      {
        u.role === "agent" && (

          <SelectGroup>

            <SelectLabel
              className="
                text-xs
                font-black
                uppercase
                tracking-widest
                text-blue-600
              "
            >

              Agent Plans

            </SelectLabel>

            {
              plans

                .filter(
                  (plan) =>

                    [
                      "Basic Agent - Starter",
                      "Basic Agent - Growth",
                      "Basic Agent - Pro",
                      "Preferred Agent",
                      "Top Agent",
                    ].includes(
                      plan.name
                    )
                )

                .map((plan) => (

                  <SelectItem
                    key={plan.id}
                    value={plan.id}
                    className="
                      rounded-xl
                      py-3
                    "
                  >

                    <div className="
                      flex
                      items-center
                      justify-between
                      gap-6
                      w-full
                    ">

                      <div>

                        <p className="
                          font-semibold
                          text-gray-900
                        ">

                          {plan.name}

                        </p>

                        <p className="
                          text-xs
                          text-gray-500
                        ">

                          {plan.details}

                        </p>

                      </div>

                    </div>

                  </SelectItem>
                ))
            }

          </SelectGroup>
        )
      }

      {/* BUILDER */}

      {
        u.role === "builder" && (

          <SelectGroup>

            <SelectLabel
              className="
                text-xs
                font-black
                uppercase
                tracking-widest
                text-indigo-600
              "
            >

              Builder Promotions

            </SelectLabel>

            {
              plans

                .filter(
                  (plan) =>

                    [
                      "Top Banner Promotion - 15 Days",
                      "Builder Banner 30D",
                      "Featured Project 3M",
                      "Featured Project 6M",
                      "Builder Banner 15D",
                      "City Top Project 6M",
                      "City Top Project 3M"
                    ].includes(
                      plan.name
                    )
                )

                .map((plan) => (

                  <SelectItem
                    key={plan.id}
                    value={plan.id}
                    className="
                      rounded-xl
                      py-3
                    "
                  >

                    <div className="
                      flex
                      items-center
                      justify-between
                      gap-6
                      w-full
                    ">

                      <div>

                        <p className="
                          font-semibold
                          text-gray-900
                        ">

                          {plan.name}

                        </p>

                        <p className="
                          text-xs
                          text-gray-500
                        ">

                          Premium Promotion

                        </p>

                      </div>

                    </div>

                  </SelectItem>
                ))
            }

          </SelectGroup>
        )
      }

    </SelectContent>

  </Select>

</td>

                      {/* ASSIGN */}
                      <td className="px-5 py-5">
                  <button

  onClick={() =>
    assignPlan(
      u.clerk_id
    )
  }

  disabled={
    assigning ===
      u.clerk_id ||

    !selectedPlans[
      u.clerk_id
    ]
  }

  className="
    rounded-xl
    bg-blue-600
    px-4
    py-2.5
    text-sm
    font-medium
    text-white
    transition
    hover:bg-blue-700
    disabled:opacity-50
    disabled:cursor-not-allowed
  "
>

  {
    assigning ===
    u.clerk_id

      ? "Assigning..."

      : "Assign"
  }

</button>
{
  messages[
    u.clerk_id
  ] && (

    <p className="
      mt-2
      text-xs
      text-gray-500
    ">

      {
        messages[
          u.clerk_id
        ]
      }

    </p>
  )
}
                      </td>
                    </tr>
                  );
                })}
              </tbody>

            </table>
          </div>
        </div>
      )}
    </div>
  )}

  {/* DEALS TAB */}
{/* DEALS TAB */}
{/* DEALS TAB */}
{activeTab === "deals" && (
  <div className="mx-auto max-w-7xl space-y-6">

    {/* Header */}
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Deals Management
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          {deals.length} total deals
        </p>
      </div>

      <button
        onClick={loadData}
        className="
          rounded-xl
          border
          border-gray-200
          bg-white
          px-5
          py-3
          text-sm
          font-medium
          hover:bg-gray-100
        "
      >
        Refresh
      </button>
    </div>

    {/* Stats */}
    <div className="grid grid-cols-1 gap-4 md:grid-cols-4">

      <div className="rounded-2xl bg-white p-6 border border-gray-100 shadow-sm">
        <p className="text-3xl font-bold text-blue-600">
          {deals.length}
        </p>

        <p className="mt-2 text-sm text-gray-500">
          Total Deals
        </p>
      </div>

      <div className="rounded-2xl bg-white p-6 border border-gray-100 shadow-sm">
        <p className="text-3xl font-bold text-yellow-600">
          {
            deals.filter(
              (d) => d.status === "pending"
            ).length
          }
        </p>

        <p className="mt-2 text-sm text-gray-500">
          Pending
        </p>
      </div>

      <div className="rounded-2xl bg-white p-6 border border-gray-100 shadow-sm">
        <p className="text-3xl font-bold text-green-600">
          {
            deals.filter(
              (d) => d.status === "completed"
            ).length
          }
        </p>

        <p className="mt-2 text-sm text-gray-500">
          Completed
        </p>
      </div>

      <div className="rounded-2xl bg-white p-6 border border-gray-100 shadow-sm">
        <p className="text-3xl font-bold text-red-600">
          {
            deals.filter(
              (d) => d.status === "cancelled"
            ).length
          }
        </p>

        <p className="mt-2 text-sm text-gray-500">
          Cancelled
        </p>
      </div>
    </div>

{/* Filters */}
<div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

  <div className="flex-1">
    <input
      type="text"
      placeholder="Search customer, company or email..."
      value={search}
      onChange={(e) =>
        setSearch(e.target.value)
      }
      className="
        w-full
        rounded-2xl
        border
        border-gray-200
        bg-white
        px-5
        py-3
        text-sm
        focus:outline-none
        focus:ring-2
        focus:ring-blue-500
      "
    />
  </div>

  <div className="flex gap-3">

    <select
      value={statusFilter}
      onChange={(e) =>
        setStatusFilter(e.target.value)
      }
      className="
        rounded-2xl
        border
        border-gray-200
        bg-white
        px-4
        py-3
        text-sm
      "
    >
      <option value="all">
        All Status
      </option>

      <option value="pending">
        Pending
      </option>

      <option value="completed">
        Completed
      </option>

      <option value="cancelled">
        Cancelled
      </option>
    </select>

    <select
      value={paymentFilter}
      onChange={(e) =>
        setPaymentFilter(e.target.value)
      }
      className="
        rounded-2xl
        border
        border-gray-200
        bg-white
        px-4
        py-3
        text-sm
      "
    >
      <option value="all">
        All Payments
      </option>

      <option value="Razorpay">
         💳 Razorpay
      </option>
        <option value="Razorpay">
      📱 UPI
      </option>
        <option value="Bank Transfer">
          🏦 Bank Transfer
        </option>
            <option value="Cheque">
           🏦  Cheque
        </option>

      

      <option value="Cash">
        💵 Cash
      </option>
    </select>
  </div>
</div>

    {/* Table */}
  <div
  className="
    overflow-hidden
    rounded-3xl
    border
    border-gray-100
    bg-white
    shadow-sm
  "
>
  {/* Filters */}
  <div
    className="
      flex
      flex-col
      gap-4
      border-b
      border-gray-100
      p-5
      lg:flex-row
      lg:items-center
      lg:justify-between
    "
  >
    <div className="flex-1">
      <input
        type="text"
        placeholder="Search customer, company or email..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        className="
          w-full
          rounded-2xl
          border
          border-gray-200
          bg-white
          px-5
          py-3
          text-sm
          focus:outline-none
          focus:ring-2
          focus:ring-blue-500
        "
      />
    </div>

    <div className="flex gap-3">

      {/* Status Filter */}
      <select
        value={statusFilter}
        onChange={(e) =>
          setStatusFilter(e.target.value)
        }
        className="
          rounded-2xl
          border
          border-gray-200
          bg-white
          px-4
          py-3
          text-sm
          focus:outline-none
        "
      >
        <option value="all">
          All Status
        </option>

        <option value="pending">
          Pending
        </option>

        <option value="completed">
          Completed
        </option>

        <option value="cancelled">
          Cancelled
        </option>
      </select>

      {/* Payment Filter */}
      <select
        value={paymentFilter}
        onChange={(e) =>
          setPaymentFilter(
            e.target.value
          )
        }
        className="
          rounded-2xl
          border
          border-gray-200
          bg-white
          px-4
          py-3
          text-sm
          focus:outline-none
        "
      >
        <option value="all">
          All Payments
        </option>

        <option value="razorpay">
          Razorpay
        </option>

        <option value="cash">
          Cash
        </option>
      </select>
    </div>
  </div>

  {/* Table */}
  <div className="overflow-x-auto">
    <table className="w-full min-w-[1200px] text-sm">

      {/* Header */}
      <thead
        className="
          sticky
          top-0
          z-10
          border-b
          border-gray-100
          bg-gray-50
        "
      >
        <tr>
          {[
            "Customer",
            "Sales",
            "Plan",
            "Company",
            "Amount",
            "Mode",
            "Status",
            "Date",
          ].map((heading) => (
            <th
              key={heading}
              className="
                px-5
                py-4
                text-left
                text-xs
                font-semibold
                uppercase
                tracking-wide
                text-gray-500
              "
            >
              {heading}
            </th>
          ))}
        </tr>
      </thead>

      {/* Body */}
      <tbody>

        {filteredDeals.map((deal) => (
          <tr
            key={deal.id}
            className="
              border-b
              border-gray-100
              transition
              hover:bg-gray-50
            "
          >

            {/* Customer */}
            <td className="px-5 py-4">
              <div className="min-w-[250px]">

                <p className="font-semibold text-gray-900">
                  {deal.customer_name}
                </p>

                <div className="mt-3 flex flex-wrap gap-2">

                  {/* Email */}
                  <div
                    className="
                      flex
                      items-center
                      gap-2
                      rounded-full
                      bg-gray-100
                      px-3
                      py-1.5
                    "
                  >
                    <FaEnvelope className="text-[10px] text-gray-500" />

                    <p
                      className="
                        max-w-[140px]
                        truncate
                        text-[11px]
                        text-gray-600
                      "
                    >
                      {deal.customer_email}
                    </p>
                  </div>

                  {/* Phone */}
                  <div
                    className="
                      flex
                      items-center
                      gap-2
                      rounded-full
                      bg-gray-100
                      px-3
                      py-1.5
                    "
                  >
                    <FaPhoneAlt className="text-[10px] text-gray-500" />

                    <p className="text-[11px] text-gray-600">
                      {deal.customer_phone}
                    </p>
                  </div>
                </div>
              </div>
            </td>

            {/* Sales */}
         <td className="px-5 py-4">
  <div
    className="
      inline-flex
      max-w-[150px]
      items-center
      rounded-full
      bg-gray-100
      px-3
      py-1.5
    "
  >
    <p
      className="
        truncate
        text-[11px]
        font-medium
        text-gray-700
      "
      title={deal.sales_name}
    >
      {deal.sales_name}
    </p>
  </div>
</td>

            {/* Plan */}
          <td className="px-5 py-4">
  <div
    className="
      inline-flex
      max-w-[130px]
      items-center
      rounded-full
      border
      border-blue-100
      bg-blue-50
      px-3
      py-1.5
    "
  >
    <p
      className="
        truncate
        text-[11px]
        font-semibold
        text-blue-700
      "
    >
      {deal.plan_name}
    </p>
  </div>
</td>

            {/* Company */}
            <td className="px-5 py-4">
              <div className="max-w-[220px]">
                <p
                  className="
                    truncate
                    font-medium
                    text-gray-700
                  "
                >
                  {deal.company_name}
                </p>
              </div>
            </td>

            {/* Amount */}
            <td className="px-5 py-4">
              <p
                className="
                  text-base
                  font-bold
                  text-green-600
                "
              >
                ₹
                {(
                  deal.amount_paise / 100
                ).toLocaleString("en-IN")}
              </p>
            </td>

            {/* Payment */}
            <td className="px-5 py-4">
              <span
                className="
                  rounded-full
                  bg-gray-100
                  px-3
                  py-1.5
                  text-xs
                  font-medium
                  text-gray-700
                "
              >
                {deal.payment_mode}
              </span>
            </td>

            {/* Status */}
            <td className="px-5 py-4">
              <div className="flex flex-col gap-2">

                <span
                  className={`
                    w-fit
                    rounded-full
                    px-3
                    py-1.5
                    text-xs
                    font-medium
                    ${
                      deal.status ===
                      "completed"
                        ? "bg-green-100 text-green-700"
                        : deal.status ===
                          "pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }
                  `}
                >
                  {deal.status}
                </span>

                <select
                  value={deal.status}
                  disabled={
                    updatingStatus ===
                    deal.id
                  }
                  onChange={(e) =>
                    updateDealStatus(
                      deal.id,
                      e.target.value
                    )
                  }
                  className="
                    rounded-xl
                    border
                    border-gray-200
                    px-3
                    py-2
                    text-xs
                    focus:outline-none
                    focus:ring-2
                    focus:ring-blue-500
                  "
                >
                  <option value="pending">
                    Pending
                  </option>

                  <option value="completed">
                    Completed
                  </option>

                  <option value="cancelled">
                    Cancelled
                  </option>
                </select>

                {updatingStatus ===
                  deal.id && (
                  <p className="text-[11px] text-blue-500">
                    Updating...
                  </p>
                )}
              </div>
            </td>

            {/* Date */}
            <td className="px-5 py-4">
              <p className="text-sm text-gray-500">
                {new Date(
                  deal.created_at
                ).toLocaleDateString(
                  "en-IN"
                )}
              </p>
            </td>
          </tr>
        ))}

        {/* Empty State */}
        {filteredDeals.length === 0 && (
          <tr>
            <td
              colSpan={8}
              className="
                py-20
                text-center
                text-gray-400
              "
            >
              No deals found
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
</div>
  </div>
)}

  {/* USERS TAB */}
  {activeTab === "users" && (
    <div className="mx-auto max-w-7xl">

      <div className="mb-6">
        <h1 className="text-3xl font-bold">
          Users Management
        </h1>

        <p className="text-gray-500 mt-1">
          Manage platform users
        </p>
      </div>

      <div
        className="
          bg-white
          rounded-2xl
          border
          border-gray-100
          shadow-sm
          p-20
          text-center
          text-gray-400
        "
      >
        Users data will appear here
      </div>
    </div>
  )}

  {/* ANALYTICS TAB */}
  {activeTab === "analytics" && (
    <div className="mx-auto max-w-7xl">

      <div className="mb-6">
        <h1 className="text-3xl font-bold">
          Analytics Dashboard
        </h1>

        <p className="text-gray-500 mt-1">
          Platform insights & growth
        </p>
      </div>

      <div
        className="
          bg-white
          rounded-2xl
          border
          border-gray-100
          shadow-sm
          p-20
          text-center
          text-gray-400
        "
      >
        Analytics charts will appear here
      </div>
    </div>
  )}
</div>
    </div>
  </div>
);
};

export default AdminPanelPayment;
"use client";

import {
  useEffect,
  useState
} from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  LayoutDashboard,
  PlusSquare,
  FolderKanban,
  LogOut,
  BadgeIndianRupee,
} from "lucide-react";

import {
  useUser
} from "@/components/shared/clerk";

import {
  useNavigate
} from "@/components/shared/navigation";

import { supabase } from "@/lib/supabase";

export default function SalesPage() {

    

  const {
    user,
    isLoaded
  } = useUser();

  const navigate =
    useNavigate();

  const [
    loading,
    setLoading
  ] = useState(false);


    const [
  deals,
  setDeals
] = useState([]);

  const [search, setSearch] =
  useState("");

const [statusFilter, setStatusFilter] =
  useState("all");

const [paymentFilter, setPaymentFilter] =
  useState("all");

const [sortBy, setSortBy] =
  useState("latest");

const filteredDeals = [...deals]
  .filter((deal) => {

    const matchesSearch =
      deal.customer_name
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        ) ||
      deal.customer_phone
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        ) ||
      deal.customer_email
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        ) ||
      deal.plan_name
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        );

    const matchesStatus =
      statusFilter === "all"
        ? true
        : deal.status ===
          statusFilter;

    const matchesPayment =
      paymentFilter === "all"
        ? true
        : deal.payment_mode ===
          paymentFilter;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesPayment
    );
  })
  .sort((a, b) => {

    if (sortBy === "latest") {
      return (
        new Date(b.created_at) -
        new Date(a.created_at)
      );
    }

    if (sortBy === "oldest") {
      return (
        new Date(a.created_at) -
        new Date(b.created_at)
      );
    }

    if (sortBy === "high") {
      return (
        b.amount_paise -
        a.amount_paise
      );
    }

    if (sortBy === "low") {
      return (
        a.amount_paise -
        b.amount_paise
      );
    }

    return 0;
  });





const [
  activeTab,
  setActiveTab
] = useState("dashboard");

const [
  stats,
  setStats
] = useState({

  totalDeals: 0,

  pendingDeals: 0,

  approvedDeals: 0,

  totalRevenue: 0,
});

  const [
    userData,
    setUserData
  ] = useState(null);

  const [
    form,
    setForm
  ] = useState({

    customerName: "",

    customerEmail: "",

    customerPhone: "",

    companyName: "",

    planName: "",

    amount: "",

    paymentMode: "",

    notes: "",
  });

  const fetchDeals =
  async () => {

  const {
    data,
    error
  } = await supabase

    .from(
      "sales_submissions"
    )

    .select("*")

    .eq(
      "sales_clerk_id",
      user.id
    )

    .order(
      "created_at",
      {
        ascending: false,
      }
    );

  if (error) {

    console.error(error);

    return;
  }

  setDeals(data);

  setStats({

    totalDeals:
      data.length,

    pendingDeals:
      data.filter(
        (d) =>
          d.status ===
          "pending"
      ).length,

    approvedDeals:
      data.filter(
        (d) =>
          d.status ===
          "approved"
      ).length,

    totalRevenue:
      data.reduce(
        (acc, d) =>
          acc +
          (d.amount_paise || 0),

        0
      ) / 100,
  });
};

  // FETCH USER
  useEffect(() => {

    if (!user) return;

    fetchUser();
    fetchDeals();

  }, [user]);

  const fetchUser =
    async () => {

    const {
      data
    } = await supabase

      .from("users")

      .select("*")

      .eq(
        "clerk_id",
        user.id
      )

      .single();

    setUserData(data);
  };

  // SUBMIT
  const handleSubmit =
    async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      const {
        error
      } = await supabase

        .from(
          "sales_submissions"
        )

        .insert({

          sales_clerk_id:
            user.id,

          sales_name:
            user.fullName,

          customer_name:
            form.customerName,

          customer_email:
            form.customerEmail,

          customer_phone:
            form.customerPhone,

          company_name:
            form.companyName,

          plan_name:
            form.planName,

          amount_paise:
            Number(form.amount) * 100,

          payment_mode:
            form.paymentMode,

          notes:
            form.notes,
        });

      if (error) {

        alert(error.message);

        return;
      }

      alert(
        "Deal submitted successfully 🚀"
      );

      fetchDeals();

      setForm({

        customerName: "",

        customerEmail: "",

        customerPhone: "",

        companyName: "",

        planName: "",

        amount: "",

        paymentMode: "",

        notes: "",
      });

    } catch (err) {

      console.error(err);

      alert(
        "Something went wrong"
      );

    } finally {

      setLoading(false);
    }
  };

  // LOADING
  if (!isLoaded) {

    return (
      <div className="p-10">
        Loading...
      </div>
    );
  }

  // NOT LOGGED IN
  if (!user) {

    navigate("/auth/sign-in");

    return null;
  }

  // ROLE CHECK
 const allowedSalesUsers = [

  "user_2zHCrNwRoGF7cBmIVeobnD7SCuj",
  "user_3CIoi4JF88tUjoRToMQqQ5wvfLx",
  "user_3Da1rf9cIGTIybkAokrLHNKQBPn",
  "user_3CI1IOHgwBUPbsX13DOMuG7DuB4",
  "user_3AIDpmajHnEJSfoWnFKKMdOLzUR",

  // add more clerk user ids here
];

if (

  user &&

  !allowedSalesUsers.includes(
    user.id
  )
) {

  return (

    <div className="
      min-h-screen
      flex
      items-center
      justify-center
      bg-gradient-to-br
      from-slate-50
      to-blue-50
      p-6
    ">

      <div className="
        w-full
        max-w-md
        rounded-[32px]
        border
        border-red-100
        bg-white
        p-8
        text-center
        shadow-[0_20px_60px_rgba(0,0,0,0.08)]
      ">

        {/* ICON */}

        <div className="
          mx-auto
          flex
          h-24
          w-24
          items-center
          justify-center
          rounded-full
          bg-red-100
          text-5xl
        ">

          🚫

        </div>

        {/* TITLE */}

        <h1 className="
          mt-6
          text-3xl
          font-black
          text-gray-900
        ">

          Access Denied

        </h1>

        {/* DESC */}

        <p className="
          mt-3
          text-sm
          leading-relaxed
          text-gray-500
        ">

          You are not authorized
          to access the sales dashboard.

        </p>

        {/* USER ID */}

        <div className="
          mt-6
          rounded-2xl
          bg-gray-50
          border
          border-gray-200
          p-4
        ">

          <p className="
            text-xs
            font-semibold
            text-gray-400
            uppercase
            tracking-wider
          ">

            Clerk User ID

          </p>

        </div>

      </div>

    </div>
  );
}


return (

  <div className="min-h-screen bg-[#f5f7fb] flex mt-16">

    {/* SIDEBAR */}

  <aside className="
  w-72
  bg-white
  border-r
  border-gray-200
  flex
  flex-col
  justify-between
  px-5
  py-6
  sticky
  top-0
  h-screen
">

  {/* TOP */}

  <div>

    {/* LOGO */}

    <div className="
      flex
      items-center
      gap-3
    ">

      <div className="
        w-12
        h-12
        rounded-2xl
        bg-blue-600
        flex
        items-center
        justify-center
        shadow-lg
      ">

        <BadgeIndianRupee
          className="
            text-white
            w-6
            h-6
          "
        />

      </div>

      <div>

        <h1 className="
          text-2xl
          font-bold
          tracking-tight
          text-gray-900
        ">
          PlotPatta
        </h1>

        <p className="
          text-sm
          text-gray-500
        ">
          Sales Dashboard
        </p>

      </div>

    </div>

    {/* MENU */}

    <div className="
      mt-12
      space-y-3
    ">

      {/* DASHBOARD */}

      <button

        onClick={() =>
          setActiveTab(
            "dashboard"
          )
        }

        className={`
          w-full
          flex
          items-center
          gap-4
          px-4
          py-3.5
          rounded-2xl
          text-sm
          font-semibold
          transition-all

          ${
            activeTab ===
            "dashboard"

              ? "bg-blue-600 text-white shadow-lg shadow-blue-100"

              : "text-gray-700 hover:bg-gray-100"
          }
        `}
      >

        <LayoutDashboard
          className="
            w-5
            h-5
          "
        />

        Dashboard

      </button>

      {/* NEW DEAL */}

      <button

        onClick={() =>
          setActiveTab(
            "new-deal"
          )
        }

        className={`
          w-full
          flex
          items-center
          gap-4
          px-4
          py-3.5
          rounded-2xl
          text-sm
          font-semibold
          transition-all

          ${
            activeTab ===
            "new-deal"

              ? "bg-blue-600 text-white shadow-lg shadow-blue-100"

              : "text-gray-700 hover:bg-gray-100"
          }
        `}
      >

        <PlusSquare
          className="
            w-5
            h-5
          "
        />

        Submit New Deal

      </button>

      {/* MY DEALS */}

      <button

        onClick={() =>
          setActiveTab(
            "my-deals"
          )
        }

        className={`
          w-full
          flex
          items-center
          gap-4
          px-4
          py-3.5
          rounded-2xl
          text-sm
          font-semibold
          transition-all

          ${
            activeTab ===
            "my-deals"

              ? "bg-blue-600 text-white shadow-lg shadow-blue-100"

              : "text-gray-700 hover:bg-gray-100"
          }
        `}
      >

        <FolderKanban
          className="
            w-5
            h-5
          "
        />

        My Deals

      </button>

      {/* INVOICE MAKER */}

<button

  onClick={() =>
    setActiveTab(
      "invoice-maker"
    )
  }

  className={`
    w-full
    flex
    items-center
    gap-4
    px-4
    py-3.5
    rounded-2xl
    text-sm
    font-semibold
    transition-all

    ${
      activeTab ===
      "invoice-maker"

        ? "bg-blue-600 text-white shadow-lg shadow-blue-100"

        : "text-gray-700 hover:bg-gray-100"
    }
  `}
>

  <BadgeIndianRupee
    className="
      w-5
      h-5
    "
  />

  Invoice Maker

</button>

    </div>

  </div>

  {/* BOTTOM */}

  <div>

    {/* USER */}

    <div className="
      border
      border-gray-200
      rounded-3xl
      p-4
      bg-gray-50
    ">

      <div className="
        flex
        items-center
        gap-3
      ">

        <img
          src={user?.imageUrl}
          alt="user"
          className="
            w-12
            h-12
            rounded-2xl
            object-cover
          "
        />

        <div>

          <p className="
            font-semibold
            text-sm
            text-gray-900
          ">
            {user?.fullName}
          </p>

          <p className="
            text-xs
            text-gray-500
            mt-0.5
          ">
            Sales Executive
          </p>

        </div>

      </div>

      {/* LOGOUT */}

      <button
        className="
          mt-4
          w-full
          flex
          items-center
          justify-center
          gap-2
          py-3
          rounded-2xl
          bg-white
          border
          border-gray-200
          hover:bg-gray-100
          transition
          text-sm
          font-medium
          text-gray-700
        "
      >

        <LogOut
          className="
            w-4
            h-4
          "
        />

        Logout

      </button>

    </div>

  </div>

</aside>

    {/* MAIN CONTENT */}

    <main className="flex-1 p-8 overflow-y-auto">

      {/* DASHBOARD */}

      {
        activeTab === "dashboard" && (

          <>

            <div className="flex items-center justify-between">

              <div>

                <h1 className="text-3xl font-bold text-gray-900">
                  Welcome back 👋
                </h1>

                <p className="text-gray-500 mt-1 text-sm">
                  Here’s an overview of your sales performance.
                </p>

              </div>

            </div>

            {/* STATS */}

            <div className="grid md:grid-cols-4 gap-5 mt-8">

              <div className="bg-white rounded-3xl border border-gray-200 p-5 shadow-sm">

                <p className="text-sm text-gray-500">
                  Total Deals
                </p>

                <h2 className="text-3xl font-bold mt-3 text-gray-900">
                  {stats.totalDeals}
                </h2>

              </div>

              <div className="bg-yellow-50 rounded-3xl border border-yellow-200 p-5">

                <p className="text-sm text-yellow-700">
                  Pending
                </p>

                <h2 className="text-3xl font-bold mt-3 text-yellow-700">
                  {stats.pendingDeals}
                </h2>

              </div>

              <div className="bg-green-50 rounded-3xl border border-green-200 p-5">

                <p className="text-sm text-green-700">
                  Approved
                </p>

                <h2 className="text-3xl font-bold mt-3 text-green-700">
                  {stats.approvedDeals}
                </h2>

              </div>

              <div className="bg-blue-50 rounded-3xl border border-blue-200 p-5">

                <p className="text-sm text-blue-700">
                  Revenue
                </p>

                <h2 className="text-3xl font-bold mt-3 text-blue-700">
                  ₹{stats.totalRevenue.toLocaleString()}
                </h2>

              </div>

            </div>

            {/* RECENT DEALS */}

            <div className="mt-8 bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-sm">

              <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">

                <div>

                  <h2 className="text-xl font-semibold text-gray-900">
                    Recent Deals
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    Latest customer submissions.
                  </p>

                </div>

                <button
                  onClick={() => setActiveTab("my-deals")}
                  className="text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                  View All
                </button>

              </div>

              <div className="overflow-x-auto">

                <table className="w-full">

                  <thead className="bg-gray-50 text-gray-600 text-sm">

                    <tr>

                      <th className="text-left px-6 py-4 font-medium">
                        Customer
                      </th>

                      <th className="text-left px-6 py-4 font-medium">
                        Plan
                      </th>

                      <th className="text-left px-6 py-4 font-medium">
                        Amount
                      </th>

                      <th className="text-left px-6 py-4 font-medium">
                        Status
                      </th>

                    </tr>

                  </thead>

                  <tbody>

                    {deals.slice(0, 5).map((deal) => (

                      <tr
                        key={deal.id}
                        className="border-t border-gray-100"
                      >

                        <td className="px-6 py-5">

                          <p className="font-medium text-gray-900">
                            {deal.customer_name}
                          </p>

                          <p className="text-sm text-gray-500 mt-1">
                            {deal.customer_phone}
                          </p>

                        </td>

                        <td className="px-6 py-5 text-sm text-gray-700">
                          {deal.plan_name}
                        </td>

                        <td className="px-6 py-5 font-semibold text-gray-900">
                          ₹{deal.amount_paise / 100}
                        </td>

                        <td className="px-6 py-5">

                          <span className={`
                            px-3
                            py-1.5
                            rounded-full
                            text-xs
                            font-semibold

                            ${
                              deal.status === "approved"
                                ? "bg-green-100 text-green-700"
                                : "bg-yellow-100 text-yellow-700"
                            }
                          `}>

                            {deal.status}

                          </span>

                        </td>

                      </tr>
                    ))}

                  </tbody>

                </table>

              </div>

            </div>

          </>
        )
      }

      {
        activeTab === "new-deal" && (
      
      <>
      <div className="
        max-w-3xl
        mx-auto
        bg-white
        rounded-3xl
        shadow-sm
        border
        p-8
      ">

        <h1 className="
          text-3xl
          font-bold
          text-gray-900
        ">
          Sales Deal Submission
        </h1>

        <p className="
          text-gray-500
          mt-2
        ">
          Submit customer plan details.
        </p>

        <form
          onSubmit={handleSubmit}
          className="
            mt-8
            space-y-5
          "
        >

          <input
            type="text"
            placeholder="Customer Name"
            value={form.customerName}
            onChange={(e) =>
              setForm({
                ...form,
                customerName:
                  e.target.value,
              })
            }
            className="
              w-full
              border
              rounded-xl
              px-4
              py-3
            "
            required
          />

          <input
            type="email"
            placeholder="Customer Email"
            value={form.customerEmail}
            onChange={(e) =>
              setForm({
                ...form,
                customerEmail:
                  e.target.value,
              })
            }
            className="
              w-full
              border
              rounded-xl
              px-4
              py-3
            "
          />

          <input
            type="text"
            placeholder="Customer Phone"
            value={form.customerPhone}
            onChange={(e) =>
              setForm({
                ...form,
                customerPhone:
                  e.target.value,
              })
            }
            className="
              w-full
              border
              rounded-xl
              px-4
              py-3
            "
            required
          />

          <input
            type="text"
            placeholder="Company Name"
            value={form.companyName}
            onChange={(e) =>
              setForm({
                ...form,
                companyName:
                  e.target.value,
              })
            }
            className="
              w-full
              border
              rounded-xl
              px-4
              py-3
            "
          />

      <div>

  <label className="
    block
    text-sm
    font-semibold
    text-gray-700
    mb-2
  ">
    Select Plan
  </label>

 <div className="space-y-2">



  <Select

    value={form.planName}

    onValueChange={(value) =>
      setForm({
        ...form,
        planName: value,
      })
    }
  >

    <SelectTrigger className="
      h-12
      rounded-2xl
      border-gray-200
      text-sm
      font-medium
      shadow-sm
    ">

      <SelectValue placeholder="
        Choose a Plan
      " />

    </SelectTrigger>

  <SelectContent
  className="
    rounded-2xl
    border
    border-gray-200
    shadow-2xl
    p-2
  "
>

  {/* AGENT PLANS */}

  <SelectGroup>

    <SelectLabel
      className="
        text-xs
        font-black
        uppercase
        tracking-widest
        text-blue-600
        px-2
        py-2
      "
    >

      Agent Plans

    </SelectLabel>

    <SelectItem value="Basic Agent - Starter">

      <div className="
        flex
        items-center
        justify-between
        w-full
        gap-6
      ">

        <div>

          <p className="font-semibold">

            Basic Agent Starter

          </p>

          <p className="
            text-xs
            text-gray-500
          ">

            6 Months • 125 Leads

          </p>

        </div>

        <span className="
          rounded-full
          bg-blue-50
          px-2.5
          py-1
          text-[10px]
          font-bold
          text-blue-700
        ">

          ENTRY

        </span>

      </div>

    </SelectItem>

    <SelectItem value="Basic Agent - Growth">

      <div className="
        flex
        items-center
        justify-between
        w-full
        gap-6
      ">

        <div>

          <p className="font-semibold">

            Basic Agent - Growth

          </p>

          <p className="
            text-xs
            text-gray-500
          ">

            6 Months • 175 Leads

          </p>

        </div>

        <span className="
          rounded-full
          bg-orange-100
          px-2.5
          py-1
          text-[10px]
          font-bold
          text-orange-700
        ">

          POPULAR

        </span>

      </div>

    </SelectItem>

    <SelectItem value="Basic Agent - Pro">

      <div className="
        flex
        items-center
        justify-between
        w-full
        gap-6
      ">

        <div>

          <p className="font-semibold">

            Basic Agent - Pro

          </p>

          <p className="
            text-xs
            text-gray-500
          ">

            6 Months • 250 Leads

          </p>

        </div>

        <span className="
          rounded-full
          bg-indigo-100
          px-2.5
          py-1
          text-[10px]
          font-bold
          text-indigo-700
        ">

          PRO

        </span>

      </div>

    </SelectItem>

    <SelectItem value="Preferred Agent">

      <div className="
        flex
        items-center
        justify-between
        w-full
        gap-6
      ">

        <div>

          <p className="font-semibold">

            Preferred Agent

          </p>

          <p className="
            text-xs
            text-gray-500
          ">

            6 Months • 150 High Intent Leads

          </p>

        </div>

        <span className="
          rounded-full
          bg-blue-100
          px-2.5
          py-1
          text-[10px]
          font-bold
          text-blue-700
        ">

          PREMIUM

        </span>

      </div>

    </SelectItem>

    <SelectItem value="Top Agent">

      <div className="
        flex
        items-center
        justify-between
        w-full
        gap-6
      ">

        <div>

          <p className="font-semibold">

            Top Agent

          </p>

          <p className="
            text-xs
            text-gray-500
          ">

            6 Months • 200 Premium Leads

          </p>

        </div>

        <span className="
          rounded-full
          bg-gradient-to-r
          from-amber-400
          to-yellow-500
          px-2.5
          py-1
          text-[10px]
          font-black
          text-black
        ">

          ELITE

        </span>

      </div>

    </SelectItem>

  </SelectGroup>

  {/* BUILDER PROMOTIONS */}

  <SelectGroup>

    <SelectLabel
      className="
        text-xs
        font-black
        uppercase
        tracking-widest
        text-indigo-600
        px-2
        py-2
        mt-2
      "
    >

      Builder Promotions

    </SelectLabel>

    <SelectItem value="Top Banner Promotion - 15 Days">

      <div className="
        flex
        items-center
        justify-between
        w-full
        gap-6
      ">

        <div>

          <p className="font-semibold">

            Top Banner Promotion

          </p>

          <p className="
            text-xs
            text-gray-500
          ">

            15 Days • 125 Leads

          </p>

        </div>

        <span className="
          rounded-full
          bg-cyan-100
          px-2.5
          py-1
          text-[10px]
          font-bold
          text-cyan-700
        ">

          BANNER

        </span>

      </div>

    </SelectItem>

    <SelectItem value="Top Banner Promotion - 30 Days">

      <div className="
        flex
        items-center
        justify-between
        w-full
        gap-6
      ">

        <div>

          <p className="font-semibold">

            Top Banner Promotion

          </p>

          <p className="
            text-xs
            text-gray-500
          ">

            30 Days • 250 Leads

          </p>

        </div>

        <span className="
          rounded-full
          bg-gradient-to-r
          from-orange-500
          to-pink-500
          px-2.5
          py-1
          text-[10px]
          font-black
          text-white
        ">

          BEST VALUE

        </span>

      </div>

    </SelectItem>

    <SelectItem value="Featured Project - 3 Months">

      <div className="
        flex
        items-center
        justify-between
        w-full
        gap-6
      ">

        <div>

          <p className="font-semibold">

            Featured Project

          </p>

          <p className="
            text-xs
            text-gray-500
          ">

            3 Months • Premium Promotion

          </p>

        </div>

        <span className="
          rounded-full
          bg-blue-100
          px-2.5
          py-1
          text-[10px]
          font-bold
          text-blue-700
        ">

          FEATURED

        </span>

      </div>

    </SelectItem>
     <SelectItem value="Featured Project - 6 Months">

      <div className="
        flex
        items-center
        justify-between
        w-full
        gap-6
      ">

        <div>

          <p className="font-semibold">

            Featured Project

          </p>

          <p className="
            text-xs
            text-gray-500
          ">

            6 Months • Premium Promotion

          </p>

        </div>

        <span className="
          rounded-full
          bg-blue-100
          px-2.5
          py-1
          text-[10px]
          font-bold
          text-blue-700
        ">

          FEATURED

        </span>

      </div>

    </SelectItem>

    <SelectItem value="City Top Project - 3 Months">

      <div className="
        flex
        items-center
        justify-between
        w-full
        gap-6
      ">

        <div>

          <p className="font-semibold">

            City Top Project

          </p>

          <p className="
            text-xs
            text-gray-500
          ">

            3 Months • Elite Visibility

          </p>

        </div>

        <span className="
          rounded-full
          bg-gradient-to-r
          from-amber-400
          to-yellow-500
          px-2.5
          py-1
          text-[10px]
          font-black
          text-black
        ">

          ELITE

        </span>

      </div>

    </SelectItem>
     <SelectItem value="City Top Project - 6 Months">

      <div className="
        flex
        items-center
        justify-between
        w-full
        gap-6
      ">

        <div>

          <p className="font-semibold">

            City Top Project

          </p>

          <p className="
            text-xs
            text-gray-500
          ">

            6 Months • Elite Visibility

          </p>

        </div>

        <span className="
          rounded-full
          bg-gradient-to-r
          from-amber-400
          to-yellow-500
          px-2.5
          py-1
          text-[10px]
          font-black
          text-black
        ">

          ELITE

        </span>

      </div>

    </SelectItem>

  </SelectGroup>

</SelectContent>

  </Select>

</div>

</div>

          <input
            type="number"
            placeholder="Amount"
            value={form.amount}
            onChange={(e) =>
              setForm({
                ...form,
                amount:
                  e.target.value,
              })
            }
            className="
              w-full
              border
              rounded-xl
              px-4
              py-3
            "
            required
          />
<div className="space-y-2">

  <label className="
    text-sm
    font-semibold
    text-gray-700
  ">
    Payment Mode
  </label>

  <Select

    value={form.paymentMode}

    onValueChange={(value) =>
      setForm({
        ...form,
        paymentMode: value,
      })
    }
  >

    <SelectTrigger className="
      h-12
      rounded-2xl
      border-gray-200
      text-sm
      font-medium
      shadow-sm
    ">

      <SelectValue placeholder="
        Select Payment Mode
      " />

    </SelectTrigger>

    <SelectContent className="
      rounded-2xl
    ">

      <SelectGroup>

        <SelectLabel>
          Payment Methods
        </SelectLabel>

        <SelectItem value="Cash">
          💵 Cash
        </SelectItem>

        <SelectItem value="UPI">
          📱 UPI
        </SelectItem>

        <SelectItem value="Bank Transfer">
          🏦 Bank Transfer
        </SelectItem>
        
        <SelectItem value="Cheque">
          🏦 Cheque
        </SelectItem>

        <SelectItem value="Razorpay">
          💳 Razorpay
        </SelectItem>

      </SelectGroup>

    </SelectContent>

  </Select>

</div>

          <textarea
            placeholder="Notes"
            value={form.notes}
            onChange={(e) =>
              setForm({
                ...form,
                notes:
                  e.target.value,
              })
            }
            className="
              w-full
              border
              rounded-xl
              px-4
              py-3
              h-32
            "
          />

          <button
            type="submit"
            disabled={loading}
            className="
              w-full
              bg-blue-600
              hover:bg-blue-700
              text-white
              py-3
              rounded-2xl
              font-semibold
              transition
            "
          >

            {
              loading

                ? "Submitting..."

                : "Submit Deal"
            }

          </button>

        </form>

      </div>
      </>
        )
      }

      {
  activeTab ===
  "my-deals" && (

    <div className="
      space-y-6
    ">

      {/* HEADER */}

      <div className="
        flex
        items-center
        justify-between
      ">

    {/* TOP BAR */}

<div
  className="
    flex
    flex-col
    gap-4
    border-b
    border-gray-100
    px-6
    py-5
    lg:flex-row
    lg:items-center
    lg:justify-between
  "
>

  <div>

    <h2
      className="
        text-lg
        font-semibold
        text-gray-900
      "
    >
      Deal Submissions
    </h2>

    <p
      className="
        mt-1
        text-sm
        text-gray-500
      "
    >
      All customer submissions.
    </p>

  </div>

  {/* FILTERS */}

  <div
    className="
      flex
      flex-col
      gap-3
      md:flex-row
    "
  >

    {/* SEARCH */}

    <input
      type="text"
      placeholder="Search deals..."
      value={search}
      onChange={(e) =>
        setSearch(e.target.value)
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
        focus:ring-2
        focus:ring-blue-500
      "
    />

    {/* STATUS */}

    <select
      value={statusFilter}
      onChange={(e) =>
        setStatusFilter(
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
        All Status
      </option>

      <option value="pending">
        Pending
      </option>

      <option value="approved">
        Approved
      </option>

      <option value="rejected">
        Rejected
      </option>
    </select>

    {/* PAYMENT */}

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

      <option value="cash">
        Cash
      </option>

      <option value="online">
        Online
      </option>

      <option value="razorpay">
        Razorpay
      </option>
    </select>

    {/* SORT */}

    <select
      value={sortBy}
      onChange={(e) =>
        setSortBy(e.target.value)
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
      <option value="latest">
        Latest
      </option>

      <option value="oldest">
        Oldest
      </option>

      <option value="high">
        Amount High-Low
      </option>

      <option value="low">
        Amount Low-High
      </option>
    </select>

  </div>

</div>

      </div>

      {/* TABLE */}

      <div className="
        bg-white
        rounded-3xl
        border
        border-gray-200
        overflow-hidden
        shadow-sm
      ">

        {/* TABLE HEADER */}

        <div className="
          px-6
          py-5
          border-b
          border-gray-100
          flex
          items-center
          justify-between
        ">

          <div>

            <h2 className="
              text-lg
              font-semibold
              text-gray-900
            ">
              Deal Submissions
            </h2>

            <p className="
              text-sm
              text-gray-500
              mt-1
            ">
              All customer submissions.
            </p>

          </div>

        </div>

        {/* TABLE */}

        <div className="
          overflow-x-auto
        ">

          <table className="
            w-full
          ">

            <thead className="
              bg-gray-50
            ">

              <tr>

                <th className="
                  text-left
                  px-6
                  py-4
                  text-sm
                  font-semibold
                  text-gray-600
                ">
                  Customer
                </th>

                <th className="
                  text-left
                  px-6
                  py-4
                  text-sm
                  font-semibold
                  text-gray-600
                ">
                  Plan
                </th>

                <th className="
                  text-left
                  px-6
                  py-4
                  text-sm
                  font-semibold
                  text-gray-600
                ">
                  Amount
                </th>

                <th className="
                  text-left
                  px-6
                  py-4
                  text-sm
                  font-semibold
                  text-gray-600
                ">
                  Payment
                </th>

                <th className="
                  text-left
                  px-6
                  py-4
                  text-sm
                  font-semibold
                  text-gray-600
                ">
                  Status
                </th>

                <th className="
                  text-left
                  px-6
                  py-4
                  text-sm
                  font-semibold
                  text-gray-600
                ">
                  Date
                </th>

              </tr>

            </thead>

            <tbody>

              {
                filteredDeals.length > 0 ? (

                  filteredDeals.map((deal) => (

                    <tr
                      key={deal.id}
                      className="
                        border-t
                        border-gray-100
                        hover:bg-gray-50
                        transition
                      "
                    >

                      {/* CUSTOMER */}

                      <td className="
                        px-6
                        py-5
                      ">

                        <div>

                          <p className="
                            font-semibold
                            text-gray-900
                          ">
                            {
                              deal.customer_name
                            }
                          </p>

                          <p className="
                            text-sm
                            text-gray-500
                            mt-1
                          ">
                            {
                              deal.customer_phone
                            }
                          </p>

                          {
                            deal.customer_email && (

                              <p className="
                                text-xs
                                text-gray-400
                                mt-1
                              ">
                                {
                                  deal.customer_email
                                }
                              </p>
                            )
                          }

                        </div>

                      </td>

                      {/* PLAN */}

                      <td className="
                        px-6
                        py-5
                      ">

                        <div className="
                          inline-flex
                          items-center
                          px-3
                          py-1.5
                          rounded-full
                          bg-blue-50
                          text-blue-700
                          text-xs
                          font-semibold
                        ">

                          {
                            deal.plan_name
                          }

                        </div>

                      </td>

                      {/* AMOUNT */}

                      <td className="
                        px-6
                        py-5
                        font-semibold
                        text-gray-900
                      ">

                        ₹
                        {
                          (
                            deal.amount_paise / 100
                          ).toLocaleString()
                        }

                      </td>

                      {/* PAYMENT */}

                      <td className="
                        px-6
                        py-5
                      ">

                        <span className="
                          text-sm
                          text-gray-700
                          font-medium
                        ">

                          {
                            deal.payment_mode
                          }

                        </span>

                      </td>

                      {/* STATUS */}

                      <td className="
                        px-6
                        py-5
                      ">

                        <span className={`
                          inline-flex
                          items-center
                          px-3
                          py-1.5
                          rounded-full
                          text-xs
                          font-semibold

                          ${
                            deal.status ===
                            "approved"

                              ? "bg-green-100 text-green-700"

                              : deal.status ===
                                "rejected"

                              ? "bg-red-100 text-red-700"

                              : "bg-yellow-100 text-yellow-700"
                          }
                        `}>

                          {
                            deal.status
                          }

                        </span>

                      </td>

                      {/* DATE */}

                      <td className="
                        px-6
                        py-5
                        text-sm
                        text-gray-500
                      ">

                        {
                          new Date(
                            deal.created_at
                          ).toLocaleDateString()
                        }

                      </td>

                    </tr>
                  ))

                ) : (

                  <tr>

                    <td
                      colSpan="6"
                      className="
                        text-center
                        py-20
                      "
                    >

                      <div>

                        <p className="
                          text-lg
                          font-semibold
                          text-gray-700
                        ">
                          No deals submitted yet
                        </p>

                        <p className="
                          text-sm
                          text-gray-500
                          mt-2
                        ">
                          Your submitted deals will appear here.
                        </p>

                      </div>

                    </td>

                  </tr>
                )
              }

            </tbody>

          </table>

        </div>

      </div>

    </div>
  )
}

    </main>

  </div>
);


}








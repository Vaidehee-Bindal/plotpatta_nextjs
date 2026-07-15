"use client";

import { useState } from "react";
import { CheckCircle } from "lucide-react";
import { useUser } from "@/components/shared/clerk";
import confetti from "canvas-confetti";
import {

  Phone,

  MessageCircle,

  Globe,

  X

} from "lucide-react";
import { loadRazorpay } from "@/lib/loadRazorpay";

const Feature = ({ text, dark }) => (
<div className={`flex items-center gap-3 text-sm md:text-base lg:text-[15px] ${dark ? "text-white/90" : "text-gray-700"}`}>
    <CheckCircle size={18} className={dark ? "text-white" : "text-blue-600"} />
    <span>{text}</span>
  </div>
);

const Card = ({ children, dark, className = "" }) => (
  <div
    className={`
      p-7 rounded-2xl flex flex-col h-full transition
      ${dark
        ? "bg-gradient-to-br from-blue-700 to-indigo-800 text-white shadow-2xl"
        : "bg-white border border-gray-200 hover:shadow-xl"
      }
      ${className}
    `}
  >
    {children}
  </div>
);





const PackagesPage = () => {
  const [activeTab, setActiveTab] = useState("agent");
   const [selected, setSelected] = useState("75");

   const [

  paymentSuccess,

  setPaymentSuccess

] = useState(false);

const playSuccessSound =
  () => {

    const audio =
      new Audio(
        "https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3"
      );

    audio.volume = 0.7;

    audio.play();
  };

   const [
  loadingPlanId,
  setLoadingPlanId
] = useState(null);

   const [

  paymentProcessing,

  setPaymentProcessing

] = useState(false);

const [
  builderModalOpen,
  setBuilderModalOpen
] = useState(false);


const handleBuilderContact =
  () => {

  setBuilderModalOpen(
    true
  );
};

const { user } = useUser();

const [

  billingModalOpen,

  setBillingModalOpen

] = useState(false);

const [

  selectedBillingPlan,

  setSelectedBillingPlan

] = useState(null);

const [

  billingForm,

  setBillingForm

] = useState({

  billingName: "",

  billingAddress: "",

  city: "",

  state: "",

  pincode: "",

  gstNumber: "",
});



const handlePayment =
  async (

    plan,

    billingDetails
  ) => {

  // ✅ LOGIN CHECK

  if (!user) {

    alert(
      "Please login first"
    );

    return;
  }

  // ✅ BILLING VALIDATION

  if (

    !billingDetails
      ?.billingName ||

    !billingDetails
      ?.billingAddress ||

    !billingDetails
      ?.city ||

    !billingDetails
      ?.state ||

    !billingDetails
      ?.pincode
  ) {

    alert(
      "Please fill all billing details"
    );

    return;
  }

  try {

    // ✅ START LOADING

    setLoadingPlanId(
      plan.id
    );

    setPaymentProcessing(
      true
    );

    // ✅ PLAN VALIDATION

    if (

      !plan?.price_paise ||

      !plan?.db_plan_id
    ) {

      alert(
        "Invalid plan configuration"
      );

      setLoadingPlanId(
        null
      );

      setPaymentProcessing(
        false
      );

      return;
    }

    // ======================
    // CREATE ORDER
    // ======================

    const orderRes =
      await fetch(

        "https://kcwvbrzhvttmzjqgaqiz.supabase.co/functions/v1/create-razorpay-order",

        {
          method: "POST",

          headers: {

            "Content-Type":
              "application/json",
          },

          body:
            JSON.stringify({

              amount:
                plan.price_paise,

              planName:
                plan.name,

              planId:
                plan.db_plan_id,

              userId:
                user.id,

              billingDetails,
            }),
        }
      );

    const orderData =
      await orderRes.json();

    if (
      !orderData.success
    ) {

      alert(

        orderData.error ||

        "Failed to create order"
      );

      setLoadingPlanId(
        null
      );

      setPaymentProcessing(
        false
      );

      return;
    }

    const order =
      orderData.order;

    // ======================
    // RAZORPAY OPTIONS
    // ======================

    const options = {

      key:
        process.env.NEXT_PUBLIC_RAZORPAY_KEY,

      amount:
        order.amount,

      currency:
        order.currency,

      order_id:
        order.id,

      name:
        "PlotPatta",

      description:
        plan.name,

      image:
        "https://plotpatta.com/logo.png",

      prefill: {

        name:

          billingDetails
            ?.billingName ||

          user?.fullName ||

          "",

        email:

          user
            ?.primaryEmailAddress
            ?.emailAddress ||

          "",
      },

      notes: {

        plan_name:
          plan.name,

        billing_name:
          billingDetails
            ?.billingName ||

          "",

        gst_number:
          billingDetails
            ?.gstNumber ||

          "",
      },

      modal: {

        ondismiss:
          function () {

            setLoadingPlanId(
              null
            );

            setPaymentProcessing(
              false
            );
          },
      },

      // ======================
      // PAYMENT SUCCESS
      // ======================

      handler:
        async function (
          response
        ) {

          try {

            const verifyRes =
              await fetch(

                "https://kcwvbrzhvttmzjqgaqiz.supabase.co/functions/v1/verify-razorpay-payment",

                {
                  method: "POST",

                  headers: {

                    "Content-Type":
                      "application/json",
                  },

                  body:
                    JSON.stringify({

                      razorpay_order_id:

                        response
                          .razorpay_order_id,

                      razorpay_payment_id:

                        response
                          .razorpay_payment_id,

                      razorpay_signature:

                        response
                          .razorpay_signature,

                      planId:
                        plan.db_plan_id,

                      userId:
                        user.id,

                      billingDetails,
                    }),
                }
              );

            const verifyData =
              await verifyRes.json();

        if (
  verifyData.success
) {

  setPaymentProcessing(
    false
  );

  // 🔊 SUCCESS SOUND

  const audio =
    new Audio(
      "https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3"
    );

  audio.volume = 0.9;

  audio.play();

  // 🎉 CONFETTI

  confetti({

    particleCount: 180,

    spread: 100,

    origin: {
      y: 0.6,
    },
  });

  // ✅ SUCCESS MODAL

  setPaymentSuccess(
    true
  );

  // 🚀 REDIRECT

  setTimeout(() => {

    window.location.href =
      "/dashboard?tab=subscription";

  }, 4000);
} else {

              setPaymentProcessing(
                false
              );

              alert(

                verifyData.error ||

                "Payment verification failed"
              );
            }

          } catch (err) {

            console.error(
              err
            );

            setPaymentProcessing(
              false
            );

            alert(
              "Verification failed"
            );

          } finally {

            setLoadingPlanId(
              null
            );
          }
        },

      theme: {

        color:
          "#2563eb",
      },
    };

    // ======================
    // OPEN RAZORPAY
    // ======================
const razorpayLoaded = await loadRazorpay();

if (!razorpayLoaded) {
  alert("Failed to load Razorpay");
  return;
}

    const razorpay =
      new window.Razorpay(
        options
      );

    // ======================
    // PAYMENT FAILED
    // ======================

    razorpay.on(

      "payment.failed",

      function (
        response
      ) {

        console.error(
          response.error
        );

        setPaymentProcessing(
          false
        );

        alert(

          response.error
            ?.description ||

          "Payment Failed"
        );

        setLoadingPlanId(
          null
        );
      }
    );

    razorpay.open();

  } catch (err) {

    console.error(
      err
    );

    setPaymentProcessing(
      false
    );

    alert(
      "Something went wrong"
    );

    setLoadingPlanId(
      null
    );
  }
};



const plans = [

  {
    id: "50",

    db_plan_id:
      "003412a7-d6e7-4424-aeb5-2853113ea95d",

    name:
      "Basic Agent - Starter",

    title:
      "Starter",

    listings:
      "50 Listings",

    details:
      "125 Leads • 2 Creatives",

    price:
      "₹35K",

    // 35000 + 18% GST = 41300
    price_paise:
      4130000,
  },

  {
    id: "75",

    db_plan_id:
      "6c64d956-3500-4e3b-8a0a-464dbef5c114",

    name:
      "Basic Agent - Growth",

    title:
      "Growth",

    listings:
      "75 Listings",

    details:
      "175 Leads • 1 Reel",

    price:
      "₹45K",

    // 45000 + 18% GST = 53100
    price_paise:
      5310000,

    popular: true,
  },

  {
    id: "100",

    db_plan_id:
      "e19c0e08-4e1e-4160-9f52-4e99cd3d5a1b",

    name:
      "Basic Agent - Pro",

    title:
      "Pro",

    listings:
      "100 Listings",

    details:
      "250 Leads • Max Exposure",

    price:
      "₹65K",

    // 65000 + 18% GST = 7670000
    price_paise:
      7670000,
  },
];

const preferredAgentPlan =   {
    id: "preferred-agent",

    db_plan_id:
      "f1d7fc3b-7cd0-48a8-aec9-7139d34fd553",

    name:
      "Preferred Agent",

    title:
      "Preferred Agent",

    listings:
      "35 Listings",

    details:
      "250 High Intent Leads • SMS Campaign • 2 Creatives + 1 Reel",

    price:
      "₹45K",

  price_paise:
    5310000,
  };

    const TopAgentPlan ={
    id: "top-agent",

    db_plan_id:
      "949618d4-6711-4fb8-9046-846de47a5903",

    name:
      "Top Agent",

    title:
      "Top Agent",

    listings:
      "35 Active Listings",

    details:
      "200 Premium Leads • Microsite • SMS Campaign • 2 Creatives + 1 Reel",

    price:
      "₹55K",

    price_paise:
      6490000,
  };

  const activePlan = plans.find((p) => p.id === selected);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white px-4 pt-24 pb-12 mt-0">

<div className="
  max-w-7xl
  mx-auto
  mb-10
  rounded-2xl
  bg-blue-50
  border
  border-blue-100
  p-5
  text-center
">

  <p className="
    text-blue-700
    font-medium
  ">

    Every PlotPatta account
    includes free Starter access
    with basic listings and lead support.

  </p>

</div>
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-semibold text-gray-900">Premium Packages</h2>
        <p className="text-gray-500 mt-2">
          Grow faster with high-quality leads & visibility
        </p>
      </div>


      {/* Toggle */}
      <div className="flex justify-center mb-12">
        <div className="bg-gray-100 p-1 rounded-full flex">
          {["agent", "builder"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-full text-sm font-medium ${
                activeTab === tab
                  ? "bg-white shadow text-blue-600"
                  : "text-gray-500"
              }`}
            >
              {tab === "agent" ? "Agent" : "Builder"}
            </button>
          ))}
        </div>
      </div>

      {/* ================= AGENT ================= */}
      {activeTab === "agent" && (
        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">

  <Card className="relative overflow-hidden border border-blue-100 shadow-xl rounded-[32px] bg-white p-7">

  {/* TOP GLOW */}

  <div className="
    absolute
    top-0
    right-0
    w-40
    h-40
    bg-blue-100/40
    blur-3xl
    rounded-full
    pointer-events-none
  " />

  {/* HEADER */}

  <div className="relative">

    <div className="flex items-start justify-between">

      <div>

        <h3 className="text-2xl font-semibold text-gray-900">

          Basic Agent

        </h3>

        <p className="
          inline-flex
          items-center
          gap-2
          text-sm
          mt-3
          font-semibold
          tracking-wide
          bg-gradient-to-r
          from-blue-600
          to-indigo-600
          text-white
          px-4
          py-2
          rounded-full
          shadow-md
        ">

          🚀 6 Months Plan

        </p>

      </div>

      {/* BADGE */}

      <div className="
        rounded-2xl
        bg-blue-50
        px-3
        py-2
        text-right
      ">

        <p className="text-xs text-gray-500">

          Starting From

        </p>

        <p className="text-lg font-semibold text-blue-700">

          ₹35K

        </p>

      </div>

    </div>

    {/* PRICE */}

    <div className="mt-7">

      <div className="flex items-end gap-3">

        <p className="text-5xl font-semibold tracking-tight text-blue-600">

          {activePlan.price}

        </p>

        <span
          className="
            mb-2
            inline-flex
            items-center
            gap-1.5
            rounded-full
            border
            border-amber-200
            bg-gradient-to-r
            from-amber-50
            to-yellow-50
            px-3
            py-1
            text-xs
            font-semibold
            text-amber-700
            shadow-sm
          "
        >

          ✦ +18% GST

        </span>

      </div>

      <p className="text-sm text-gray-500 mt-2">

        Premium lead generation & branding package

      </p>

    </div>

  </div>

  {/* PLANS */}

  <div className="space-y-4 mt-8">

  {plans.map((plan) => (

    <div
      key={plan.id}
      onClick={() =>
        setSelected(
          plan.id
        )
      }
      className={`
        relative
        group
        cursor-pointer
        overflow-hidden
        rounded-[24px]
        border
        p-5
        transition-all
        duration-300

        ${
          selected ===
          plan.id

            ? `
              border-blue-500
              bg-gradient-to-br
              from-blue-50
              via-white
              to-indigo-50
              shadow-[0_12px_30px_rgba(37,99,235,0.15)]
              scale-[1.02]
            `

            : `
              border-gray-200
              bg-white
              hover:border-blue-300
              hover:shadow-lg
              hover:-translate-y-1
            `
        }
      `}
    >

      {/* ACTIVE GLOW */}

      {
        selected ===
        plan.id && (

          <div className="
            absolute
            inset-0
            bg-gradient-to-r
            from-blue-500/5
            to-indigo-500/5
            pointer-events-none
          " />
        )
      }

      {/* TOP BADGES */}

      <div className="
        relative
        flex
        items-start
        justify-between
        gap-4
      ">

        {/* LEFT */}

        <div className="flex-1">

          <div className="
            flex
            items-center
            flex-wrap
            gap-2
          ">

            <p className="text-xl font-semibold text-gray-900">

              {plan.title}

            </p>

            {plan.popular && (

              <span className="
                inline-flex
                items-center
                gap-1
                rounded-full
                bg-gradient-to-r
                from-orange-500
                to-pink-500
                px-3
                py-1
                text-[11px]
                font-semibold
                text-white
                shadow-md
              ">

                🔥 Most Popular

              </span>
            )}

          </div>

          {/* LISTINGS */}

        {/* LISTINGS */}

<div className="
  mt-4
  flex
  flex-wrap
  gap-2
">

  <span className={`
    inline-flex
    items-center
    gap-2
    rounded-full
    px-4
    py-2
    text-xs
    font-semibold
    transition-all
    duration-300

    ${
      selected ===
      plan.id

        ? `
          bg-gradient-to-r
          from-blue-600
          to-indigo-600
          text-white
          shadow-md
        `

        : `
          bg-blue-50
          text-blue-700
        `
    }
  `}>

    <span className="text-sm">

      🏘️

    </span>

    {plan.listings}

  </span>

</div>

{/* DETAILS */}

<div className={`
  mt-4
  rounded-2xl
  border
  px-4
  py-3
  transition-all
  duration-300

  ${
    selected ===
    plan.id

      ? `
        border-blue-200
        bg-gradient-to-br
        from-blue-50
        to-indigo-50
        shadow-sm
      `

      : `
        border-gray-100
        bg-gray-50
      `
  }
`}>

  <div className="
    flex
    items-start
    gap-3
  ">


    <div>

      <p className={`
        text-sm
        font-semibold
        leading-relaxed

        ${
          selected ===
          plan.id

            ? `
              text-blue-900
            `

            : `
              text-gray-700
            `
        }
      `}>

        {plan.details}

      </p>

    </div>

  </div>

</div>

        </div>

        {/* RIGHT */}

        <div className="
          text-right
          min-w-fit
        ">

          <div className="
            rounded-2xl
            bg-white
            border
            border-blue-100
            px-4
            py-3
            shadow-sm
          ">

            <p className="
              text-2xl
              font-semibold
              tracking-tight
              text-blue-600
            ">

              {plan.price}

            </p>

            <p className="
              text-[11px]
              font-medium
              text-gray-400
              mt-1
            ">

              +18% GST

            </p>

          </div>

          {/* ACTIVE INDICATOR */}

          <div className="mt-3 flex justify-end">

            <div className={`
              w-6
              h-6
              rounded-full
              border-2
              flex
              items-center
              justify-center
              transition-all

              ${
                selected ===
                plan.id

                  ? `
                    border-blue-600
                    bg-blue-600
                    scale-110
                  `

                  : `
                    border-gray-300
                    bg-white
                  `
              }
            `}>

              {
                selected ===
                plan.id && (

                  <span className="
                    text-white
                    text-xs
                    font-semibold
                  ">

                    ✓

                  </span>
                )
              }

            </div>

          </div>

        </div>

      </div>

    </div>
  ))}

</div>

  {/* CTA */}

  <button

    onClick={() => {

      setSelectedBillingPlan(
        activePlan
      );

      setBillingModalOpen(
        true
      );
    }}

    disabled={
      loadingPlanId !== null
    }

    className="
      group
      relative
      mt-8
      w-full
      overflow-hidden
      rounded-2xl
      bg-gradient-to-r
      from-blue-600
      via-blue-700
      to-indigo-700
      px-5
      py-4
      text-white
      shadow-lg
      transition-all
      duration-300
      hover:-translate-y-1
      hover:shadow-[0_12px_30px_rgba(37,99,235,0.35)]
      active:scale-[0.98]
      disabled:opacity-60
      disabled:cursor-not-allowed
    "
  >

    {/* SHINE */}

    <div className="
      absolute
      inset-0
      opacity-0
      group-hover:opacity-100
      transition
      bg-gradient-to-r
      from-transparent
      via-white/10
      to-transparent
    " />

    {/* CONTENT */}

    <div className="
      relative
      flex
      items-center
      justify-center
      gap-3
    ">

      <div className="
        w-10
        h-10
        rounded-xl
        bg-white/15
        flex
        items-center
        justify-center
        backdrop-blur-sm
      ">

        🚀

      </div>

      <div className="text-left">

        <p className="text-base font-semibold leading-none">

          {
            loadingPlanId ===
            activePlan.id

              ? "Please Wait..."

              : `Get Started (${activePlan.title})`
          }

        </p>

      </div>

    </div>

  </button>

</Card>

       <Card className="relative overflow-hidden border border-blue-100 shadow-xl rounded-[32px] bg-white p-7">

  {/* TOP GLOW */}

  <div className="
    absolute
    top-0
    right-0
    w-40
    h-40
    bg-blue-100/40
    blur-3xl
    rounded-full
    pointer-events-none
  " />

  {/* HEADER */}

  <div className="relative">

    <div className="flex items-start justify-between">

      <div>

        <h3 className="text-2xl font-semibold text-blue-700">

          Preferred Agent

        </h3>

        <p className="
          inline-flex
          items-center
          gap-2
          text-sm
          mt-3
          font-semibold
          tracking-wide
          bg-gradient-to-r
          from-blue-600
          to-indigo-600
          text-white
          px-4
          py-2
          rounded-full
          shadow-md
        ">

          ⭐ 6 Months Plan

        </p>

      </div>

      {/* BADGE */}

      <div className="
        rounded-2xl
        bg-blue-50
        px-3
        py-2
        text-right
      ">

        <p className="text-xs text-gray-500">

          Premium

        </p>

        <p className="text-lg font-semibold text-blue-700">

          250 Leads

        </p>

      </div>

    </div>

    {/* PRICE */}

    <div className="mt-7">

      <div className="flex items-end gap-3 flex-wrap">

        <p className="text-5xl font-semibold tracking-tight text-blue-600">

          ₹45,000

        </p>

        <span
          className="
            mb-2
            inline-flex
            items-center
            gap-1.5
            rounded-full
            border
            border-amber-200
            bg-gradient-to-r
            from-amber-50
            to-yellow-50
            px-3
            py-1
            text-xs
            font-semibold
            text-amber-700
            shadow-sm
          "
        >

          ✦ +18% GST Extra

        </span>

      </div>

      <p className="text-sm text-gray-500 mt-2">

        High-intent lead generation with branding & visibility

      </p>

    </div>

  </div>

  {/* FEATURES */}

  <div className="mt-8 space-y-4">

    <div className="
      flex
      items-center
      justify-between
      rounded-2xl
      border
      border-gray-100
      bg-gray-50
      px-4
      py-3
    ">

      <div>

        <p className="font-semibold text-gray-900">

          35 Listings

        </p>

        <p className="text-xs text-gray-500 mt-1">

          Active property inventory

        </p>

      </div>

      <span className="text-2xl">
        🏘️
      </span>

    </div>

     <div className="
      flex
      items-center
      justify-between
      rounded-2xl
      border
      border-gray-100
      bg-gray-50
      px-4
      py-3
    ">

      <div>

        <p className="font-semibold text-gray-900">

          Relisting Support

        </p>

        <p className="text-xs text-gray-500 mt-1">

          Priority relisting assistance

        </p>

      </div>

      <span className="text-2xl">
        🏘️
      </span>

    </div>

    <div className="
      flex
      items-center
      justify-between
      rounded-2xl
      border
      border-gray-100
      bg-gray-50
      px-4
      py-3
    ">

      <div>

        <p className="font-semibold text-gray-900">

          250 High Intent Leads

        </p>

        <p className="text-xs text-gray-500 mt-1">

          Qualified buyer enquiries

        </p>

      </div>

      <span className="text-2xl">
        🎯
      </span>

    </div>

    <div className="
      flex
      items-center
      justify-between
      rounded-2xl
      border
      border-gray-100
      bg-gray-50
      px-4
      py-3
    ">

      <div>

        <p className="font-semibold text-gray-900">

          City Page Visibility

        </p>

        <p className="text-xs text-gray-500 mt-1">

          Better local exposure

        </p>

      </div>

      <span className="text-2xl">
        📍
      </span>

    </div>

    <div className="
      flex
      items-center
      justify-between
      rounded-2xl
      border
      border-gray-100
      bg-gray-50
      px-4
      py-3
    ">

      <div>

        <p className="font-semibold text-gray-900">

          SMS Campaigns

        </p>

        <p className="text-xs text-gray-500 mt-1">

          Marketing outreach included

        </p>

      </div>

      <span className="text-2xl">
        📲
      </span>

    </div>
<div className="grid grid-cols-2 gap-3">

  {/* CREATIVES */}

  <div className="
    rounded-2xl
    border
    border-gray-100
    bg-gray-50
    px-4
    py-4
  ">

    <div className="
      flex
      h-12
      w-12
      items-center
      justify-center
      rounded-2xl
      bg-pink-100
      text-2xl
    ">

      🎨

    </div>

    <p className="
      mt-4
      font-semibold
      text-gray-900
    ">

      2 Static Creatives

    </p>

    <p className="
      text-xs
      text-gray-500
      mt-1
      leading-relaxed
    ">

      Professional promotional designs

    </p>

  </div>

  {/* REEL */}

  <div className="
    rounded-2xl
    border
    border-gray-100
    bg-gray-50
    px-4
    py-4
  ">

    <div className="
      flex
      h-12
      w-12
      items-center
      justify-center
      rounded-2xl
      bg-blue-100
      text-2xl
    ">

      🎬

    </div>

    <p className="
      mt-4
      font-semibold
      text-gray-900
    ">

      1 Reel

    </p>

    <p className="
      text-xs
      text-gray-500
      mt-1
      leading-relaxed
    ">

      Short-form social media content

    </p>

  </div>

</div>
  </div>

  {/* CTA */}

  <button

    onClick={() => {

      setSelectedBillingPlan(
        preferredAgentPlan
      );

      setBillingModalOpen(
        true
      );
    }}

    disabled={
      loadingPlanId !== null
    }

    className="
      group
      relative
      mt-8
      w-full
      overflow-hidden
      rounded-2xl
      bg-gradient-to-r
      from-blue-600
      via-blue-700
      to-indigo-700
      px-5
      py-4
      text-white
      shadow-lg
      transition-all
      duration-300
      hover:-translate-y-1
      hover:shadow-[0_12px_30px_rgba(37,99,235,0.35)]
      active:scale-[0.98]
      disabled:opacity-60
      disabled:cursor-not-allowed
    "
  >

    {/* SHINE */}

    <div className="
      absolute
      inset-0
      opacity-0
      group-hover:opacity-100
      transition
      bg-gradient-to-r
      from-transparent
      via-white/10
      to-transparent
    " />

    {/* CONTENT */}

    <div className="
      relative
      flex
      items-center
      justify-center
      gap-3
    ">

      <div className="
        w-10
        h-10
        rounded-xl
        bg-white/15
        flex
        items-center
        justify-center
        backdrop-blur-sm
      ">

        🚀

      </div>

      <div className="text-left">

        <p className="text-base font-semibold leading-none">

          {
            loadingPlanId ===
            preferredAgentPlan.id

              ? "Please Wait..."

              : `Get Started`
          }

        </p>

      </div>

    </div>

  </button>

</Card>

         <Card dark className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#0F172A] via-[#111827] to-[#1E293B] border border-blue-500/20 shadow-[0_20px_80px_rgba(37,99,235,0.25)] p-7 text-white">

  {/* GLOW EFFECTS */}

  <div className="
    absolute
    -top-10
    -right-10
    w-52
    h-52
    rounded-full
    bg-blue-500/20
    blur-3xl
    pointer-events-none
  " />

  <div className="
    absolute
    bottom-0
    left-0
    w-40
    h-40
    rounded-full
    bg-indigo-500/10
    blur-3xl
    pointer-events-none
  " />

  {/* PREMIUM TAG */}

  <div className="
    absolute
    top-5
    right-5
    rounded-full
    bg-gradient-to-r
    from-amber-400
    to-yellow-500
    px-4
    py-1.5
    text-xs
    font-semibold
    text-black
    shadow-lg
  ">

    👑 PREMIUM

  </div>

  {/* HEADER */}

  <div className="relative">

    <div className="flex items-start justify-between">

      <div>

        <h3 className="text-3xl font-semibold tracking-tight">

          Top Agent

        </h3>

        <p className="
          inline-flex
          items-center
          gap-2
          text-sm
          mt-4
          font-semibold
          tracking-wide
          bg-white/10
          backdrop-blur-md
          text-white
          px-4
          py-2
          rounded-full
          border
          border-white/10
        ">

          🚀 6 Months Plan

        </p>

      </div>

    </div>

    {/* PRICE */}

    <div className="mt-8">

      <div className="flex items-end gap-3 flex-wrap">

        <p className="text-5xl font-semibold tracking-tight text-white">

          ₹55K

        </p>

        <span
          className="
            mb-2
            inline-flex
            items-center
            gap-1.5
            rounded-full
            border
            border-amber-300/30
            bg-amber-400/10
            backdrop-blur-md
            px-3
            py-1
            text-xs
            font-semibold
            text-amber-300
          "
        >

          ✦ +18% GST Extra

        </span>

      </div>

      <p className="text-sm text-blue-100/80 mt-3 leading-relaxed max-w-sm">

        Elite branding & lead generation package
        for high-performing real estate agents.

      </p>

    </div>

  </div>

  {/* FEATURES */}

  <div className="mt-8 space-y-4">

    {[
      {
        icon: "🎯",
        title: "200 Premium Leads",
        desc: "High-quality buyer enquiries",
      },
      {
        icon: "🏘️",
        title: "35 Active Listings",
        desc: "Maximum active inventory",
      },
      {
        icon: "🔄",
        title: "Relisting Support",
        desc: "Priority relisting assistance",
      },
      {
        icon: "🎬",
        title: "2 Creatives + 1 Reel",
        desc: "Professional social branding",
      },
      {
        icon: "🌐",
        title: "Micro Site Access",
        desc: "Dedicated digital presence",
      },
      {
        icon: "🏆",
        title: "Top City Ranking",
        desc: "Premium city-wide visibility",
      },
      {
        icon: "📲",
        title: "SMS Campaigns",
        desc: "Targeted marketing outreach",
      },
    ].map((item, index) => (

      <div
        key={index}
        className="
          flex
          items-center
          justify-between
          rounded-2xl
          border
          border-white/10
          bg-white/5
          backdrop-blur-md
          px-4
          py-3
          transition-all
          duration-300
          hover:bg-white/10
        "
      >

        <div>

          <p className="font-semibold text-white">

            {item.title}

          </p>

          <p className="text-xs text-blue-100/70 mt-1">

            {item.desc}

          </p>

        </div>

        <span className="text-2xl">

          {item.icon}

        </span>

      </div>
    ))}

  </div>

  {/* CTA */}

  <button

    onClick={() => {

      setSelectedBillingPlan(
        TopAgentPlan
      );

      setBillingModalOpen(
        true
      );
    }}

    disabled={
      loadingPlanId !== null
    }

    className="
      group
      relative
      mt-8
      w-full
      overflow-hidden
      rounded-2xl
      bg-gradient-to-r
      from-amber-400
      via-yellow-500
      to-amber-500
      px-5
      py-4
      text-black
      shadow-[0_12px_30px_rgba(251,191,36,0.35)]
      transition-all
      duration-300
      hover:-translate-y-1
      hover:shadow-[0_18px_40px_rgba(251,191,36,0.45)]
      active:scale-[0.98]
      disabled:opacity-60
      disabled:cursor-not-allowed
    "
  >

    {/* SHINE */}

    <div className="
      absolute
      inset-0
      opacity-0
      group-hover:opacity-100
      transition
      bg-gradient-to-r
      from-transparent
      via-white/20
      to-transparent
    " />

    {/* CONTENT */}

    <div className="
      relative
      flex
      items-center
      justify-center
      gap-3
    ">

      <div className="
        w-10
        h-10
        rounded-xl
        bg-black/10
        flex
        items-center
        justify-center
        backdrop-blur-sm
      ">

        👑

      </div>

      <div className="text-left">

        <p className="text-base font-semibold leading-none">

          {
            loadingPlanId ===
            TopAgentPlan.id

              ? "Please Wait..."

              : `Get Started (${TopAgentPlan.title})`
          }

        </p>

        <p className="text-xs text-black/70 mt-1">

          Premium onboarding & GST invoice included

        </p>

      </div>

    </div>

  </button>

</Card>

        </div>
      )}

      {/* ================= BUILDER ================= */}
      {activeTab === "builder" && (
        <div className="max-w-6xl mx-auto space-y-16">
          

          {/* 🔹 TOP BANNER */}
    <div>
       <h2 className="text-xl font-semibold mb-6">Builder Growth Plans for Plot Projects</h2>
  <div className="grid md:grid-cols-2 gap-8">

    {/* 🔹 15 Days */}
  {/* 🔥 15 DAYS PLAN */}

<Card className="relative overflow-hidden border border-blue-100 bg-white rounded-[32px] shadow-xl p-7">

  {/* GLOW */}

  <div className="
    absolute
    top-0
    right-0
    w-40
    h-40
    bg-blue-100/40
    blur-3xl
    rounded-full
    pointer-events-none
  " />

  {/* HEADER */}

  <div className="relative">

    <div className="flex items-start justify-between gap-4">

      <div>

        <h3 className="text-2xl font-semibold text-gray-900">

          Top Banner Promotion

        </h3>

        <span className="
          inline-flex
          items-center
          gap-2
          mt-4
          rounded-full
          bg-blue-100
          px-4
          py-2
          text-sm
          font-semibold
          text-blue-700
        ">

          🚀 15 Days Plan

        </span>

      </div>

      <div className="
        rounded-2xl
        bg-blue-50
        px-4
        py-3
        text-right
      ">

        <p className="text-xs text-gray-500">

          Starter Reach

        </p>

        <p className="text-lg font-semibold text-blue-700">

          125 Leads

        </p>

      </div>

    </div>

    {/* PRICE */}

    <div className="mt-7 flex items-end gap-3 flex-wrap">

      <p className="text-5xl font-semibold tracking-tight text-gray-900">

        ₹55K

      </p>

      <span className="
        mb-2
        inline-flex
        items-center
        gap-1.5
        rounded-full
        border
        border-amber-200
        bg-gradient-to-r
        from-amber-50
        to-yellow-50
        px-3
        py-1
        text-xs
        font-semibold
        text-amber-700
      ">

        ✦ +18% GST Extra

      </span>

    </div>

  </div>

  {/* FEATURES */}

  <div className="mt-8 grid grid-cols-2 gap-3">

    <div className="rounded-2xl bg-gray-50 border border-gray-100 p-4">

      <div className="text-2xl">
        🎯
      </div>

      <p className="mt-3 font-semibold text-gray-900">

        125 Leads

      </p>

      <p className="text-xs text-gray-500 mt-1">

        High intent enquiries

      </p>

    </div>

    <div className="rounded-2xl bg-gray-50 border border-gray-100 p-4">

      <div className="text-2xl">
        🌐
      </div>

      <p className="mt-3 font-semibold text-gray-900">

        Micro Site

      </p>

      <p className="text-xs text-gray-500 mt-1">

        Dedicated landing page

      </p>

    </div>

    <div className="rounded-2xl bg-gray-50 border border-gray-100 p-4">

      <div className="text-2xl">
        🎨
      </div>

      <p className="mt-3 font-semibold text-gray-900">

        2 Creatives

      </p>

      <p className="text-xs text-gray-500 mt-1">

        Promotional designs

      </p>

    </div>

    <div className="rounded-2xl bg-gray-50 border border-gray-100 p-4">

      <div className="text-2xl">
        📲
      </div>

      <p className="mt-3 font-semibold text-gray-900">

        SMS Campaign

      </p>

      <p className="text-xs text-gray-500 mt-1">

        Marketing outreach

      </p>

    </div>

  </div>

  {/* CTA */}

  <button

    onClick={
      handleBuilderContact
    }

    className="
      group
      relative
      mt-8
      w-full
      overflow-hidden
      rounded-2xl
      bg-gradient-to-r
      from-blue-600
      via-blue-700
      to-indigo-700
      px-5
      py-4
      text-white
      shadow-lg
      transition-all
      duration-300
      hover:-translate-y-1
      hover:shadow-[0_12px_30px_rgba(37,99,235,0.35)]
    "
  >

    <div className="
      relative
      flex
      items-center
      justify-between
    ">

      <div className="
        flex
        items-center
        gap-4
      ">

        <div className="
          w-12
          h-12
          rounded-2xl
          bg-white/15
          flex
          items-center
          justify-center
          text-2xl
        ">

          🏙️

        </div>

        <div className="text-left">

          <p className="text-lg font-semibold">

            City Top Banner

          </p>

          <p className="text-xs text-blue-100 mt-1">

            Maximum visibility for projects

          </p>

        </div>

      </div>

      <div className="
        rounded-xl
        bg-white
        px-4
        py-2
        text-sm
        font-semibold
        text-blue-700
      ">

        Enquire Now

      </div>

    </div>

  </button>

</Card>

    {/* 🔥 30 Days (Highlight) */}
  <Card className="relative overflow-hidden rounded-[32px] border border-blue-200 bg-gradient-to-br from-white via-blue-50 to-indigo-50 shadow-[0_20px_60px_rgba(37,99,235,0.12)] p-7">

  {/* PREMIUM GLOW */}

  <div className="
    absolute
    top-0
    right-0
    w-48
    h-48
    rounded-full
    bg-blue-200/30
    blur-3xl
    pointer-events-none
  " />

  {/* BEST VALUE BADGE */}

  <div className="
    absolute
    top-5
    right-5
    rounded-full
    bg-gradient-to-r
    from-orange-500
    to-pink-500
    px-4
    py-1.5
    text-xs
    font-semibold
    text-white
    shadow-lg
  ">

    🔥 BEST VALUE

  </div>

  {/* HEADER */}

  <div className="relative">

    <h3 className="
      text-2xl
      font-semibold
      tracking-tight
      text-gray-900
    ">

      Top Banner Promotion

    </h3>

    <span className="
      inline-flex
      items-center
      gap-2
      mt-4
      rounded-full
      bg-gradient-to-r
      from-blue-600
      to-indigo-600
      px-4
      py-2
      text-sm
      font-semibold
      text-white
      shadow-md
    ">

      🚀 30 Days Plan

    </span>

    {/* PRICE */}

    <div className="
      mt-7
      flex
      items-end
      gap-3
      flex-wrap
    ">

      <p className="
        text-5xl
        font-semibold
        tracking-tight
        text-blue-700
      ">

        ₹85K

      </p>

      <span className="
        mb-2
        inline-flex
        items-center
        gap-1.5
        rounded-full
        border
        border-amber-200
        bg-gradient-to-r
        from-amber-50
        to-yellow-50
        px-3
        py-1
        text-xs
        font-semibold
        text-amber-700
      ">

        ✦ +18% GST Extra

      </span>

    </div>

  </div>

  {/* FEATURES */}

  <div className="
    mt-8
    grid
    grid-cols-2
    gap-3
  ">

    {/* LEADS */}

    <div className="
      rounded-2xl
      border
      border-blue-100
      bg-white/80
      backdrop-blur-sm
      p-4
    ">

      <div className="text-2xl">

        🎯

      </div>

      <p className="
        mt-3
        font-semibold
        text-gray-900
      ">

        250 Leads

      </p>

      <p className="
        text-xs
        text-gray-500
        mt-1
      ">

        High intent buyer enquiries

      </p>

    </div>

    {/* MICROSITE */}

    <div className="
      rounded-2xl
      border
      border-blue-100
      bg-white/80
      backdrop-blur-sm
      p-4
    ">

      <div className="text-2xl">

        🌐

      </div>

      <p className="
        mt-3
        font-semibold
        text-gray-900
      ">

        Micro Site

      </p>

      <p className="
        text-xs
        text-gray-500
        mt-1
      ">

        Dedicated landing experience

      </p>

    </div>

    {/* REELS */}

    <div className="
      rounded-2xl
      border
      border-blue-100
      bg-white/80
      backdrop-blur-sm
      p-4
    ">

      <div className="text-2xl">

        🎬

      </div>

      <p className="
        mt-3
        font-semibold
        text-gray-900
      ">

        2 Promo Reels

      </p>

      <p className="
        text-xs
        text-gray-500
        mt-1
      ">

        Social media marketing content

      </p>

    </div>

    {/* BOOST */}

    <div className="
      rounded-2xl
      border
      border-blue-100
      bg-white/80
      backdrop-blur-sm
      p-4
    ">

      <div className="text-2xl">

        🚀

      </div>

      <p className="
        mt-3
        font-semibold
        text-gray-900
      ">

        Campaign Boost

      </p>

      <p className="
        text-xs
        text-gray-500
        mt-1
      ">

        Higher platform visibility

      </p>

    </div>

  </div>




  {/* CTA */}

  <button

    onClick={
      handleBuilderContact
    }

    className="
      group
      relative
      mt-8
      w-full
      overflow-hidden
      rounded-2xl
      bg-gradient-to-r
      from-blue-600
      via-blue-700
      to-indigo-700
      px-5
      py-4
      text-white
      shadow-lg
      transition-all
      duration-300
      hover:-translate-y-1
      hover:shadow-[0_12px_30px_rgba(37,99,235,0.35)]
      active:scale-[0.98]
    "
  >

    {/* SHINE */}

    <div className="
      absolute
      inset-0
      opacity-0
      group-hover:opacity-100
      transition
      bg-gradient-to-r
      from-transparent
      via-white/10
      to-transparent
    " />

    {/* CONTENT */}

    <div className="
      relative
      flex
      items-center
      justify-between
      gap-4
    ">

      <div className="
        flex
        items-center
        gap-4
      ">

        <div className="
          w-12
          h-12
          rounded-2xl
          bg-white/15
          backdrop-blur-sm
          flex
          items-center
          justify-center
          text-2xl
        ">

          🏙️

        </div>

        <div className="text-left">

          <p className="
            text-lg
            font-semibold
            leading-none
          ">

            City Top Banner

          </p>

          <p className="
            text-xs
            text-blue-100
            mt-2
          ">

            Premium homepage visibility

          </p>

        </div>

      </div>

      <div className="
        rounded-xl
        bg-white
        px-4
        py-2
        text-sm
        font-semibold
        text-blue-700
        shadow-md
        transition-all
        duration-300
        group-hover:scale-105
      ">

        Enquire Now

      </div>

    </div>

  </button>

</Card>

  </div>
</div>

          {/* 🔹 6 MONTHS PREMIUM */}
          <div>
           

            <div className="grid md:grid-cols-2 gap-8">

  <Card className="relative overflow-hidden rounded-[36px] border border-blue-200 bg-gradient-to-br from-white via-blue-50 to-indigo-50 shadow-[0_20px_70px_rgba(37,99,235,0.15)] p-7">

  {/* PREMIUM GLOW */}

  <div className="
    absolute
    -top-10
    -right-10
    w-56
    h-56
    rounded-full
    bg-blue-200/30
    blur-3xl
    pointer-events-none
  " />

  {/* TOP BADGE */}

  <div className="
    absolute
    top-5
    right-5
    rounded-full
    bg-gradient-to-r
    from-orange-500
    to-pink-500
    px-4
    py-1.5
    text-xs
    font-semibold
    text-white
    shadow-lg
  ">

    🔥 BUILDER PREMIUM

  </div>

  {/* HEADER */}

  <div className="relative">

    <h3 className="
      text-2xl
      font-semibold
      tracking-tight
      text-gray-900
    ">

      Featured Project

    </h3>

    <p className="
      text-xs
      text-blue-700
      font-semibold
      mt-3
      max-w-md
    ">

      Premium branding & high-conversion marketing
      package for large scale builder projects.

    </p>

  </div>

  {/* 6 MONTH PLAN */}

  <div className="
    relative
    mt-8
    overflow-hidden
    rounded-[28px]
    border
    border-blue-200
    bg-white/80
    backdrop-blur-sm
    p-6
    shadow-lg
  ">

    {/* ACTIVE STRIP */}

    <div className="
      absolute
      top-0
      left-0
      h-full
      w-1.5
      bg-gradient-to-b
      from-blue-600
      to-indigo-600
    " />

    {/* PLAN HEADER */}

    <div className="
      flex
      items-start
      justify-between
      gap-4
    ">

      <div>

        <span className="
          inline-flex
          items-center
          gap-2
          rounded-full
          bg-gradient-to-r
          from-blue-600
          to-indigo-600
          px-4
          py-2
          text-sm
          font-semibold
          text-white
          shadow-md
        ">

          🚀 6 Months Plan

        </span>

        <div className="
          mt-5
          flex
          items-end
          gap-3
          flex-wrap
        ">

          <p className="
            text-5xl
            font-semibold
            tracking-tight
            text-gray-900
          ">

            ₹1.75L

          </p>

          <span className="
            mb-2
            rounded-full
            border
            border-amber-200
            bg-gradient-to-r
            from-amber-50
            to-yellow-50
            px-3
            py-1
            text-xs
            font-semibold
            text-amber-700
          ">

            +18% GST

          </span>

        </div>

      </div>

      <div className="
        rounded-2xl
        bg-blue-50
        px-4
        py-3
        text-right
      ">

        <p className="
          text-xs
          text-gray-500
        ">

          Premium Reach

        </p>

        <p className="
          text-lg
          font-semibold
          text-blue-700
        ">

          250 Leads

        </p>

      </div>

    </div>

    {/* FEATURES */}

    <div className="
      mt-7
      grid
      grid-cols-2
      gap-3
    ">

      {[
        {
          icon: "🎯",
          title: "250 Genuine Leads",
        },
        {
          icon: "🎨",
          title: "4 Static Creatives",
        },
        {
          icon: "🎬",
          title: "3 Reels Marketing",
        },
        {
          icon: "🎥",
          title: "Influencer Reel",
        },
        {
          icon: "🎤",
          title: "Builder Interview",
        },
        {
          icon: "🔄",
          title: "2 Project Shuffle",
        },
        {
          icon: "🏗️",
          title: "1 Active Listing",
        },
      ].map((item, index) => (

        <div
          key={index}
          className="
            flex
            items-center
            gap-3
            rounded-2xl
            border
            border-gray-100
            bg-gray-50
            px-4
            py-3
          "
        >

          <div className="
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-2xl
            bg-white
            text-xl
            shadow-sm
          ">

            {item.icon}

          </div>

          <div>

            <p className="
              text-sm
              font-semibold
              text-gray-900
            ">

              {item.title}

            </p>

          </div>

        </div>
      ))}

    </div>

  </div>

  {/* DIVIDER */}

  <div className="
    my-8
    flex
    items-center
    gap-4
  ">

    <div className="
      h-px
      flex-1
      bg-gray-200
    " />

    <span className="
      text-xs
      font-semibold
      tracking-widest
      text-gray-400
    ">

      ALTERNATIVE PLAN

    </span>

    <div className="
      h-px
      flex-1
      bg-gray-200
    " />

  </div>

  {/* 3 MONTH PLAN */}

  <div className="
    rounded-[28px]
    border
    border-gray-200
    bg-white
    p-6
  ">

    <div className="
      flex
      items-start
      justify-between
      gap-4
    ">

      <div>

        <span className="
          inline-flex
          items-center
          gap-2
          rounded-full
          bg-blue-100
          px-4
          py-2
          text-sm
          font-semibold
          text-blue-700
        ">

          ⚡ 3 Months Plan

        </span>

        <div className="
          mt-5
          flex
          items-end
          gap-3
          flex-wrap
        ">

          <p className="
            text-4xl
            font-semibold
            tracking-tight
            text-gray-900
          ">

            ₹90K

          </p>

          <span className="
            mb-2
            rounded-full
            border
            border-amber-200
            bg-amber-50
            px-3
            py-1
            text-xs
            font-semibold
            text-amber-700
          ">

            +18% GST

          </span>

        </div>

      </div>

      <div className="
        rounded-2xl
        bg-blue-50
        px-4
        py-3
        text-right
      ">

        <p className="
          text-xs
          text-gray-500
        ">

          Estimated Reach

        </p>

        <p className="
          text-lg
          font-semibold
          text-blue-700
        ">

          125 Leads

        </p>

      </div>

    </div>

    {/* MINI FEATURES */}

    <div className="
      mt-6
      flex
      flex-wrap
      gap-2
    ">

      {[
        "🎯 125 Leads",
        "🎨 3 Creatives",
        "🎬 1 Reel",
        "🎥 Influencer Reel",
        "🎤 Builder Interview",
        "🔄 Project Shuffle",
      ].map((item, index) => (

        <div
          key={index}
          className="
            rounded-full
            bg-gray-100
            px-4
            py-2
            text-sm
            font-semibold
            text-gray-700
          "
        >

          {item}

        </div>
      ))}

    </div>

  </div>

  {/* CTA */}

  <button

    onClick={
      handleBuilderContact
    }

    className="
      group
      relative
      mt-8
      w-full
      overflow-hidden
      rounded-2xl
      bg-gradient-to-r
      from-blue-600
      via-blue-700
      to-indigo-700
      px-5
      py-4
      text-white
      shadow-lg
      transition-all
      duration-300
      hover:-translate-y-1
      hover:shadow-[0_12px_30px_rgba(37,99,235,0.35)]
      active:scale-[0.98]
    "
  >

    {/* SHINE */}

    <div className="
      absolute
      inset-0
      opacity-0
      group-hover:opacity-100
      transition
      bg-gradient-to-r
      from-transparent
      via-white/10
      to-transparent
    " />

    {/* CONTENT */}

    <div className="
      relative
      flex
      items-center
      justify-between
      gap-4
    ">

      <div className="
        flex
        items-center
        gap-4
      ">

        <div className="
          w-12
          h-12
          rounded-2xl
          bg-white/15
          backdrop-blur-sm
          flex
          items-center
          justify-center
          text-2xl
        ">

          🚀

        </div>

        <div className="text-left">

          <p className="
            text-lg
            font-semibold
            leading-none
          ">

            Featured Project

          </p>

          <p className="
            text-xs
            text-blue-100
            mt-1
          ">

            Premium builder promotion & branding

          </p>

        </div>

      </div>

      <div className="
        rounded-xl
        bg-white
        px-4
        py-2
        text-sm
        font-semibold
        text-blue-700
        shadow-md
        transition-all
        duration-300
        group-hover:scale-105
      ">

        Enquire Now

      </div>

    </div>

  </button>

</Card>

   <Card dark className="relative overflow-hidden rounded-[36px] border border-white/10 bg-gradient-to-br from-[#0B1220] via-[#111C34] to-[#1D4ED8] shadow-[0_25px_80px_rgba(29,78,216,0.35)] p-7 text-white">

  {/* GLOW EFFECTS */}

  <div className="
    absolute
    -top-16
    -right-16
    w-72
    h-72
    rounded-full
    bg-blue-400/20
    blur-3xl
    pointer-events-none
  " />

  <div className="
    absolute
    bottom-0
    left-0
    w-56
    h-56
    rounded-full
    bg-indigo-500/20
    blur-3xl
    pointer-events-none
  " />

  {/* PREMIUM TAG */}

  <div className="
    absolute
    top-5
    right-5
    rounded-full
    bg-gradient-to-r
    from-amber-400
    to-yellow-500
    px-4
    py-1.5
    text-xs
    font-semibold
    text-black
    shadow-lg
  ">

    👑 ELITE BUILDER

  </div>

  {/* HEADER */}

  <div className="relative">

    <h3 className="
      text-3xl
      font-semibold
      tracking-tight
      text-white
    ">

      City Top Project

    </h3>

    <p className="
      mt-3
      max-w-md
      text-sm
      font-medium
      leading-relaxed
      text-blue-100/80
    ">

      Highest visibility package for premium builders
      with influencer marketing, branding & lead generation.

    </p>

  </div>

  {/* 6 MONTH PLAN */}

  <div className="
    relative
    mt-8
    overflow-hidden
    rounded-[28px]
    border
    border-white/10
    bg-white/5
    backdrop-blur-xl
    p-6
  ">

    {/* ACTIVE STRIP */}

    <div className="
      absolute
      top-0
      left-0
      h-full
      w-1.5
      bg-gradient-to-b
      from-amber-400
      to-yellow-500
    " />

    {/* HEADER */}

    <div className="
      flex
      items-start
      justify-between
      gap-4
    ">

      <div>

        <span className="
          inline-flex
          items-center
          gap-2
          rounded-full
          bg-white
          px-4
          py-2
          text-sm
          font-semibold
          text-blue-700
          shadow-md
        ">

          🚀 6 Months Plan

        </span>

        <div className="
          mt-5
          flex
          items-end
          gap-3
          flex-wrap
        ">

          <p className="
            text-5xl
            font-semibold
            tracking-tight
            text-white
          ">

            ₹2.25L

          </p>

          <span className="
            mb-2
            rounded-full
            border
            border-amber-300/20
            bg-amber-400/10
            px-3
            py-1
            text-xs
            font-semibold
            text-amber-300
          ">

            ✦ +18% GST

          </span>

        </div>

      </div>

      {/* REACH */}

      <div className="
        rounded-2xl
        bg-white/10
        px-4
        py-3
        text-right
        backdrop-blur-md
      ">

        <p className="
          text-xs
          text-blue-100/70
        ">

          Premium Reach

        </p>

        <p className="
          text-lg
          font-semibold
          text-white
        ">

          450 Leads

        </p>

      </div>

    </div>

    {/* FEATURES */}

    <div className="
      mt-7
      grid
      grid-cols-2
      gap-3
    ">

      {[
        {
          icon: "🎯",
          title: "450 Genuine Leads",
        },
        {
          icon: "🎥",
          title: "2 Influencer Videos",
        },
        {
          icon: "🎤",
          title: "Builder Interview",
        },
        {
          icon: "🎬",
          title: "3 Reels Marketing",
        },
        {
          icon: "🔄",
          title: "2 Project Shuffle",
        },
        {
          icon: "🏗️",
          title: "1 Active Listing",
        },
      ].map((item, index) => (

        <div
          key={index}
          className="
            flex
            items-center
            gap-3
            rounded-2xl
            border
            border-white/10
            bg-white/5
            px-4
            py-3
            backdrop-blur-md
          "
        >

          <div className="
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-2xl
            bg-white/10
            text-xl
          ">

            {item.icon}

          </div>

          <div>

            <p className="
              text-sm
              font-semibold
              text-white
            ">

              {item.title}

            </p>

          </div>

        </div>
      ))}

    </div>

  </div>

  {/* DIVIDER */}

  <div className="
    my-8
    flex
    items-center
    gap-4
  ">

    <div className="
      h-px
      flex-1
      bg-white/10
    " />

    <span className="
      text-xs
      font-semibold
      tracking-widest
      text-blue-100/50
    ">

      ALTERNATIVE PLAN

    </span>

    <div className="
      h-px
      flex-1
      bg-white/10
    " />

  </div>

  {/* 3 MONTH PLAN */}

  <div className="
    rounded-[28px]
    border
    border-white/10
    bg-white/5
    backdrop-blur-xl
    p-6
  ">

    <div className="
      flex
      items-start
      justify-between
      gap-4
    ">

      <div>

        <span className="
          inline-flex
          items-center
          gap-2
          rounded-full
          bg-white/10
          px-4
          py-2
          text-sm
          font-semibold
          text-white
          border
          border-white/10
        ">

          ⚡ 3 Months Plan

        </span>

        <div className="
          mt-5
          flex
          items-end
          gap-3
          flex-wrap
        ">

          <p className="
            text-4xl
            font-semibold
            tracking-tight
            text-white
          ">

            ₹1.5L

          </p>

          <span className="
            mb-2
            rounded-full
            border
            border-amber-300/20
            bg-amber-400/10
            px-3
            py-1
            text-xs
            font-semibold
            text-amber-300
          ">

            +18% GST

          </span>

        </div>

      </div>

      {/* LEADS */}

      <div className="
        rounded-2xl
        bg-white/10
        px-4
        py-3
        text-right
        backdrop-blur-md
      ">

        <p className="
          text-xs
          text-blue-100/70
        ">

          Estimated Reach

        </p>

        <p className="
          text-lg
          font-semibold
          text-white
        ">

          250 Leads

        </p>

      </div>

    </div>

    {/* MINI FEATURES */}

    <div className="
      mt-6
      flex
      flex-wrap
      gap-2
    ">

      {[
        "🎯 250 Leads",
        "🎥 1 Influencer Video",
        "🎤 Builder Interview",
        "🎨 3 Creatives",
        "🔄 Project Shuffle",
        "🏗️ Active Listing",
      ].map((item, index) => (

        <div
          key={index}
          className="
            rounded-full
            border
            border-white/10
            bg-white/5
            px-4
            py-2
            text-sm
            font-semibold
            text-blue-100
            backdrop-blur-md
          "
        >

          {item}

        </div>
      ))}

    </div>

  </div>

  {/* CTA */}

  <button

    onClick={
      handleBuilderContact
    }

    disabled={
      loadingPlanId !== null
    }

    className="
      group
      relative
      mt-8
      w-full
      overflow-hidden
      rounded-2xl
      bg-white
      px-5
      py-4
      text-gray-900
      shadow-[0_12px_40px_rgba(255,255,255,0.12)]
      transition-all
      duration-300
      hover:-translate-y-1
      hover:shadow-[0_18px_50px_rgba(255,255,255,0.18)]
      active:scale-[0.98]
      disabled:opacity-60
      disabled:cursor-not-allowed
    "
  >

    {/* SHINE */}

    <div className="
      absolute
      inset-0
      opacity-0
      group-hover:opacity-100
      transition
      bg-gradient-to-r
      from-transparent
      via-blue-100/40
      to-transparent
    " />

    {/* CONTENT */}

    <div className="
      relative
      flex
      items-center
      justify-between
      gap-4
    ">

      <div className="
        flex
        items-center
        gap-4
      ">

        <div className="
          flex
          h-12
          w-12
          items-center
          justify-center
          rounded-2xl
          bg-gradient-to-br
          from-amber-400
          to-yellow-500
          text-2xl
          shadow-lg
        ">

          👑

        </div>

        <div className="text-left">

          <p className="
            text-lg
            font-semibold
            leading-none
            text-gray-900
          ">

            City Top Project

          </p>

          <p className="
            text-xs
            text-gray-500
            mt-1
          ">

            Elite builder branding & promotion

          </p>

        </div>

      </div>

      <div className="
        rounded-xl
        bg-blue-600
        px-4
        py-2
        text-sm
        font-semibold
        text-white
        shadow-md
        transition-all
        duration-300
        group-hover:bg-blue-700
        group-hover:scale-105
      ">

        Enquire Now

      </div>

    </div>

  </button>

</Card>

            </div>
          </div>

        </div>
      )}

{
  billingModalOpen && (

    <div className="fixed inset-0 z-[1000] bg-black/60 backdrop-blur-md flex items-center justify-center p-4">

      <div className="
        relative
        w-full
        max-w-2xl
        overflow-hidden
        rounded-[32px]
        border
        border-white/20
        bg-white
        shadow-[0_20px_80px_rgba(0,0,0,0.25)]
      ">

        {/* TOP GRADIENT */}

        <div className="
          absolute
          top-0
          left-0
          h-2
          w-full
          bg-gradient-to-r
          from-blue-600
          via-indigo-600
          to-cyan-500
        " />

        {/* HEADER */}

        <div className="p-7 pb-0">

          <div className="
            flex
            items-start
            justify-between
            gap-4
          ">

            <div>

              <div className="
                inline-flex
                items-center
                gap-2
                rounded-full
                bg-blue-50
                px-4
                py-2
                text-sm
                font-semibold
                text-blue-700
              ">

                🧾 GST Invoice Details

              </div>

              <h2 className="
                mt-5
                text-3xl
                font-semibold
                tracking-tight
                text-gray-900
              ">

                Billing Details

              </h2>

              <p className="
                mt-2
                text-sm
                leading-relaxed
                text-gray-500
                max-w-lg
              ">

                These details will appear on your GST invoice.
                Please ensure all information is accurate.

              </p>

            </div>

            {/* CLOSE */}

            <button
              onClick={() =>
                setBillingModalOpen(
                  false
                )
              }
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-2xl
                bg-gray-100
                text-lg
                text-gray-500
                transition
                hover:bg-gray-200
              "
            >

              ✕

            </button>

          </div>

        </div>

        {/* FORM */}

        <div className="p-7 space-y-5">

          {/* BILLING NAME */}

          <div>

            <label className="
              mb-2
              block
              text-sm
              font-semibold
              text-gray-700
            ">

              Billing Name *

            </label>

            <input
              type="text"
              required
              placeholder="Enter billing name"
              value={billingForm.billingName}
              onChange={(e) =>
                setBillingForm({

                  ...billingForm,

                  billingName:
                    e.target.value,
                })
              }
              className="
                w-full
                rounded-2xl
                border
                border-gray-200
                bg-gray-50
                px-4
                py-4
                outline-none
                transition
                focus:border-blue-500
                focus:bg-white
                focus:ring-4
                focus:ring-blue-100
              "
            />

          </div>

          {/* ADDRESS */}

          <div>

            <label className="
              mb-2
              block
              text-sm
              font-semibold
              text-gray-700
            ">

              Billing Address *

            </label>

            <textarea
              rows={4}
              required
              placeholder="Enter complete billing address"
              value={billingForm.billingAddress}
              onChange={(e) =>
                setBillingForm({

                  ...billingForm,

                  billingAddress:
                    e.target.value,
                })
              }
              className="
                w-full
                rounded-2xl
                border
                border-gray-200
                bg-gray-50
                px-4
                py-4
                outline-none
                transition
                resize-none
                focus:border-blue-500
                focus:bg-white
                focus:ring-4
                focus:ring-blue-100
              "
            />

          </div>

          {/* CITY + STATE */}

          <div className="grid grid-cols-2 gap-4">

            {/* CITY */}

            <div>

              <label className="
                mb-2
                block
                text-sm
                font-semibold
                text-gray-700
              ">

                City *

              </label>

              <input
                type="text"
                required
                placeholder="Enter city"
                value={billingForm.city}
                onChange={(e) =>
                  setBillingForm({

                    ...billingForm,

                    city:
                      e.target.value,
                  })
                }
                className="
                  w-full
                  rounded-2xl
                  border
                  border-gray-200
                  bg-gray-50
                  px-4
                  py-4
                  outline-none
                  transition
                  focus:border-blue-500
                  focus:bg-white
                  focus:ring-4
                  focus:ring-blue-100
                "
              />

            </div>

            {/* STATE */}

            <div>

              <label className="
                mb-2
                block
                text-sm
                font-semibold
                text-gray-700
              ">

                State *

              </label>

              <select
                required
                value={billingForm.state}
                onChange={(e) =>
                  setBillingForm({

                    ...billingForm,

                    state:
                      e.target.value,
                  })
                }
                className="
                  w-full
                  rounded-2xl
                  border
                  border-gray-200
                  bg-gray-50
                  px-4
                  py-4
                  outline-none
                  transition
                  focus:border-blue-500
                  focus:bg-white
                  focus:ring-4
                  focus:ring-blue-100
                "
              >

                <option value="">
                  Select State
                </option>

                {[
                  "Rajasthan",
                  "Maharashtra",
                  "Delhi",
                  "Gujarat",
                  "Karnataka",
                  "Uttar Pradesh",
                  "Madhya Pradesh",
                  "Punjab",
                  "Haryana",
                  "Tamil Nadu",
                ].map((state) => (

                  <option
                    key={state}
                    value={state}
                  >

                    {state}

                  </option>
                ))}

              </select>

            </div>

          </div>

          {/* PINCODE + GST */}

          <div className="grid grid-cols-2 gap-4">

            {/* PINCODE */}

            <div>

              <label className="
                mb-2
                block
                text-sm
                font-semibold
                text-gray-700
              ">

                Pincode *

              </label>

              <input
                type="text"
                required
                maxLength={6}
                placeholder="302001"
                value={billingForm.pincode}
                onChange={(e) => {

                  const value =
                    e.target.value.replace(
                      /\D/g,
                      ""
                    );

                  setBillingForm({

                    ...billingForm,

                    pincode:
                      value,
                  });
                }}
                className="
                  w-full
                  rounded-2xl
                  border
                  border-gray-200
                  bg-gray-50
                  px-4
                  py-4
                  outline-none
                  transition
                  focus:border-blue-500
                  focus:bg-white
                  focus:ring-4
                  focus:ring-blue-100
                "
              />

            </div>

            {/* GST */}

            <div>

              <label className="
                mb-2
                block
                text-sm
                font-semibold
                text-gray-700
              ">

                GST Number

              </label>

              <input
                type="text"
                placeholder="22AAAAA0000A1Z5"
                value={billingForm.gstNumber}
                onChange={(e) => {

                  const value =
                    e.target.value
                      .toUpperCase();

                  setBillingForm({

                    ...billingForm,

                    gstNumber:
                      value,
                  });
                }}
                className={`
                  w-full
                  rounded-2xl
                  border
                  bg-gray-50
                  px-4
                  py-4
                  uppercase
                  outline-none
                  transition

                  ${
                    billingForm.gstNumber &&
                    !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(
                      billingForm.gstNumber
                    )

                      ? `
                        border-red-400
                        focus:ring-red-100
                      `

                      : `
                        border-gray-200
                        focus:border-blue-500
                        focus:ring-blue-100
                      `
                  }
                `}
              />

              {
                billingForm.gstNumber &&
                !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(
                  billingForm.gstNumber
                ) && (

                  <p className="
                    mt-2
                    text-xs
                    font-medium
                    text-red-500
                  ">

                    Invalid GST number format

                  </p>
                )
              }

            </div>

          </div>

          {/* ACTIONS */}

          <div className="
            flex
            gap-4
            pt-4
          ">

            <button
              onClick={() =>
                setBillingModalOpen(
                  false
                )
              }
              className="
                flex-1
                rounded-2xl
                border
                border-gray-300
                bg-white
                py-4
                font-semibold
                text-gray-700
                transition
                hover:bg-gray-50
              "
            >

              Cancel

            </button>

            <button
              onClick={() => {

                const gstRegex =
                  /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;

                if (

                  !billingForm.billingName ||

                  !billingForm.billingAddress ||

                  !billingForm.city ||

                  !billingForm.state ||

                  !billingForm.pincode
                ) {

                  alert(
                    "Please fill all required fields"
                  );

                  return;
                }

                if (

                  billingForm.gstNumber &&

                  !gstRegex.test(
                    billingForm.gstNumber
                  )
                ) {

                  alert(
                    "Please enter a valid GST number"
                  );

                  return;
                }

                setBillingModalOpen(
                  false
                );

                handlePayment(

                  selectedBillingPlan,

                  billingForm
                );
              }}
              className="
                flex-1
                rounded-2xl
                bg-gradient-to-r
                from-blue-600
                to-indigo-600
                py-4
                font-semibold
                text-white
                shadow-lg
                transition-all
                duration-300
                hover:-translate-y-0.5
                hover:shadow-xl
              "
            >

              Continue Payment →

            </button>

          </div>

        </div>

      </div>

    </div>
  )
}

{
  paymentProcessing && (

    <div className="fixed inset-0 z-[999] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">

      <div className="bg-white rounded-3xl p-8 w-full max-w-md text-center shadow-2xl">

        <div className="flex justify-center">

          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />

        </div>

        <h2 className="text-2xl font-semibold text-gray-900 mt-6">

          Processing Payment

        </h2>

        <p className="text-sm text-gray-500 leading-relaxed mt-3">

          Please wait while we verify your payment
          and activate your subscription.

          <br />
          <br />

          Do not refresh, close, or go back from this page.

        </p>

        <div className="mt-6 inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full text-sm font-medium">

          🔒 Secure Payment Verification

        </div>

      </div>

    </div>
  )
}

{
  paymentSuccess && (

    <div className="fixed inset-0 z-[1000] bg-black/60 backdrop-blur-md flex items-center justify-center p-4 overflow-hidden">

      {/* FLOATING EMOJIS */}

      <div className="absolute inset-0 pointer-events-none">

        <div className="absolute top-20 left-20 text-4xl animate-bounce">
          🎉
        </div>

        <div className="absolute top-32 right-24 text-5xl animate-pulse">
          ✨
        </div>

        <div className="absolute bottom-32 left-28 text-4xl animate-bounce">
          🚀
        </div>

        <div className="absolute bottom-20 right-20 text-5xl animate-pulse">
          🥳
        </div>

      </div>

      {/* CARD */}

      <div className="relative bg-white rounded-[32px] p-10 w-full max-w-md text-center shadow-2xl animate-[popup_0.35s_ease] overflow-hidden">

        {/* GLOW */}

        <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-transparent to-blue-50 pointer-events-none" />

        {/* ICON */}

        <div className="relative flex justify-center">

          <div className="w-28 h-28 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-[0_0_60px_rgba(34,197,94,0.5)] animate-bounce">

            <div className="text-6xl">
              ✅
            </div>

          </div>

        </div>

        {/* TITLE */}

        <h2 className="relative text-4xl font-semibold text-gray-900 mt-8 tracking-tight">

          Hurray! 🎉

        </h2>

        {/* SUBTITLE */}

        <p className="relative text-green-600 font-semibold text-lg mt-2">

          Payment Successful

        </p>

        {/* DESC */}

        <p className="relative text-gray-500 mt-5 leading-relaxed text-[15px]">

          Your subscription has been activated successfully.

          <br />
          <br />

          GST invoice has been generated
          and sent to your email.

        </p>

        {/* PROGRESS */}

        <div className="relative mt-8">

          <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">

            <div className="h-full bg-gradient-to-r from-green-400 to-emerald-500 rounded-full animate-[loading_4s_linear]" />

          </div>

          <p className="text-xs text-gray-400 mt-3">

            Redirecting to dashboard...

          </p>

        </div>

      </div>

    </div>
  )
}


{
  builderModalOpen && (

    <div
  className="fixed inset-0 z-[999] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
  onClick={() =>
    setBuilderModalOpen(
      false
    )
  }
>

     <div
  onClick={(e) =>
    e.stopPropagation()
  }
  className="relative bg-white rounded-[32px] p-8 w-full max-w-lg shadow-2xl overflow-hidden animate-[popup_0.35s_ease]"
>

        {/* GLOW BG */}

        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-transparent to-indigo-50 pointer-events-none" />

        {/* CLOSE */}

     <button
  type="button"
  onClick={(e) => {

    e.stopPropagation();

    setBuilderModalOpen(
      false
    );
  }}
  className="absolute top-5 right-5 z-50 w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 transition flex items-center justify-center text-gray-600"
>

  ✕

</button>

        {/* ICON */}

        <div className="relative flex justify-center">

          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-[0_0_50px_rgba(59,130,246,0.35)]">

            <div className="text-5xl">
              🏗️
            </div>

          </div>

        </div>

        {/* TITLE */}

        <h2 className="relative text-3xl font-semibold text-center text-gray-900 mt-7">

          Contact Us

        </h2>

        {/* SUBTITLE */}

        <p className="relative text-center text-blue-600 font-semibold mt-2">

          Builder Packages Require Manual Consultation

        </p>

        {/* DESC */}

        <p className="relative text-gray-500 text-center leading-relaxed mt-5 text-[15px]">

          Our builder growth packages are customized
          based on project type, city, campaign goals,
          and marketing requirements.

          <br />
          <br />

          Please contact our team for pricing,
          onboarding, and campaign planning.

        </p>

        {/* CONTACT CARDS */}

      {/* CONTACT CARDS */}

<div className="relative grid gap-4 mt-8">

  {/* PHONE */}

  <a
    href="tel:8955665566"
    className="group flex items-center gap-4 rounded-3xl border border-gray-200 bg-white p-4 hover:border-blue-500 hover:bg-blue-50 transition-all duration-300 hover:shadow-lg"
  >

    <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center transition group-hover:scale-110">

      <Phone size={26} />

    </div>

    <div className="flex-1">

      <p className="font-semibold text-gray-900">
        Call Us
      </p>

      <p className="text-sm text-gray-500">
        +91 89556 65566
      </p>

    </div>

    <div className="text-blue-500 opacity-0 group-hover:opacity-100 transition">

      →

    </div>

  </a>

  {/* WHATSAPP */}

  <a
    href="https://api.whatsapp.com/send/?phone=918829901400&text=Hi%2C+I%E2%80%99m+interested+in+PlotPatta.+I%E2%80%99d+like+to+buy+a+plot+or+list+my+property.+Please+guide+me.&type=phone_number&app_absent=0"
    target="_blank"
    rel="noreferrer"
    className="group flex items-center gap-4 rounded-3xl border border-gray-200 bg-white p-4 hover:border-green-500 hover:bg-green-50 transition-all duration-300 hover:shadow-lg"
  >

    <div className="w-14 h-14 rounded-2xl bg-green-100 text-green-600 flex items-center justify-center transition group-hover:scale-110">

      <MessageCircle size={26} />

    </div>

    <div className="flex-1">

      <p className="font-semibold text-gray-900">
        WhatsApp
      </p>

      <p className="text-sm text-gray-500">
        Chat with sales team instantly
      </p>

    </div>

    <div className="text-green-500 opacity-0 group-hover:opacity-100 transition">

      →

    </div>

  </a>

  {/* CONTACT PAGE */}

  <a
    href="/contact"
    className="group flex items-center gap-4 rounded-3xl border border-gray-200 bg-white p-4 hover:border-indigo-500 hover:bg-indigo-50 transition-all duration-300 hover:shadow-lg"
  >

    <div className="w-14 h-14 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center transition group-hover:scale-110">

      <Globe size={26} />

    </div>

    <div className="flex-1">

      <p className="font-semibold text-gray-900">
        Contact Page
      </p>

      <p className="text-sm text-gray-500">
        Visit support & sales portal
      </p>

    </div>

    <div className="text-indigo-500 opacity-0 group-hover:opacity-100 transition">

      →

    </div>

  </a>

</div>

        {/* FOOTER */}

        <p className="relative text-xs text-center text-gray-400 mt-7">

          Our team usually responds within 10-15 minutes during working hours.

        </p>

      </div>

    </div>
  )
}

<>
{/* ================= BANK TRANSFER & QR PAYMENT ================= */}

<div className="max-w-7xl mx-auto mt-20 overflow-hidden">

  <div className="relative overflow-hidden rounded-[36px] border border-blue-100 bg-white shadow-[0_20px_70px_rgba(37,99,235,0.12)] p-8">

{/* GLOW */}

<div className="absolute top-0 right-0 w-72 h-72 bg-blue-100/40 blur-3xl rounded-full pointer-events-none" />

<div className="relative">

  {/* HEADER */}

  <div className="text-center mb-10">

    <div className="
      inline-flex
      items-center
      gap-2
      rounded-full
      bg-blue-50
      px-4
      py-2
      text-sm
      font-semibold
      text-blue-700
    ">

      🏦 Alternative Payment Methods

    </div>

    <h1 className="text-3xl font-semibold text-gray-900 mt-5">

      Bank Transfer & UPI Payment

    </h1>

    <p className="text-gray-500 mt-3 max-w-2xl mx-auto">

      Prefer paying directly? Transfer the amount through
      bank transfer or scan the QR code and share your
      payment confirmation with our team.

    </p>

  </div>

  {/* GRID */}

  <div className="grid lg:grid-cols-3 gap-6">

    {/* ACCOUNT DETAILS */}

    <div className="
      rounded-3xl
      border
      border-gray-200
      bg-gray-50
      p-6
    ">

      <div className="flex items-center gap-3 mb-5">

        <div className="
          w-12
          h-12
          rounded-2xl
          bg-blue-100
          flex
          items-center
          justify-center
          text-2xl
        ">

          🏦

        </div>

        <div>

          <h3 className="font-semibold text-gray-900">

            Bank Details

          </h3>

          <p className="text-xs text-gray-500">

            NEFT / RTGS / IMPS

          </p>

        </div>

      </div>

      <div className="space-y-5">

        <div>

          <p className="text-xs text-gray-500 uppercase">

            Account Name

          </p>

          <p className="font-semibold text-gray-900">

            NEXTWAVE PLOTPATTA SOFTECH SOL PVT. LTD.

          </p>

        </div>

        <div>

          <p className="text-xs text-gray-500 uppercase">

            Account Number

          </p>

          <p className="font-semibold text-gray-900">

            50200111049764

          </p>

        </div>

        <div>

          <p className="text-xs text-gray-500 uppercase">

            IFSC Code

          </p>

          <p className="font-semibold text-gray-900">

            HDFC0000167

          </p>

        </div>

        <div>

          <p className="text-xs text-gray-500 uppercase">

            Bank

          </p>

          <p className="font-semibold text-gray-900">

            HDFC Bank

          </p>

        </div>

        <div>

          <p className="text-xs text-gray-500 uppercase">

            Branch

          </p>

          <p className="font-semibold text-gray-900">

            KOTA - RAJASTHAN

          </p>

        </div>

      </div>

    </div>

    {/* PAYMENT INSTRUCTIONS */}

    <div className="
      rounded-3xl
      bg-gradient-to-br
      from-blue-600
      to-indigo-700
      p-6
      text-white
    ">

      <div className="flex items-center gap-3 mb-5">

        <div className="
          w-12
          h-12
          rounded-2xl
          bg-white/15
          flex
          items-center
          justify-center
          text-2xl
        ">

          📋

        </div>

        <div>

          <h3 className="font-semibold">

            Payment Process

          </h3>

          <p className="text-xs text-blue-100">

            Quick activation

          </p>

        </div>

      </div>

      <div className="space-y-5 text-sm">

        <div className="flex gap-3">

          <span className="font-bold">1.</span>

          <p>Select your preferred package.</p>

        </div>

        <div className="flex gap-3">

          <span className="font-bold">2.</span>

          <p>Transfer payment through Bank or UPI.</p>

        </div>

        <div className="flex gap-3">

          <span className="font-bold">3.</span>

          <p>Share payment screenshot on WhatsApp.</p>

        </div>

        <div className="flex gap-3">

          <span className="font-bold">4.</span>

          <p>Our team verifies and activates your package.</p>

        </div>

      </div>

      <a
        href="https://wa.me/918829901400"
        target="_blank"
        rel="noreferrer"
        className="
          mt-8
          inline-flex
          items-center
          justify-center
          w-full
          rounded-2xl
          bg-white
          py-3
          font-semibold
          text-green-600
          shadow-lg
          hover:scale-[1.02]
          transition
        "
      >

        📲 Share Payment Screenshot

      </a>

    </div>

    {/* QR CODE */}

    <div className="
      rounded-3xl
      border
      border-gray-200
      bg-white
      p-6
      text-center
    ">

      <div className="
        inline-flex
        items-center
        gap-2
        rounded-full
        bg-green-50
        px-4
        py-2
        text-sm
        font-semibold
        text-green-700
      ">

        📱 Scan & Pay

      </div>

      <div className="
        mt-6
        rounded-3xl
        border
        border-gray-200
        bg-gray-100
        p-2
        shadow-lg
      ">

        {/* Replace with your QR */}

        <img
          src="https://res.cloudinary.com/dz6qkksvj/image/upload/v1780122117/WhatsApp_Image_2026-05-30_at_11.49.47_AM_doidp5.jpg"
          alt="PlotPatta UPI QR"
          className="w-full max-w-[260px] mx-auto"
        />

      </div>

      <div className="
        mt-5
        rounded-2xl
        bg-blue-50
        p-4
      ">

        <p className="text-xs text-gray-500">

          UPI ID

        </p>

        <p className="font-semibold text-blue-700 mt-1">

          9829245757.1@hdfc

        </p>

      </div>

      <p className="text-sm text-gray-500 mt-4">

        Works with all UPI apps.

      </p>

    </div>

  </div>

</div>


  </div>

</div>

</>
    </div>

    

    
  );

  

  
};

export default PackagesPage;







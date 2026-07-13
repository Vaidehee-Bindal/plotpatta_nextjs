"use client";

/* eslint-disable react/prop-types */
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FaPhoneAlt } from "react-icons/fa";
import * as z from "zod";
import useFetch from "@/hooks/use-fetch";
import { BarLoader } from "react-spinners";
import { applyToJob } from "@/services/applications";
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";

// ✅ Validation schema with "price"
const schemaWithPrice = z.object({
  name: z.string().min(1, { message: "Name is required" }),
  email: z.string().email({ message: "Valid email required" }),
  phone: z.string().min(10, { message: "Phone number is required" }),
  price: z.string().min(1, { message: "Please drop your price" }),
  message: z.string().min(1, { message: "Message cannot be empty" }),
});

// ✅ Custom Popup Component (reuse same one)
function Popup({ open, type, message, onClose }) {
  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-[999999]">
      <div className="bg-white rounded-lg shadow-xl p-6 max-w-sm text-center relative z-[1000000]">
        <h2
          className={`text-lg font-bold ${
            type === "success" ? "text-green-600" : "text-red-600"
          }`}
        >
          {type === "success" ? "Success" : "Error"}
        </h2>
        <p className="mt-2 text-gray-700">{message}</p>
        <button
          onClick={onClose}
          className="mt-4 px-4 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600"
        >
          OK
        </button>
      </div>
    </div>,
    document.body
  );
}

export function ApplyJobDrawerWithPrice({ user, job, onSuccess }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(schemaWithPrice),
  });

  const { loading: loadingApply, fn: fnApply } = useFetch(applyToJob);

  const [drawerOpen, setDrawerOpen] = useState(false);

  const [popup, setPopup] = useState({
    open: false,
    type: "",
    message: "",
  });

  const finalJobTitle = useMemo(() => {
    const parts = job?.address?.split(",") || [];
    const locality =
      parts.length >= 2 && parts[1]?.trim()
        ? parts[1].trim()
        : job?.city || "Unknown";

    const toTitleCase = (str) =>
      typeof str === "string"
        ? str.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())
        : "Unknown";

    const plotTitle = `${toTitleCase(job?.plot_type)} Plot in ${toTitleCase(
      locality
    )}`;

    return job?.is_citytopproject || job?.is_featuredproject
      ? job?.title || "Untitled Property"
      : plotTitle;
  }, [job]);

  const onSubmit = (data) => {
    fnApply({
      ...data,
      job_id: job?.id,
      user_id: user?.id,
      title: finalJobTitle,
    })
      .then(() => {
        reset();
        if (onSuccess) onSuccess();
        setPopup({
          open: true,
          type: "success",
          message: "Your enquiry has been sent successfully!",
        });
        setDrawerOpen(false);
      })
      .catch(() => {
        setPopup({
          open: true,
          type: "error",
          message: "Something went wrong. Please try again.",
        });
      });
  };

  useEffect(() => {
    if (popup.open) {
      const timer = setTimeout(() => {
        setPopup((prev) => ({ ...prev, open: false }));
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [popup.open]);

  return (
    <>
      <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
        <DrawerTrigger asChild>
          <Button
            onClick={() => setDrawerOpen(true)}
            className="
              flex items-center justify-center gap-4
              text-base px-6 py-2
              w-full
              text-white bg-gradient-to-r from-indigo-500 to-cyan-500
              hover:from-indigo-600 hover:to-cyan-600
              rounded-sm transition-transform transform 
            "
          >
            <span className="flex sm:hidden whitespace-nowrap text-sm">
              Contact
            </span>
            <div className="hidden sm:flex items-center gap-2">
              <FaPhoneAlt className="text-lg flex-shrink-0" />
              <span className="whitespace-nowrap">Contact</span>
            </div>
          </Button>
        </DrawerTrigger>

        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Enquire about {finalJobTitle}</DrawerTitle>
            <DrawerDescription>
              Fill out the form below. We'll connect you shortly.
            </DrawerDescription>
          </DrawerHeader>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-4 p-4 pb-0"
          >
            <div>
              <label className="block mb-1 font-medium text-sm">Name</label>
              <Input type="text" placeholder="Your Name" {...register("name")} />
              {errors.name && (
                <p className="text-red-500">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium">Email</label>
              <Input
                type="email"
                placeholder="Your Email"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-red-500">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium">Phone Number</label>
              <Input
                type="tel"
                placeholder="Phone Number"
                {...register("phone")}
              />
              {errors.phone && (
                <p className="text-red-500">{errors.phone.message}</p>
              )}
            </div>

            {/* 🔹 New Price Field with RED Label */}
            <div>
              <label className="block mb-1 text-sm font-medium">
                Drop your price
              </label>
              <Input
                type="number"
                placeholder="Enter your offer price"
                {...register("price")}
              />
              {errors.price && (
                <p className="text-red-500">{errors.price.message}</p>
              )}
            </div>

            <div>
              <label className="block mb-1 font-medium text-sm">Message</label>
              <Textarea
                rows={4}
                placeholder="Message (e.g. I am interested in this property...)"
                {...register("message")}
              />
              {errors.message && (
                <p className="text-red-500">{errors.message.message}</p>
              )}
            </div>

            {loadingApply &&  
              <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center">
              <svg className="animate-spin h-8 w-8 text-blue-600 mb-2" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
              </svg>
              <p className="text-sm text-gray-700">Submitting Enquiry...</p>
            </div>
          </div>
          }

            <Button type="submit" variant="blue" size="lg">
              Send Enquiry
            </Button>
          </form>

          <DrawerFooter>
            <DrawerClose asChild>
              <Button variant="outline">Cancel</Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>

      <Popup
        open={popup.open}
        type={popup.type}
        message={popup.message}
        onClose={() => setPopup({ ...popup, open: false })}
      />
    </>
  );
}








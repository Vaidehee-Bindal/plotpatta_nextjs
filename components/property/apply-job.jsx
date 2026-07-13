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
import { applyToJob } from "@/services/applications";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { sendWhatsApp } from "@/lib/sendWhatsapp";

// ✅ Validation schema
const schema = z.object({
  name: z.string().min(1, { message: "Name is required" }),
  email: z.string().email({ message: "Valid email required" }),
  phone: z.string().min(10, { message: "Phone number is required" }),
  message: z.string().min(1, { message: "Message cannot be empty" }),
});

// ✅ Popup
function Popup({ open, type, message, onClose }) {
  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-[999999]">
      <div className="bg-white rounded-lg shadow-xl p-6 max-w-sm text-center">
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
          className="mt-4 px-4 py-2 bg-indigo-500 text-white rounded"
        >
          OK
        </button>
      </div>
    </div>,
    document.body
  );
}

export function ApplyJobDrawer({ job, onSuccess }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(schema),
  });

  const { loading: loadingApply, fn: fnApply } = useFetch(applyToJob);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [popup, setPopup] = useState({ open: false, type: "", message: "" });

  // 🔹 Title Helper
  const toTitleCase = (str = "") =>
    str.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());

  // ✅ Default generated title
  const finalJobTitle = `${toTitleCase(job?.plot_type)} Plot for Sale in ${toTitleCase(
    job?.locality || "Prime Area"
  )}, ${toTitleCase(job?.city || "India")}`;

  // ✅ Final title (Project or Normal)
  const displayTitle = job?.is_project ? job?.title : finalJobTitle;

  // ✅ SUBMIT HANDLER WITH WHATSAPP
  const onSubmit = (data) => {
    fnApply({
      ...data,
      job_id: job?.id,
      title: displayTitle,
    })
      .then(async () => {
        // 📲 WhatsApp to applicant
        await sendWhatsApp(
          data.phone,
          `Hello ${data.name} 👋

Your enquiry for *${displayTitle}* has been successfully received 🏡

📌 Property: ${displayTitle}

The property owner has your details and will get in touch with you shortly.

Thank you for choosing PlotPatta.
— Team PlotPatta`
        );

        // 📲 WhatsApp to job poster
        if (job?.contact_number) {
          await sendWhatsApp(
            job?.contact_number,
            `📩 New Enquiry on PlotPatta.com

*Property Name:* ${displayTitle}

Name: ${data.name}
Phone: ${data.phone}
Message: ${data.message}

Thank you for choosing PlotPatta.com.
— Team PlotPatta`
          );
        }

        reset();
        onSuccess?.();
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
      const timer = setTimeout(
        () => setPopup((p) => ({ ...p, open: false })),
        3000
      );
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
            {/* ✅ UI Title updated */}
            <DrawerTitle>Enquire about {displayTitle}</DrawerTitle>

            <DrawerDescription>
              Fill out the form below. We'll connect you shortly.
            </DrawerDescription>
          </DrawerHeader>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-4 p-4"
          >
            <Input placeholder="Name" {...register("name")} />
            {errors.name && (
              <p className="text-red-500">{errors.name.message}</p>
            )}

            <Input placeholder="Email" {...register("email")} />
            {errors.email && (
              <p className="text-red-500">{errors.email.message}</p>
            )}

            <Input placeholder="Phone" {...register("phone")} />
            {errors.phone && (
              <p className="text-red-500">{errors.phone.message}</p>
            )}

            <Textarea placeholder="Message" rows={4} {...register("message")} />
            {errors.message && (
              <p className="text-red-500">{errors.message.message}</p>
            )}

            {/* ✅ Loading Overlay */}
            {loadingApply && (
              <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
                <div className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center">
                  <svg
                    className="animate-spin h-8 w-8 text-blue-600 mb-2"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8z"
                    ></path>
                  </svg>
                  <p className="text-sm text-gray-700">Submitting Enquiry...</p>
                </div>
              </div>
            )}

            <Button type="submit">Send Enquiry</Button>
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
        onClose={() => setPopup((p) => ({ ...p, open: false }))}
      />
    </>
  );
}








/* eslint-disable react/prop-types */
import { Calendar, MapPin, PhoneCall, User, Mail } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const ApplicationCard = ({ application, jobTitle }) => {
  // Format created_at into a human-readable string
  const formattedDateTime = application?.created_at
    ? new Date(application.created_at).toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      })
    : null;

  return (
    <Card className="shadow-sm hover:shadow-md transition duration-300">
      <CardHeader className="pb-2">
        <CardTitle className="font-semibold text-lg sm:text-xl text-gray-800 mb-3">
          <span className="text-gray-700">Enquiry on:</span>{" "}
          <span className="text-indigo-600 font-semibold">
            {jobTitle}
          </span>
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700 text-sm break-words">
          <div className="flex items-center gap-2">
            <User size={16} className="text-blue-500" />
            <span className="font-bold text-black">Name:</span>
            {application?.name}
          </div>
          <div className="flex items-center gap-2">
            <PhoneCall size={16} className="text-green-500" />
            <span className="font-bold text-black">Phone:</span>
            {application?.phone || "N/A"}
          </div>
          <div className="flex items-center gap-2">
            <Mail size={16} className="text-purple-500" />
            <span className="font-bold text-black">Email:</span>
            {application?.email || "N/A"}
          </div>
     

          {/* Date & Time from Supabase created_at */}
          {formattedDateTime && (
            <div className="flex items-center gap-2">
              <Calendar size={16} className="text-orange-500" />
              <span className="font-bold text-black">Date & Time:</span>
              {formattedDateTime}
            </div>
          )}
        </div>

        {application?.message && (
          <div className="mt-2">
            <span className="block font-bold text-black mb-1">Message:</span>
            <div className="border rounded-md p-3 bg-gray-50 text-gray-700 text-sm whitespace-pre-line">
              {application?.message}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ApplicationCard;





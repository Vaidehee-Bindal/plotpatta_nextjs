// components/ui/PlotPattaLoader.jsx

import Image from "next/image";

const PlotPattaLoader = ({ text = "Loading properties..." }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12" role="status" aria-live="polite">
      <Image
        src="https://res.cloudinary.com/dz6qkksvj/image/upload/w_160,h_48,c_fill,f_auto,q_auto/v1776766391/plotpatta-logo-removebg-preview_tvxfvw.png"
        alt="PlotPatta"
        width={160}
        height={48}
        className="w-40 h-auto animate-pulse"
        priority={false}
      />

      <div className="mt-5 w-52 h-1.5 bg-muted rounded-full overflow-hidden" aria-hidden="true">
        <div className="h-full w-1/2 bg-green-600 animate-[loader_1.5s_ease-in-out_infinite]" />
      </div>

      <p className="mt-4 text-sm text-muted-foreground">
        {text}
      </p>
    </div>
  );
};

export default PlotPattaLoader;

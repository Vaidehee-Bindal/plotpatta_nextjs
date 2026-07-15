// React import unnecessary with automatic JSX runtime
import { motion } from "framer-motion";

const NewLaunchProject = () => {
  return (
<div className="min-h-[16rem] mt-4 mb-14 container mx-auto px-4 sm:px-5 md:px-8 lg:px-20">
  <div className="w-full mx-auto">

    {/* Header */}
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex justify-between items-center mb-4 md:mb-5"
    >
      <div className="mb-2 flex flex-col items-start text-start w-full">

        <div className="relative inline-block">
          <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 pb-1">
            New Upcoming Projects
          </h2>

          <span className="absolute left-0 bottom-0 w-12 h-1 bg-gray-800 rounded-full"></span>
        </div>

        <p className="mt-3 text-gray-600 text-sm md:text-sm">
          Visit these projects and get early bird benefits
        </p>
      </div>
    </motion.div>

    {/* Project Card */}
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      className="
        bg-[#214b42]
        rounded-xl md:rounded-xl
        shadow-lg
        overflow-hidden
        border-2 border-yellow-500
        transform transition-all duration-500
        hover:shadow-2xl
      "
    >

      {/* Project Image */}
      <div className="relative group overflow-hidden">

        <img
          src="https://res.cloudinary.com/dz6qkksvj/image/upload/f_auto,q_auto,w_800,c_fill,dpr_auto/v1779863818/Black_and_White_Simple_Coming_Soon_Video_qa7zxp_1_mosud0.webp"
          alt="Aerial view of a residential plot layout with numbered plots and surrounding greenery" 
          className="
            w-full
            object-contain
            transition-transform duration-700
            group-hover:scale-[1.02]

            h-[220px]
            sm:h-[300px]
            md:h-[420px]
            lg:h-[32rem]
          "
          width="1920"
          height="1080"
          loading="lazy"
        />

        {/* Hover Overlay */}
        <div
          className="
            absolute inset-0
            bg-gradient-to-t
            from-black/80
            via-black/40
            to-transparent
            opacity-0
            group-hover:opacity-100
            transition-opacity duration-500
            flex flex-col
            items-center
            justify-center
            text-center
            px-4
          "
        >
        </div>
      </div>
    </motion.div>
  </div>
</div>
  );
};

export default NewLaunchProject;




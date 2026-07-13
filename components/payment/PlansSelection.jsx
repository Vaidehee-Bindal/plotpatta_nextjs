import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import { Link } from "@/components/shared/navigation";

import React from 'react'

const PlansSelection = () => {
  return (
     <div className="space-y-6 container min-h-screen px-4 pb-10">
      <h2 className="text-3xl font-bold text-center mb-4 pt-36 pb-8 md:pb-16 ">
        Choose How You Want to List Your Property
      </h2>

      <Link to="/post-plot"> 
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* List Individual Plot */}
        <Card
    
          className="cursor-pointer hover:shadow-2xl transition"
        >
          <CardHeader>
            <div className="text-4xl mb-2">📍</div>
            <CardTitle className="text-xl">List Your Plot for Free</CardTitle>
          </CardHeader>
          <CardContent className="text-gray-600">
            Sell your residential, commercial, or agricultural plot with ease.
            Post your individual plot for free and reach verified buyers.
          </CardContent>
        </Card>

   {/* List Big Chunk Property */}
<Link to="/post-bigchunk-property">
  <Card className="cursor-pointer hover:shadow-2xl transition">
    <CardHeader>
      <div className="text-4xl mb-2">🏢</div> {/* Changed emoji to represent big buildings */}
      <CardTitle className="text-xl ">List Your Big Chunk Property</CardTitle>
    </CardHeader>
    <CardContent className="text-gray-600">
Do you own a big plot (5,000 sqft or more) suitable for buildings, gated communities, or large developments? List your property here to attract serious buyers and investors
    </CardContent>
  </Card>
</Link>


        {/* List Hot Deal */} 
        <Link to="/post-hotdeal">
   
        <Card
     
          className="cursor-pointer hover:shadow-2xl transition"
        >
          <CardHeader>
            <div className="text-4xl mb-2">🔥</div>
            <CardTitle className="text-xl">List a Hot Deal</CardTitle>
          </CardHeader>
          <CardContent className="text-gray-600">
            Think your plot is priced below market rates? Submit as a Hot Deal
            to reach bargain hunters. Our team will review before featuring it.
          </CardContent>
        </Card>
             </Link>

        {/* Advertise Property */}
      <Link to="/contact">
  <Card
    className="cursor-pointer hover:shadow-2xl transition"
  >
    <CardHeader>
      <div className="text-4xl mb-2">🏗️</div>
      <CardTitle className="text-xl">Advertise Your Plot Project!</CardTitle>
    </CardHeader>
    <CardContent className="text-gray-600">
      Get your plot project featured in premium sections like City’s Top Projects.
      Free promotion for a limited time — contact us to secure your spot!
    </CardContent>
  </Card>
</Link>

      </div>
      </Link>
    </div>
  )
}

export default PlansSelection







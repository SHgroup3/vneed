import React from "react";

export default function About() {
    return(
            <div class="w-full lg:w-1/2 space-y-6">
    <h2 class="text-3xl fond-bold.text font-semibold">Your Ultimate</h2>
    <h1 class="text-4xl md:text-5xl font-bold text-[#3b5c46]">
      Halal Delivery <br />
      <span class="text-black">Marketplace !</span>
    </h1>
    <p class="text-gray-700 text-base md:text-lg">
      Indulge in the Finest Halal Delights, Delivered to your
      <a href="#" class="text-[#2d9379] font-medium underline">Doorstep!</a>
    </p>

    
    <div class="flex items-center mt-4 max-w-md">
      <input type="text" placeholder="Search for a place"
        class="w-full px-5 py-3 rounded-l-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2d9379]" />
      <button class="bg-[#2d9379] px-5 py-3 text-white rounded-r-full hover:bg-[#24725f]">
        &#10140;
      </button>
    </div> 
    </div>
  )      
}
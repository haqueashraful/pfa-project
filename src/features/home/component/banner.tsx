import React from 'react';
import { cn } from "@/lib/utils"; 

interface BannerProps {
  title?: string;
  description?: string;
  backgroundImageUrl?: string; 
}

const Banner = ({
  title = "Join Our Academy Today!",
  description = "Unleash your potential and become a football star. Training for all ages and skill levels.",
  backgroundImageUrl, 
} : BannerProps) => {
  return (
    <div
      className={cn(
        "py-16 px-4 text-center text-white shadow-xl rounded-b-lg",
        
        !backgroundImageUrl && "bg-gradient-to-br from-green-500 to-emerald-700"
      )}
      style={backgroundImageUrl ? {
        backgroundImage: `url(${backgroundImageUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      } : {}} 
    >
      <div className="container mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight font-inter">
          {title}
        </h1>
        <p className="text-lg md:text-xl mb-8 opacity-90 max-w-2xl mx-auto font-inter">
          {description}
        </p>

        <button className="bg-white text-emerald-700 hover:bg-gray-100 font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-white focus:ring-opacity-50">
          Learn More
        </button>
      </div>
    </div>
  );
};

export default Banner;

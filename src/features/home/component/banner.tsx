"use client"

import * as React from "react"
import { Card, CardContent } from "@/components/ui/card"
import Autoplay from "embla-carousel-autoplay"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Image from "next/image"
import { cn } from "@/lib/utils"

// Sample slides (you can fetch from API instead)
const slides = [
  {
    title: "Join Our Academy Today!",
    description: "Unleash your potential and become a football star. Training for all ages and skill levels.",
    image: "/bannerpic.webp",
    buttonText: "Learn More",
  },
  {
    title: "Summer Football Camp",
    description: "Special training sessions with professional coaches. Limited spots available!",
    image: "/camp.webp",
    buttonText: "Register Now",
  },
  {
    title: "Championship 2025",
    description: "Get ready for the biggest youth football championship of the year.",
    image: "/championship.webp",
    buttonText: "Explore",
  },
]

const Banner = () => {
  return (
    <div className="w-full relative">
      <Carousel
       plugins={[
        Autoplay({
          delay: 2000,
        }),
      ]}
      className="w-full">
        <CarouselContent>
          {slides.map((slide, index) => (
            <CarouselItem key={index} className="basis-1/1">
              <Card className="rounded-none border-0 shadow-none">
                <CardContent className="p-0 relative h-[500px] md:h-[650px] w-full">
                  {/* Background Image */}
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    priority
                    className="object-cover rounded-none"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-center px-6">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 drop-shadow-lg">
                      {slide.title}
                    </h1>
                    <p className="text-lg md:text-xl text-gray-100 mb-6 max-w-2xl">
                      {slide.description}
                    </p>
                    <button className="bg-white text-emerald-700 hover:bg-gray-100 font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-white focus:ring-opacity-50">
                      {slide.buttonText}
                    </button>
                  </div>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        {/* Navigation Arrows */}
        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white shadow-lg" />
        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white shadow-lg" />
      </Carousel>
    </div>
  )
}

export default Banner

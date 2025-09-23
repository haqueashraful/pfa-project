"use client";

import * as React from "react";
import image from "@/assets/bannerpic.webp";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface Achievement {
  id: number;
  image: string;
  title: string;
}

const achievements: Achievement[] = [
  {
    id: 1,
    image: "/achievements/central-africa.webp",
    title:
      "Central African Republic President Faustin-Archange Touadéra thanks FIFA for support and partnership",
  },
  {
    id: 2,
    image: "/achievements/kazakhstan.webp",
    title:
      "Kazakhstan President Kassym-Jomart Tokayev and FIFA President Gianni Infantino discuss 'fruitful partnership'",
  },
  {
    id: 3,
    image: "/achievements/tunisia.webp",
    title:
      "FIFA President Gianni Infantino congratulates Tunisia for FIFA World Cup™ qualification",
  },
  {
    id: 4,
    image: "/achievements/tunisia.webp",
    title:
      "FIFA President Gianni Infantino congratulates Tunisia for FIFA World Cup™ qualification",
  },
  {
    id: 5,
    image: "/achievements/tunisia.webp",
    title:
      "FIFA President Gianni Infantino congratulates Tunisia for FIFA World Cup™ qualification",
  },
  {
    id: 6,
    image: "/achievements/tunisia.webp",
    title:
      "FIFA President Gianni Infantino congratulates Tunisia for FIFA World Cup™ qualification",
  },
];

const AchiveMentSection = () => {
  return (
    <section className="w-full py-12 bg-slate-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-bold">Inside FIFA</h2>
          <a
            href="#"
            className="text-sm text-blue-600 hover:underline flex items-center gap-1"
          >
            See all →
          </a>
        </div>

        {/* Carousel */}
        <div className="relative">
          <Carousel className="w-full">
            <CarouselContent>
              {achievements.map((item) => (
                <CarouselItem
                  key={item.id}
                  className="basis-1/1 sm:basis-1/2 md:basis-1/3 lg:basis-1/4"
                >
                  <Card className="rounded-lg overflow-hidden shadow-sm border">
                    <CardContent className="p-0">
                      <div className="relative w-full h-56">
                        <Image
                          src={item.image || image}
                          alt={item.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </CardContent>
                  </Card>
                  <div className="p-3 text-sm md:text-base">
                    <p>{item.title}</p>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            
            {/* Navigation Arrows - Under the carousel content */}
            <div className="flex justify-end gap-4 mt-4">
              <CarouselPrevious className="relative !right-0 !left-auto translate-x-0 translate-y-0 !m-0" />
              <CarouselNext className="relative !right-0 !left-auto translate-x-0 translate-y-0 !m-0" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default AchiveMentSection;
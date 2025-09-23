"use client"

import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export interface NewsItem {
  id: number
  category: string
  title: string
  description?: string
  image: string
  featured?: boolean
}

interface LatestNewsSectionProps {
  news: NewsItem[]
}

export default function LatestNewsSection({ news }: LatestNewsSectionProps) {
  const featured = news.find((s) => s.featured)
  const others = news.filter((s) => !s.featured)

  return (
    <section className="py-10 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Latest News</h2>
          <Button variant="link" className="text-blue-600 hover:underline">
            See all →
          </Button>
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Featured story */}
          {featured && (
            <Card className="lg:col-span-2 overflow-hidden">
              <Image
                src={featured.image}
                alt={featured.title}
                width={800}
                height={400}
                className="w-full h-80 object-cover"
              />
              <CardContent className="p-4">
                <p className="text-sm text-blue-600 font-medium mb-1">
                  {featured.category}
                </p>
                <h3 className="text-xl font-bold mb-2">{featured.title}</h3>
                {featured.description && (
                  <p className="text-muted-foreground">
                    {featured.description}
                  </p>
                )}
              </CardContent>
            </Card>
          )}

          {/* Smaller stories */}
          <div className="space-y-4">
            {others.map((story) => (
              <Card
                key={story.id}
                className="flex gap-3 items-start overflow-hidden hover:bg-accent transition"
              >
                <Image
                  src={story.image}
                  alt={story.title}
                  width={120}
                  height={90}
                  className="w-28 h-20 object-cover flex-shrink-0"
                />
                <CardContent className="p-2">
                  <p className="text-xs text-blue-600 font-medium mb-1">
                    {story.category}
                  </p>
                  <h4 className="text-sm font-semibold leading-snug">
                    {story.title}
                  </h4>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

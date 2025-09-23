import Banner from "@/features/home/component/banner";

import LatestNewsSection, { NewsItem } from "@/features/home/component/latestNewsSection";
import AchiveMentSection from "./component/achivementSection";

const sampleNews: NewsItem[] = [
  {
    id: 1,
    category: "FIFA Intercontinental Cup 2025™",
    title: "Al Ahli v Pyramids: Three key battles",
    description:
      "FIFA highlights a trio of potentially decisive match-ups as the Saudi Arabian and Egyptian giants get set to clash in Jeddah.",
    image: "/stories/story1.jpg",
    featured: true,
  },
  {
    id: 2,
    category: "FIFA U-20 World Cup Chile 2025™",
    title: "Four days to go: The birth of the Suarez-Cavani partnership",
    image: "/stories/story2.jpg",
  },
  {
    id: 3,
    category: "FIFA World Cup 2026™",
    title:
      "More than 4.5 million fans enter draw for first FIFA World Cup 26™ ticket sales phase",
    image: "/stories/story3.jpg",
  },
  {
    id: 4,
    category: "FIFA U-17 World Cup Qatar 2025™",
    title: "Fernandez: I want to win it all",
    image: "/stories/story4.jpg",
  },
  {
    id: 5,
    category: "FIFA U-20 World Cup™",
    title: "The FIFA U-20 World Cup quiz",
    image: "/stories/story5.jpg",
  },
]


export default function MainPage() {
  return (
    <div className="">
      <Banner />
      <LatestNewsSection news={sampleNews} />
      <AchiveMentSection />
    </div>
  );
}

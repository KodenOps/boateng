import ugcVideo from "../assets/reels/ugc.mp4";
import ugcPoster from "../assets/reels/ugc-poster.jpg";
import cakeVideo from "../assets/reels/cake.mp4";
import cakePoster from "../assets/reels/cake-poster.jpg";
import techVideo from "../assets/reels/tech.mp4";
import techPoster from "../assets/reels/tech-poster.jpg";
import podcastVideo from "../assets/reels/podcast.mp4";
import podcastPoster from "../assets/reels/podcast-poster.jpg";
import cafeVideo from "../assets/reels/cafe.mp4";
import cafePoster from "../assets/reels/cafe-poster.jpg";
import storyVideo from "../assets/reels/brandstory.mp4";
import storyPoster from "../assets/reels/brandstory-poster.jpg";
import aiVideo from "../assets/reels/ai.mp4";
import aiPoster from "../assets/reels/ai-poster.jpg";

export type Reel = {
  id: string;
  video: string;
  poster: string;
  title: string;
  format: string;
  note: string;
};

export const reels: Reel[] = [
  {
    id: "ugc",
    video: ugcVideo,
    poster: ugcPoster,
    title: "The first three seconds",
    format: "UGC storytelling",
    note: "A creator-led hook, scripted and cut for the scroll.",
  },
  {
    id: "cake",
    video: cakeVideo,
    poster: cakePoster,
    title: "Sugar, in close up",
    format: "Product story",
    note: "Food content built on texture, sound and detail.",
  },
  {
    id: "tech",
    video: techVideo,
    poster: techPoster,
    title: "Everyday tech",
    format: "Brand content",
    note: "A phone review framed as a street story, not a spec sheet.",
  },
  {
    id: "podcast",
    video: podcastVideo,
    poster: podcastPoster,
    title: "The cutdown",
    format: "Video edit",
    note: "A long conversation shaped into one watchable minute.",
  },
  {
    id: "cafe",
    video: cafeVideo,
    poster: cafePoster,
    title: "A place to sit",
    format: "Lifestyle content",
    note: "Hospitality content that sells the feeling before the menu.",
  },
  {
    id: "story",
    video: storyVideo,
    poster: storyPoster,
    title: "Let's start",
    format: "Brand story",
    note: "An opening sequence that introduces the brand and the voice.",
  },
  {
    id: "ai",
    video: aiVideo,
    poster: aiPoster,
    title: "Above the city",
    format: "AI video",
    note: "A concept film made with AI tools and a clear idea.",
  },
];

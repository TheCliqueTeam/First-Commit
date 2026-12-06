import type { DevlogPagePost } from "../../types/devlogPageTypes"; 
import yasamanImage from "../../../../assets/images/Yasaman.webp"; 
import elinaImage from "../../../../assets/images/Elina.webp"; 
import saraImage from "../../../../assets/images/Sara.webp"; 
import mahsaImage from "../../../../assets/images/Mahsa.webp"; 

export const devlogPagePosts: DevlogPagePost[] = [
  {
    id: "1", 
    slug: "why-we-use-figma-and-github-board-1", 
    title: "Why we use Figma and Github Board?",
    summary: "This is a summary of blog. I wanna write till I show you how long this frame should be.",
    date: "2026-12-06", 
    category: "technical", 
    authorName: "Yasaman Nasiri", 
    authorImage: yasamanImage, 
  },
 
  { id: "2", slug: "why-we-use-figma-and-github-board-2", title: "Why we use Figma and Github Board?", summary: "This is a summary of blog. I wanna write till I show you how long this frame should be.", date: "2026-12-06", category: "bug-fix", authorName: "Elina Hozhabri", authorImage: elinaImage },
  { id: "3", slug: "why-we-use-figma-and-github-board-3", title: "Why we use Figma and Github Board?", summary: "This is a summary of blog. I wanna write till I show you how long this frame should be.", date: "2026-12-06", category: "learn", authorName: "Sara Moradkhani", authorImage: saraImage },
  { id: "4", slug: "why-we-use-figma-and-github-board-4", title: "Why we use Figma and Github Board?", summary: "This is a summary of blog. I wanna write till I show you how long this frame should be.", date: "2026-12-06", category: "technical", authorName: "Mahsa Mousavinia", authorImage: mahsaImage },
];
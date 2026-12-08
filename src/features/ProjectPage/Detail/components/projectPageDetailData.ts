import type { ProjectPageDetailData } from "../types/projectPageDetailTypes";
import coverImage from "../../../../assets/coverImage.svg";
import eleenaImage from "../../../../assets/images/Elina.webp";
import saraImage from "../../../../assets/images/Sara.webp";
import yasamanImage from "../../../../assets/images/Yasaman.webp";
import mahsaImage from "../../../../assets/images/Mahsa.webp";

export const projectPageDetailData: ProjectPageDetailData = {
  date: "SEP 2025 - DEC 2025",
  tag: "Team Portfolio",
  title: "First Commit",
  description:
    "Our shared developer-editorial portfolio, component kit, and DevLog platform built by four MCI Bootcamp engineers.",
  image: coverImage,
  siteLink: "#",
  githubLink: "#",
  problem:
    "As four bootcamp engineers building projects in parallel, we needed a unified, fast-loading home for our resumes, technical DevLogs, and open-source tools without relying on generic SaaS templates.",
  solution:
    "As four bootcamp engineers building projects in parallel, we needed a unified, fast-loading home for our resumes, technical DevLogs, and open-source tools without relying on generic SaaS templates.",
  tools: [
    { name: "React", color: "teal" },
    { name: "TypeScript", color: "gray" },
    { name: "Vite", color: "red" },
    { name: "React Router", color: "red" },
    { name: "HTML/CSS", color: "teal" },
  ],
  developers: [
    { name: "Eleena Hozhabri", image: eleenaImage },
    { name: "Sara Moradkhani", image: saraImage },
    { name: "Yasaman Nasiri", image: yasamanImage },
    { name: "Mahsa Mousavinia", image: mahsaImage },
  ],
  lessons: [
    {
      number: "01",
      title: "Teamwork",
      text: "We learn that we can use github and send pr and review and merge and etc...",
    },
    {
      number: "02",
      title: "Teamwork",
      text: "We learn that we can use github and send pr and review and merge and etc...",
    },
    {
      number: "03",
      title: "Teamwork",
      text: "We learn that we can use github and send pr and review and merge and etc...",
    },
  ],
};

import React from "react";

// ICONS
import { FaReact, FaNodeJs, FaChrome } from "react-icons/fa";
import {
  SiMongodb,
  SiTypescript,
  SiRedux,
  SiExpress,
} from "react-icons/si";

// APP ICONS
import GraphicEqRoundedIcon from "@mui/icons-material/GraphicEqRounded";
import LibraryMusicRoundedIcon from "@mui/icons-material/LibraryMusicRounded";
import ColorizeRoundedIcon from "@mui/icons-material/ColorizeRounded";

// PROJECT IMAGES
import SoundKlipsImg from "@/assets/images/projects/soundklips/soundklips.png";
import LyriksImg from "@/assets/images/projects/lyriks/lyriks-preview.jpg";
import ColorPickerImg from "@/assets/images/projects/color-picker/color-picker-preview.jpg";

export type ProjectCategory = "All" | "Full-Stack" | "Web App" | "Developer Tool";
export type ProjectStatus = "Live" | "In Development" | "Open Source";

export interface TechItem {
  name: string;
  icon?: React.ElementType;
}

export interface GalleryItem {
  title: string;
  tag?: string;
  image: string;
}

export interface ProjectData {
  id: number;
  title: string;
  subtitle?: string;
  desc: string;
  category: "Full-Stack" | "Web App" | "Developer Tool";
  status: ProjectStatus;
  featured?: boolean;
  highlights?: string[];
  url: string;
  githubUrl: string | null;
  designUrl: string | null;
  docUrl: string | null;
  img: string;
  icon?: React.ElementType;
  techStack: TechItem[];
  gallery?: GalleryItem[];
}

export const selectedProjects = [
  {
    title: "App Template",
    category: "Full-Stack",
    stack: "React · TypeScript · FastAPI · PostgreSQL",
    description: "A reusable foundation for web apps. New projects start with sign-in, database migrations and a Docker development environment.",
    detail: "The API separates request handling from business logic. Tests cover the backend with pytest and the frontend with Vitest.",
  },
  {
    title: "LiftX",
    category: "Full-Stack",
    stack: "React Native · Expo · FastAPI · PostgreSQL",
    description: "A mobile weightlifting tracker for planning a weekly split, logging sets between lifts and reviewing progress.",
    detail: "A weak gym signal shouldn’t interrupt a workout. LiftX saves each set on the phone and queues it for sync when the connection returns.",
  },
  {
    title: "Skill Framework",
    category: "Developer Tool",
    stack: "Codex · Git · GitHub",
    description: "A toolkit for sharing coding agent instructions and tests across repositories while keeping each project’s own rules.",
    detail: "Teams can preview a new project before creating it. Existing projects choose which framework updates to review and adopt.",
  },
] as const;

export const projectData: ProjectData[] = [
  {
    id: 2,
    title: "SoundKlips",
    icon: GraphicEqRoundedIcon,
    subtitle: "Audio Clip & Sample Sharing Platform",
    desc: "Full-stack audio sharing platform for music creators and sound designers to upload, tag, stream, and discover audio snippets with waveform audio player integration.",
    category: "Full-Stack",
    status: "Live",
    highlights: [
      "Custom waveform visualizer and audio playback controls",
      "Tag-based audio discovery with categorization and filtering",
      "RESTful API architecture handling media streaming and storage",
    ],
    techStack: [
      { name: "React", icon: FaReact },
      { name: "Node.js", icon: FaNodeJs },
      { name: "Express", icon: SiExpress },
      { name: "MongoDB", icon: SiMongodb },
    ],
    url: "https://github.com/JaredMabus/soundklips",
    githubUrl: "https://github.com/JaredMabus/soundklips",
    designUrl: null,
    docUrl: null,
    img: SoundKlipsImg,
  },
  {
    id: 3,
    title: "Lyriks",
    icon: LibraryMusicRoundedIcon,
    subtitle: "Music & Lyric Exploration Platform",
    desc: "Sleek music discovery application enabling listeners to search tracks, explore synchronized artist lyrics, and preview trending releases across multiple genres.",
    category: "Web App",
    status: "Live",
    highlights: [
      "Synchronized real-time lyric display alongside audio streams",
      "Genre exploration and artist spotlight search engine",
      "Redux global state management for persistent audio queue",
    ],
    techStack: [
      { name: "React", icon: FaReact },
      { name: "Redux", icon: SiRedux },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Node.js", icon: FaNodeJs },
    ],
    url: "https://github.com/JaredMabus/lyriks",
    githubUrl: "https://github.com/JaredMabus/lyriks",
    designUrl: null,
    docUrl: null,
    img: LyriksImg,
  },
  {
    id: 4,
    title: "Screen Color Picker",
    icon: ColorizeRoundedIcon,
    subtitle: "Dev-Mode Eyedropper & Palette Tool",
    desc: "Lightweight developer browser extension for sampling on-screen color values with a pixel-magnification loupe, palette history, and instant HEX/RGB/HSL clipboard copying.",
    category: "Developer Tool",
    status: "Live",
    highlights: [
      "Pixel-level zoom loupe using native browser screen capture APIs",
      "Multi-format copying with automatic HEX, RGB, and HSL conversions",
      "WCAG color contrast ratio checker for accessible UI design",
    ],
    techStack: [
      { name: "TypeScript", icon: SiTypescript },
      { name: "Chrome API", icon: FaChrome },
      { name: "Canvas API", icon: FaChrome },
      { name: "React", icon: FaReact },
    ],
    url: "https://github.com/JaredMabus/color-picker-chrome-ext",
    githubUrl: "https://github.com/JaredMabus/color-picker-chrome-ext",
    designUrl: null,
    docUrl: null,
    img: ColorPickerImg,
  },
];

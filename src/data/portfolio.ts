import type { Project } from "@/types/project";

export const siteConfig = {
  name: "Keedanu Halls",
  title: "Electrical and Computer Engineering Student",
  tagline:
    "Young Electrical and Computer Engineer amped to shock the world.",
  email: "keedanuhalls@gmail.com",
  location: "Valencia, Trinidad and Tobago",
  social: {
    github: "https://github.com/keydahknow",
    linkedin: "https://www.linkedin.com/in/keedanu-halls-a66603362/",
  },
  nav: [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ],
};

export const about = {
  paragraphs: [
    "Outside of engineering I love sports, anime, video games, the great outdoors and most importantly, time spent with friends and family ones.",
  ],
  highlights: [
    { label: "Year of study", value: "3rd" },
    { label: "Projects & competitions", value: "5+" },
    { label: "Technologies", value: "6+" },
  ],
  technologies: [
    "Microcontrollers",
    "Electronics",
    "C++",
    "Python",
    "HTML",
    "JavaScript",
  ],
};

export const projects: Project[] = [
  {
    title: "The Integrated Flood Resilience System (IFRS)",
    description:
      "The Shell NXplorers Program facilated by Niherst my team designed a system to alleviate flash flooding in Port of Spain Trinidad and Tobago by delay how much enter the cities drainage systems at once. We won the $18000 first place prize",
    tags: ["Shell", "Niherst", "Autocad", "Trinidad and Tobago"],
    type: "physical",
    images: [
      "/projects/ifrs/Shell_Project_Img1.jpg",
      "/projects/ifrs/Shell_Project_Img2.jpg",
      "/projects/ifrs/Shell_Project_Img3.jpg",
      "/projects/ifrs/2026-07-13_Shell1st_Place.jpg",
    ],
    gradient: "from-blue-500/20 to-cyan-500/20",
  },

  {
    title: "Heritage Guardians",
    description:
      "A cultural video game created in 4 days for the Trinibago Tech Hackathon. My team were recognized as winners.",
    tags: ["Godot", "GDScript", "Trinidad and Tobago"],
    type: "digital",
    images: [
      "/projects/heritage-guardians/pero_grenade.jpg",
      "/projects/heritage-guardians/lagahoo.jpg",
    ],
    videos: [
      {
        src: "/projects/heritage-guardians/art_development1.mp4",
        title: "Art Development",
      },
      {
        src: "/projects/heritage-guardians/live_demo.mp4",
        title: "Hackathon presentation",
      },
    ],
    live: "https://keydahknow.itch.io/heritage-guardians",
    gradient: "from-violet-500/20 to-purple-500/20",
  },
];

import { CVEntryData } from "../../lib";

export const work: CVEntryData[] = [
  {
    heading: "Staff Software Engineer",
    employmentType: "Full-time",
    start: new Date(2025, 9),
    earlierRoles: [
      {
        heading: "Software Engineer",
        employmentType: "Full-time",
        start: new Date(2024, 1),
        end: new Date(2025, 8),
      },
      {
        heading: "Software Engineer",
        employmentType: "Part-time",
        start: new Date(2023, 10),
        end: new Date(2024, 0),
      },
    ],
    organization: "Cula Technologies",
    organizationLink: "https://www.cula.tech",
    location: "Potsdam, Brandenburg, Germany · On-site",
    description: [
      "I started at Cula as one of the first hires while finishing up my master's thesis and became a full-time software engineer once that was completed. Later my role grew towards additionally helping our CTO with leading the tech team.",
      "My biggest responsibility is our in-house built offline first capable syncing engine.",
      "Technologies include Vue and NestJS (TypeScript).",
    ],
  },
  {
    heading: "Team Lead Engineering",
    employmentType: "Part-time",
    start: new Date(2023, 6),
    end: new Date(2023, 9),
    organization: "mama health",
    organizationLink: "https://www.mamahealth.io",
    location: "Berlin, Germany · Hybrid",
    description: [
      "I was responsible for setting up a full stack web application for rare disease patients from scratch. I took care of architectural decisions, task allocation among the team, and some of the implementation work. Additionally, I collaborated closely with the design department.",
      "Technologies included React, NestJS (TypeScript), and Tableau.",
    ],
  },
  {
    heading: "Team Lead Engineering",
    employmentType: "Part-time",
    start: new Date(2022, 6),
    end: new Date(2023, 5),
    earlierRoles: [
      {
        heading: "Software Engineer",
        employmentType: "Part-time",
        start: new Date(2021, 11),
        end: new Date(2022, 5),
      },
    ],
    organization: "Immunkarte",
    organizationLink: "https://immunkarte.de",
    location: "Remote",
    description: [
      "I was the first hire and last fire in the quick success and slow decline of a Covid based start up which made millions quickly but failed to continue its success in other areas as Covid died down.",
      "I started out as an individual full-stack contributor and transitioned into leading a part of the tech team as we scaled up. When the CTO left the company I was offered the position but declined because I prioritized my master thesis instead. In the end I was the sole maintainer of the entire system.",
      "I worked between 20 and 35 hours per week. Technologies included React, React Native, and NestJS (TypeScript).",
    ],
  },
  {
    heading: "Software Engineer",
    employmentType: "Working student",
    start: new Date(2020, 10),
    end: new Date(2022, 2),
    organization: "Hasso Plattner Institute",
    organizationLink:
      "https://hpi.de/forschung/fachgebiete/digital-health-machine-learning.html",
    location: "Potsdam, Brandenburg, Germany · Hybrid",
    description: [
      "After a very successful year-long university project developing a browser based 3D medical image segmentation tool, a few of my colleagues and I were hired by the university chair to continue the development. We transformed the project into a product called VISIAN which was used at Mount Sinai hospital in New York.",
      "I was mainly responsible for 2D and 3D rendering of medical images and segmentations as well as developing usable tools for creating such segmentations.",
      "Technologies included Three.js and React (TypeScript).",
    ],
    links: [
      {
        text: "VISIAN",
        description: "product website",
        url: "https://visian.org",
      },
    ],
  },
  {
    heading: "Academic Tutor & Software Engineer",
    employmentType: "Working student",
    start: new Date(2018, 8),
    end: new Date(2019, 6),
    organization: "Hasso Plattner Institute",
    organizationLink:
      "https://hpi.de/forschung/fachgebiete/systemanalyse-und-modellierung.html",
    location: "Potsdam, Brandenburg, Germany · Hybrid",
    description: [
      "I developed a robot simulator based on state machines, and a live sensor data analysis tool using web sockets. They were used in exercises for computer science students learning about state machine modeling, and medical professionals learning the fundamentals of programming.",
      "Technologies included Java and JavaScript.",
    ],
    links: [
      {
        text: "Robot Simulator",
        description: "paper",
        url: "https://dl.acm.org/doi/10.1145/3550356.3556501",
      },
    ],
  },
];

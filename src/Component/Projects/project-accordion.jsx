import React, { useState } from "react";

const projects = [
  {
    id: 1,
    title: "HRMS",
    imageUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978",
    desc: "Complete Human Resource Management System with analytics dashboard.",
  },
  {
    id: 2,
    title: "CSMS",
    imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b",
    desc: "Customer Service Management System with automation workflows.",
  },
  {
    id: 3,
    title: "Ayurmuni",
    imageUrl: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528",
    desc: "Digital healthcare platform for Ayurvedic consultations and wellness.",
  },
  {
    id: 4,
    title: "BD Dashboard",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    desc: "Business Development analytics dashboard with real-time insights.",
  },
  {
    id: 5,
    title: "Timesheet",
    imageUrl: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe",
    desc: "Employee timesheet and productivity management system.",
  },
];

const AccordionItem = ({ project, isActive, onMouseEnter }) => {
  return (
    <div
      className={`
        relative h-[420px] rounded-2xl overflow-hidden cursor-pointer
        transition-all duration-700 ease-in-out
        ${isActive ? "w-[380px]" : "w-[70px]"}
      `}
      onMouseEnter={onMouseEnter}
    >
      <img
        src={project.imageUrl}
        alt={project.title}
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black/40"></div>

      <span
        className={`
          absolute text-white text-lg font-semibold whitespace-nowrap
          transition-all duration-300
          ${
            isActive
              ? "bottom-6 left-1/2 -translate-x-1/2 rotate-0"
              : "bottom-24 left-1/2 -translate-x-1/2 rotate-90"
          }
        `}
      >
        {project.title}
      </span>
    </div>
  );
};

export default function ProjectAccordion() {
  const [activeIndex, setActiveIndex] = useState(2);

   return (
    <div className="flex items-center justify-center gap-4 max-w-6xl mx-auto">
      {projects.map((project, index) => (
        <AccordionItem
          key={project.id}
          project={project}
          isActive={index === activeIndex}
          onMouseEnter={() => setActiveIndex(index)}
        />
      ))}
    </div>
  );
}
"use client";

import { SubjectCard } from "./subject-card";
import { BookOpen, Calculator, FlaskConical, Languages, Palette, MoonStar } from "lucide-react";

export function SubjectsGrid() {
  const subjects = [
    {
      title: "العلوم",
      icon: FlaskConical,
      colorVariant: "green" as const,
    },
    {
      title: "الرياضيات",
      icon: Calculator,
      colorVariant: "blue" as const,
    },
    {
      title: "لغتي",
      icon: BookOpen,
      colorVariant: "red" as const,
    },
    {
      title: "المهارات الحياتية والأسرية",
      icon: Palette,
      colorVariant: "yellow" as const,
    },
    {
      title: "اللغة الإنجليزية",
      icon: Languages,
      colorVariant: "orange" as const,
    },
    {
      title: "الدراسات الإسلامية",
      icon: MoonStar,
      colorVariant: "teal" as const,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px] w-full   p-[30px]">
      {subjects.map((subject, index) => (
        <SubjectCard 
          key={index}
          title={subject.title}
          icon={subject.icon}
          colorVariant={subject.colorVariant}
        />
      ))}
    </div>
  );
}

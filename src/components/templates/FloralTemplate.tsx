"use client";

import React from "react";
import { ResumeData } from "@/types";

export const FloralTemplate = ({ data }: { data: ResumeData }) => {
  return (
    <div className="pdf-container bg-floral-cream px-16 py-20 h-full shadow-lg relative overflow-hidden text-floral-dark font-serif">
      {/* Floral Border Simulation */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-accent/20 rounded-bl-[100px] -z-0 blur-2xl" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/20 rounded-tr-[100px] -z-0 blur-2xl" />

      <div className="relative z-10 flex flex-col items-center text-center gap-12 border-2 border-accent/30 p-12 h-full">
        <div className="flex flex-col gap-4">
           <h1 className="text-5xl font-bold tracking-tight">{data.personalInfo.fullName || "John Doe"}</h1>
           <div className="flex gap-4 text-accent font-sans font-bold text-xs uppercase tracking-widest justify-center">
              <span>{data.personalInfo.email}</span>
              <span>•</span>
              <span>{data.personalInfo.phone}</span>
           </div>
        </div>

        {data.personalInfo.summary && (
          <div className="max-w-xl">
             <p className="italic text-lg text-floral-dark/80 leading-relaxed font-serif">
               "{data.personalInfo.summary}"
             </p>
          </div>
        )}

        <div className="w-full grid grid-cols-1 gap-12 text-start">
           {data.experience.length > 0 && (
             <div className="flex flex-col gap-6">
                <h2 className="text-2xl font-bold border-b border-accent/20 pb-2">Experience</h2>
                <div className="flex flex-col gap-8">
                   {data.experience.map(exp => (
                     <div key={exp.id} className="flex flex-col gap-2">
                        <div className="flex justify-between items-baseline">
                           <h3 className="text-xl font-bold">{exp.position}</h3>
                           <span className="text-sm italic text-accent">{exp.startDate} - {exp.endDate}</span>
                        </div>
                        <p className="font-bold text-accent italic">{exp.company}</p>
                        <p className="text-sm leading-relaxed font-sans">{exp.description}</p>
                     </div>
                   ))}
                </div>
             </div>
           )}

           {data.education.length > 0 && (
             <div className="flex flex-col gap-6">
                <h2 className="text-2xl font-bold border-b border-accent/20 pb-2">Education</h2>
                <div className="flex flex-col gap-6">
                   {data.education.map(edu => (
                     <div key={edu.id} className="flex flex-col gap-1">
                        <div className="flex justify-between items-baseline">
                           <h3 className="text-lg font-bold">{edu.degree}</h3>
                           <span className="text-sm italic text-accent">{edu.startDate} - {edu.endDate}</span>
                        </div>
                        <p className="text-sm font-sans">{edu.school}</p>
                     </div>
                   ))}
                </div>
             </div>
           )}
        </div>

        {/* Footer Accent */}
        <div className="mt-auto pt-16 opacity-50">
           <div className="h-1 w-24 bg-accent rounded-full mx-auto" />
        </div>
      </div>
    </div>
  );
};

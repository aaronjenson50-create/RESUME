"use client";

import React from "react";
import { ResumeData } from "@/types";

export const ResumeTemplate1 = ({ data }: { data: ResumeData }) => {
  return (
    <div className="pdf-container bg-white p-12 h-full shadow-lg border border-slate-100 flex flex-col gap-6 text-slate-800">
      {/* Header */}
      <div className="border-b-4 border-slate-900 pb-6 flex justify-between items-end">
        <div className="flex flex-col gap-1">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 uppercase">{data.personalInfo.fullName || "Your Name"}</h1>
          <p className="text-slate-500 font-medium">{data.personalInfo.email} | {data.personalInfo.phone}</p>
          <p className="text-slate-500 text-sm">{data.personalInfo.address}</p>
        </div>
      </div>

      {/* Summary */}
      {data.personalInfo.summary && (
        <div className="flex flex-col gap-2">
          <h2 className="text-sm font-bold border-b border-slate-200 pb-1 uppercase tracking-widest text-slate-900">Professional Summary</h2>
          <p className="text-sm leading-relaxed text-slate-600">{data.personalInfo.summary}</p>
        </div>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <div className="flex flex-col gap-4">
          <h2 className="text-sm font-bold border-b border-slate-200 pb-1 uppercase tracking-widest text-slate-900">Work Experience</h2>
          <div className="flex flex-col gap-6">
            {data.experience.map((exp) => (
              <div key={exp.id} className="flex flex-col gap-1">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-bold text-slate-800">{exp.position}</h3>
                  <span className="text-xs font-semibold text-slate-500 uppercase">{exp.startDate} - {exp.endDate}</span>
                </div>
                <p className="text-sm font-medium text-slate-700 italic">{exp.company}</p>
                <p className="text-sm text-slate-600 leading-snug mt-1">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <div className="flex flex-col gap-4">
          <h2 className="text-sm font-bold border-b border-slate-200 pb-1 uppercase tracking-widest text-slate-900">Education</h2>
          <div className="flex flex-col gap-4">
            {data.education.map((edu) => (
              <div key={edu.id} className="flex flex-col gap-1">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-bold text-slate-800">{edu.degree}</h3>
                  <span className="text-xs font-semibold text-slate-500 uppercase">{edu.startDate} - {edu.endDate}</span>
                </div>
                <p className="text-sm text-slate-600 font-medium">{edu.school}</p>
                {edu.description && <p className="text-xs text-slate-500 mt-1">{edu.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {data.skills.length > 0 && (
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-bold border-b border-slate-200 pb-1 uppercase tracking-widest text-slate-900">Core Skills</h2>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((skill) => (
              <span key={skill.id} className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

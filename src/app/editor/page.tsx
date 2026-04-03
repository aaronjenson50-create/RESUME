"use client";

import React, { useState } from "react";
import { 
  User, 
  BookOpen, 
  Briefcase, 
  Sparkles, 
  Layout, 
  Download, 
  Plus, 
  Minus,
  ZoomIn,
  ZoomOut,
  Monitor,
  Smartphone,
  Loader2
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ResumeData, Education, Experience, Skill } from "@/types";
import { ResumeTemplate1 } from "@/components/templates/ResumeTemplate1";
import { FloralTemplate } from "@/components/templates/FloralTemplate";
import { motion } from "framer-motion";
import { renderToStaticMarkup } from "react-dom/server";

export default function EditorPage() {
  const [data, setData] = useState<ResumeData>({
    personalInfo: {
      fullName: "",
      email: "",
      phone: "",
      address: "",
      summary: "",
    },
    education: [],
    experience: [],
    skills: [],
    template: "modernist",
  });

  const [activeTab, setActiveTab] = useState("personal");
  const [zoom, setZoom] = useState(100);
  const [previewMode, setPreviewMode] = useState<"desktop" | "mobile">("desktop");
  const [isGenerating, setIsGenerating] = useState(false);

  const tabs = [
    { id: "personal", label: "Profile", icon: <User className="h-4 w-4" /> },
    { id: "education", label: "Education", icon: <BookOpen className="h-4 w-4" /> },
    { id: "experience", label: "Experience", icon: <Briefcase className="h-4 w-4" /> },
    { id: "skills", label: "Skills", icon: <Sparkles className="h-4 w-4" /> },
    { id: "template", label: "Template", icon: <Layout className="h-4 w-4" /> }
  ];

  const handlePersonalUpdate = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setData(prev => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [name]: value
      }
    }));
  };

  const addEducation = () => {
    const newEdu: Education = {
      id: Math.random().toString(36).substr(2, 9),
      school: "",
      degree: "",
      startDate: "",
      endDate: "",
      description: ""
    };
    setData(prev => ({ ...prev, education: [...prev.education, newEdu] }));
  };

  const addExperience = () => {
    const newExp: Experience = {
      id: Math.random().toString(36).substr(2, 9),
      company: "",
      position: "",
      startDate: "",
      endDate: "",
      description: ""
    };
    setData(prev => ({ ...prev, experience: [...prev.experience, newExp] }));
  };

  const addSkill = () => {
    const newSkill: Skill = {
      id: Math.random().toString(36).substr(2, 9),
      name: "",
      level: 3
    };
    setData(prev => ({ ...prev, skills: [...prev.skills, newSkill] }));
  };

  const updateItem = (type: "education" | "experience" | "skills", id: string, field: string, value: string | number) => {
    setData(prev => ({
      ...prev,
      [type]: (prev[type] as any).map((item: any) => 
        item.id === id ? { ...item, [field]: value } : item
      )
    }));
  };

  const removeItem = (type: "education" | "experience" | "skills", id: string) => {
    setData(prev => ({
      ...prev,
      [type]: (prev[type] as any).filter((item: any) => item.id !== id)
    }));
  };

  const handleDownload = async () => {
    try {
      setIsGenerating(true);
      const Template = data.template === "floral" ? FloralTemplate : ResumeTemplate1;
      const html = renderToStaticMarkup(<Template data={data} />);
      
      // We wrap the template in full HTML structure including tailwind styles
      const fullHtml = `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="UTF-8">
            <script src="https://cdn.tailwindcss.com"></script>
            <style>
              body { margin: 0; padding: 0; background: white; }
              .pdf-container { width: 210mm; min-height: 297mm; }
            </style>
          </head>
          <body>
            ${html}
          </body>
        </html>
      `;

      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ html: fullHtml })
      });

      if (!response.ok) throw new Error("Failed to generate PDF");

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `${data.personalInfo.fullName || "resume"}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error(error);
      alert("Failed to generate PDF. Check if you have installed puppeteer.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex h-screen bg-[#f8fafc] overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className="w-20 md:w-64 border-r border-slate-200 bg-white flex flex-col items-center py-8">
        <div className="mb-12 flex flex-col items-center gap-2">
          <div className="h-10 w-10 bg-primary flex items-center justify-center rounded-xl shadow-lg">
            <Layout className="text-white h-5 w-5" />
          </div>
          <span className="hidden md:block font-bold tracking-tight text-xl">VivaDocs</span>
        </div>

        <nav className="flex flex-col gap-4 w-full px-4">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 p-3 rounded-2xl w-full transition-all duration-300 ${
                activeTab === tab.id 
                ? "bg-primary text-white shadow-xl translate-x-2" 
                : "text-slate-500 hover:bg-slate-50"
              }`}
            >
              <div className="h-6 w-6 flex items-center justify-center">{tab.icon}</div>
              <span className="hidden md:block font-medium text-sm">{tab.label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto w-full px-4 border-t border-slate-100 pt-8">
          <Button 
            variant="accent" 
            isLoading={isGenerating} 
            onClick={handleDownload}
            className="w-full rounded-2xl h-14 font-bold flex gap-2 group shadow-xl"
          >
             {isGenerating ? <Loader2 className="animate-spin h-5 w-5" /> : <Download className="h-5 w-5 group-hover:translate-y-1 transition-transform" />} 
             <span className="hidden md:inline">Download</span>
          </Button>
        </div>
      </aside>

      {/* Editor Content (Form) */}
      <main className="flex-1 overflow-y-auto no-scrollbar scroll-smooth p-6 md:p-12">
        <div className="max-w-3xl mx-auto space-y-12">
             <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold tracking-tight text-slate-900 capitalize">{activeTab} Details</h1>
                  <p className="text-slate-500 mt-1">Fill in your information to see the live update.</p>
                </div>
                {activeTab !== "personal" && activeTab !== "template" && (
                  <Button onClick={
                    activeTab === "education" ? addEducation : 
                    activeTab === "experience" ? addExperience : 
                    addSkill
                  } variant="outline" size="sm" className="rounded-full gap-2">
                    <Plus className="h-4 w-4" /> Add Item
                  </Button>
                )}
             </div>

             <div className="grid gap-8">
                {activeTab === "personal" && (
                  <Card className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Full Name</label>
                        <input
                          name="fullName"
                          value={data.personalInfo.fullName}
                          onChange={handlePersonalUpdate}
                          className="w-full p-4 rounded-xl border border-slate-100 bg-slate-50/50 focus:ring-2 focus:ring-primary focus:bg-white outline-none transition-all placeholder:text-slate-300"
                          placeholder="John Doe"
                        />
                      </div>
                      <div className="space-y-2">
                         <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Email Address</label>
                         <input
                          name="email"
                          type="email"
                          value={data.personalInfo.email}
                          onChange={handlePersonalUpdate}
                          className="w-full p-4 rounded-xl border border-slate-100 bg-slate-50/50 focus:ring-2 focus:ring-primary focus:bg-white outline-none transition-all"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                         <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Phone</label>
                         <input
                          name="phone"
                          value={data.personalInfo.phone}
                          onChange={handlePersonalUpdate}
                          className="w-full p-4 rounded-xl border border-slate-100 bg-slate-50/50 focus:ring-2 focus:ring-primary focus:bg-white outline-none transition-all"
                          placeholder="+1 234 567 890"
                        />
                      </div>
                      <div className="space-y-2">
                         <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Address</label>
                         <input
                          name="address"
                          value={data.personalInfo.address}
                          onChange={handlePersonalUpdate}
                          className="w-full p-4 rounded-xl border border-slate-100 bg-slate-50/50 focus:ring-2 focus:ring-primary focus:bg-white outline-none transition-all"
                          placeholder="Mumbai, Maharashtra"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                       <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Summary</label>
                       <textarea
                        name="summary"
                        rows={6}
                        value={data.personalInfo.summary}
                        onChange={handlePersonalUpdate}
                        className="w-full p-4 rounded-xl border border-slate-100 bg-slate-50/50 focus:ring-2 focus:ring-primary focus:bg-white outline-none transition-all resize-none"
                        placeholder="Briefly describe your profile and goals..."
                      />
                    </div>
                  </Card>
                )}

                {activeTab === "education" && (
                   <div className="space-y-6">
                      {data.education.length === 0 && (
                        <div className="text-center py-20 bg-white rounded-[2rem] border border-dashed border-slate-200">
                           <p className="text-slate-400">No education entries yet.</p>
                           <Button variant="link" onClick={addEducation}>Add your first degree</Button>
                        </div>
                      )}
                      {data.education.map((edu) => (
                        <Card key={edu.id} className="relative group">
                          <button 
                            onClick={() => removeItem("education", edu.id)}
                            className="absolute -top-3 -right-3 h-8 w-8 bg-white border border-slate-200 rounded-full flex items-center justify-center text-red-500 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">School / University</label>
                              <input
                                value={edu.school}
                                onChange={(e) => updateItem("education", edu.id, "school", e.target.value)}
                                className="w-full bg-slate-50/50 p-3 rounded-xl border border-slate-100 outline-none"
                                placeholder="University of Mumbai"
                              />
                            </div>
                            <div className="space-y-2">
                              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Degree / Certificate</label>
                              <input
                                value={edu.degree}
                                onChange={(e) => updateItem("education", edu.id, "degree", e.target.value)}
                                className="w-full bg-slate-50/50 p-3 rounded-xl border border-slate-100 outline-none"
                                placeholder="B.Sc. in Computer Science"
                              />
                            </div>
                          </div>
                   
                          <div className="grid grid-cols-2 gap-6 mt-6">
                             <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Start Date</label>
                                <input
                                  value={edu.startDate}
                                  onChange={(e) => updateItem("education", edu.id, "startDate", e.target.value)}
                                  className="w-full bg-slate-50/50 p-3 rounded-xl border border-slate-100 outline-none"
                                  placeholder="2018"
                                />
                             </div>
                             <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">End Date</label>
                                <input
                                  value={edu.endDate}
                                  onChange={(e) => updateItem("education", edu.id, "endDate", e.target.value)}
                                  className="w-full bg-slate-50/50 p-3 rounded-xl border border-slate-100 outline-none"
                                  placeholder="2022"
                                />
                             </div>
                          </div>
                        </Card>
                      ))}
                   </div>
                )}

                {activeTab === "experience" && (
                   <div className="space-y-6">
                      {data.experience.length === 0 && (
                        <div className="text-center py-20 bg-white rounded-[2rem] border border-dashed border-slate-200">
                           <p className="text-slate-400">No work experience yet.</p>
                           <Button variant="link" onClick={addExperience}>Add your first job</Button>
                        </div>
                      )}
                      {data.experience.map((exp) => (
                        <Card key={exp.id} className="relative group">
                          <button 
                             onClick={() => removeItem("experience", exp.id)}
                             className="absolute -top-3 -right-3 h-8 w-8 bg-white border border-slate-200 rounded-full flex items-center justify-center text-red-500 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                             <Minus className="h-4 w-4" />
                          </button>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                             <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Company Name</label>
                                <input
                                  value={exp.company}
                                  onChange={(e) => updateItem("experience", exp.id, "company", e.target.value)}
                                  className="w-full bg-slate-50/50 p-3 rounded-xl border border-slate-100 outline-none"
                                  placeholder="Google Inc."
                                />
                             </div>
                             <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Position / Title</label>
                                <input
                                  value={exp.position}
                                  onChange={(e) => updateItem("experience", exp.id, "position", e.target.value)}
                                  className="w-full bg-slate-50/50 p-3 rounded-xl border border-slate-100 outline-none"
                                  placeholder="Senior Developer"
                                />
                             </div>
                          </div>
                   
                          <div className="grid grid-cols-2 gap-6 mt-6">
                             <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Start Date</label>
                                <input
                                  value={exp.startDate}
                                  onChange={(e) => updateItem("experience", exp.id, "startDate", e.target.value)}
                                  className="w-full bg-slate-50/50 p-3 rounded-xl border border-slate-100 outline-none"
                                  placeholder="Jan 2023"
                                />
                             </div>
                             <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">End Date</label>
                                <input
                                  value={exp.endDate}
                                  onChange={(e) => updateItem("experience", exp.id, "endDate", e.target.value)}
                                  className="w-full bg-slate-50/50 p-3 rounded-xl border border-slate-100 outline-none"
                                  placeholder="Present"
                                />
                             </div>
                          </div>

                          <div className="space-y-2 mt-6">
                             <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Description</label>
                             <textarea
                                value={exp.description}
                                onChange={(e) => updateItem("experience", exp.id, "description", e.target.value)}
                                className="w-full bg-slate-50/50 p-3 rounded-xl border border-slate-100 outline-none min-h-[120px]"
                                placeholder="Describe your achievements..."
                             />
                          </div>
                        </Card>
                      ))}
                   </div>
                )}

                {activeTab === "skills" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {data.skills.map((skill) => (
                      <Card key={skill.id} className="relative flex items-center justify-between p-4 px-6 group transition-all hover:border-accent">
                         <div className="flex-1 flex flex-col gap-1">
                           <input
                              value={skill.name}
                              onChange={(e) => updateItem("skills", skill.id, "name", e.target.value)}
                              className="w-full bg-transparent p-0 border-none outline-none font-bold text-slate-900 placeholder:text-slate-300"
                              placeholder="Python, React..."
                           />
                           <div className="flex gap-1 mt-2">
                              {[1,2,3,4,5].map(lvl => (
                                <button 
                                  key={lvl}
                                  onClick={() => updateItem("skills", skill.id, "level", lvl)}
                                  className={`h-2 flex-1 rounded-full ${skill.level >= lvl ? "bg-accent" : "bg-slate-100"}`}
                                />
                              ))}
                           </div>
                         </div>
                         <button 
                            onClick={() => removeItem("skills", skill.id)}
                            className="ml-6 h-8 w-8 flex items-center justify-center text-slate-300 hover:text-red-500 transition-colors"
                         >
                            <Minus className="h-4 w-4" />
                         </button>
                      </Card>
                    ))}
                    <button 
                      onClick={addSkill}
                      className="h-20 flex flex-col items-center justify-center gap-1 bg-accent/5 hover:bg-accent/10 border-2 border-dashed border-accent/20 rounded-2xl transition-all group"
                    >
                       <Plus className="h-6 w-6 text-accent group-hover:scale-125 transition-transform" />
                       <span className="text-xs font-bold uppercase tracking-widest text-accent">Add Skill</span>
                    </button>
                  </div>
                )}

                {activeTab === "template" && (
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {[
                        { id: "modernist", name: "Modernist", color: "bg-slate-50" },
                        { id: "floral", name: "Floral Bloom", color: "bg-orange-50/50" },
                        { id: "corporate", name: "Corporate", color: "bg-blue-50/50" }
                      ].map(tpl => (
                        <button
                          key={tpl.id}
                          onClick={() => setData(prev => ({ ...prev, template: tpl.id }))}
                          className={`flex flex-col gap-3 group text-start ${data.template === tpl.id ? "scale-105" : ""}`}
                        >
                          <div className={`aspect-[1/1.4] rounded-2xl border-4 transition-all overflow-hidden ${
                            data.template === tpl.id ? "border-primary shadow-2xl" : "border-white border-opacity-0 hover:border-white/50 shadow-md"
                          }`}>
                             <div className={`w-full h-full p-2 flex flex-col gap-2 ${tpl.color}`}>
                                <div className="h-4 w-1/2 bg-slate-200 rounded" />
                                <div className="h-2 w-full bg-slate-200 rounded" />
                                <div className="h-2 w-3/4 bg-slate-200 rounded" />
                                <div className="mt-auto h-2 w-1/4 bg-slate-300 rounded self-end" />
                             </div>
                          </div>
                          <span className="text-sm font-bold capitalize text-center w-full">{tpl.name}</span>
                        </button>
                      ))}
                   </div>
                )}
             </div>
        </div>
      </main>

      {/* Preview Section */}
      <section className="hidden lg:flex w-full md:w-[600px] border-l border-slate-200 bg-slate-100 flex-col overflow-hidden relative">
        <div className="p-4 border-b border-slate-200 bg-white flex items-center justify-between z-10 glass">
          <div className="flex gap-2 p-1 bg-slate-100 rounded-xl border border-slate-200">
             <button 
               onClick={() => setPreviewMode("desktop")}
               className={`p-2 rounded-lg ${previewMode === "desktop" ? "bg-white shadow text-primary" : "text-slate-400"}`}
             >
               <Monitor className="h-4 w-4" />
             </button>
             <button 
               onClick={() => setPreviewMode("mobile")}
               className={`p-2 rounded-lg ${previewMode === "mobile" ? "bg-white shadow text-primary" : "text-slate-400"}`}
             >
               <Smartphone className="h-4 w-4" />
             </button>
          </div>

          <div className="flex items-center gap-4">
             <div className="flex items-center gap-1 bg-slate-100 rounded-xl px-2">
                <button onClick={() => setZoom(prev => Math.max(50, prev - 10))} className="p-2 text-slate-400 hover:text-primary"><ZoomOut className="h-4 w-4" /></button>
                <span className="text-xs font-bold w-12 text-center text-slate-600">{zoom}%</span>
                <button onClick={() => setZoom(prev => Math.min(150, prev + 10))} className="p-2 text-slate-400 hover:text-primary"><ZoomIn className="h-4 w-4" /></button>
             </div>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-12 flex justify-center bg-[#f0f2f5] no-scrollbar">
           <motion.div 
             animate={{ 
               scale: zoom / 100,
               width: previewMode === "desktop" ? "210mm" : "320px",
               height: previewMode === "desktop" ? "297mm" : "auto"
             }}
             transition={{ duration: 0.5, type: "spring" }}
             className="origin-top"
           >
             {data.template === "floral" ? <FloralTemplate data={data} /> : <ResumeTemplate1 data={data} />}
           </motion.div>
        </div>
      </section>

      {/* Mobile Preview Toggle (Floating Button) */}
      <div className="lg:hidden fixed bottom-6 right-6">
        <Button variant="primary" size="lg" className="rounded-full shadow-2xl p-0 h-16 w-16">
           <Layout className="h-6 w-6" />
        </Button>
      </div>
    </div>
  );
}

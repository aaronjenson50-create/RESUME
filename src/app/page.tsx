"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  FileText, 
  Sparkles, 
  Download, 
  Zap, 
  ShieldCheck, 
  Layout, 
  ArrowRight,
  Plus
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";

export default function LandingPage() {
  const features = [
    {
      title: "Fast Generation",
      description: "Create professional documents in under 2 minutes with our real-time editor.",
      icon: <Zap className="h-6 w-6 text-orange-500" />
    },
    {
      title: "Premium Templates",
      description: "Handcrafted layouts from minimal resumes to floral certificate borders.",
      icon: <Layout className="h-6 w-6 text-blue-500" />
    },
    {
      title: "Privacy First",
      description: "No sign-up required. Your data never leaves your browser unless you save it.",
      icon: <ShieldCheck className="h-6 w-6 text-green-500" />
    }
  ];

  const templates = [
    { title: "The Modernist", category: "Resume", style: "Minimal" },
    { title: "Floral Bloom", category: "Certificate", style: "Artistic" },
    { title: "Corporate Edge", category: "Report", style: "Professional" },
    { title: "Emerald Texture", category: "Document", style: "Textured" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <nav className="fixed w-full z-50 border-b border-white/10 glass px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-10 w-10 bg-primary flex items-center justify-center rounded-xl">
            <FileText className="text-white h-6 w-6" />
          </div>
          <span className="text-xl font-bold tracking-tight">VivaDocs</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="#templates" className="hover:text-accent transition-colors">Templates</Link>
          <Link href="#features" className="hover:text-accent transition-colors">Features</Link>
          <Link href="/editor">
            <Button variant="primary" size="sm" className="rounded-full">
              Get Started <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-24 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 w-full h-full max-w-7xl blur-3xl opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent rounded-full animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-200 rounded-full animate-pulse" />
        </div>

        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center gap-8"
          >
            <div className="inline-flex items-center gap-2 bg-accent/10 py-1.5 px-4 rounded-full border border-accent/20">
              <Sparkles className="h-4 w-4 text-accent" />
              <span className="text-xs font-bold text-accent uppercase tracking-widest">Premium AI PDF Engine</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tight max-w-4xl leading-[1.1]">
              Create Beautiful Documents <span className="text-accent italic">Instantly</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted max-w-2xl leading-relaxed">
              Professional resumes, elegant certificates, and structured reports built with precision. 
              No design skills needed. No sign-up friction. Just downloads.
            </p>

            <div className="flex flex-col md:flex-row items-center gap-4 mt-4">
              <Link href="/editor">
                <Button size="lg" className="rounded-full px-12 group">
                  Start Creating Now 
                  <Plus className="ml-3 h-5 w-5 group-hover:rotate-90 transition-transform" />
                </Button>
              </Link>
              <Link href="#templates">
                <Button variant="outline" size="lg" className="rounded-full px-12">
                  View Templates
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Interactive Preview Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="mt-20 relative mx-auto max-w-5xl group"
          >
            <div className="absolute -inset-4 bg-gradient-to-tr from-accent/20 to-blue-200/20 blur-2xl -z-10 transition-all group-hover:scale-105" />
            <div className="bg-white/80 rounded-[2.5rem] border border-white p-4 shadow-2xl overflow-hidden glass">
              <div className="bg-slate-50 rounded-[1.8rem] aspect-[16/9] border border-slate-100 flex items-center justify-center relative overflow-hidden">
                <div className="grid grid-cols-12 w-full h-full">
                  <div className="col-span-4 border-r border-slate-200 p-8 flex flex-col gap-4">
                    <div className="h-4 w-1/2 bg-slate-200 rounded animate-pulse" />
                    <div className="h-10 w-full bg-slate-100 rounded-xl" />
                    <div className="h-10 w-full bg-slate-100 rounded-xl" />
                    <div className="h-32 w-full bg-slate-100 rounded-xl mt-4" />
                  </div>
                  <div className="col-span-8 p-12 bg-white flex flex-col gap-6 items-center justify-center">
                    <div className="w-[80%] aspect-[1/1.41] bg-white border border-slate-100 shadow-xl rounded-sm p-8 flex flex-col gap-4">
                       <div className="h-8 w-1/3 bg-slate-200 rounded self-center" />
                       <div className="h-2 w-full bg-slate-50 rounded" />
                       <div className="h-2 w-full bg-slate-50 rounded" />
                       <div className="h-2 w-3/4 bg-slate-50 rounded" />
                       <div className="mt-8 flex gap-4">
                         <div className="h-12 w-12 bg-accent/10 rounded-full" />
                         <div className="flex-1 flex flex-col gap-2 justify-center">
                            <div className="h-2 w-1/2 bg-slate-100 rounded" />
                            <div className="h-2 w-1/4 bg-slate-100 rounded" />
                         </div>
                       </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-32 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Everything you need, nothing you don't.</h2>
            <p className="text-muted text-lg">Focus on your content, let us handle the design and code.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full group hover:translate-y-[-5px] transition-all hover:shadow-xl duration-300">
                  <CardHeader>
                    <div className="h-12 w-12 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-2 group-hover:scale-110 transition-all">
                      {feature.icon}
                    </div>
                    <CardTitle className="text-xl mt-4">{feature.title}</CardTitle>
                    <CardDescription className="text-base text-slate-500 leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Templates Carousel Section */}
      <section id="templates" className="py-32 overflow-hidden bg-white">
        <div className="container mx-auto px-6 mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Premium Templates.</h2>
            <p className="text-muted text-lg">Switch between 15+ professionally designed styles in a single click.</p>
          </div>
          <Link href="/editor">
            <Button variant="outline" className="rounded-full h-14 px-8 border-2">Explore All Templates</Button>
          </Link>
        </div>

        <div className="flex gap-8 overflow-x-auto pb-12 px-6 no-scrollbar">
          {templates.map((template, idx) => (
            <motion.div
              key={template.title}
              whileHover={{ scale: 1.02 }}
              className="flex-shrink-0 w-80"
            >
              <div className="aspect-[1/1.3] bg-slate-50 rounded-[2rem] border border-slate-100 shadow-sm relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-6 left-6 right-6 p-4">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">{template.category}</span>
                  <h4 className="text-xl font-bold mb-4">{template.title}</h4>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-slate-900 text-white">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="h-10 w-10 bg-accent flex items-center justify-center rounded-xl">
                <FileText className="text-white h-6 w-6" />
              </div>
              <span className="text-2xl font-bold tracking-tight">VivaDocs</span>
            </div>
            <p className="text-slate-400 max-w-sm">The world's easiest way to generate pixel-perfect documents. No sign-up, no hidden fees, just professional results.</p>
          </div>
          <div>
            <h5 className="font-bold mb-6 text-lg">Product</h5>
            <ul className="flex flex-col gap-4 text-slate-400">
              <li><Link href="/editor" className="hover:text-accent">Editor</Link></li>
              <li><Link href="#templates" className="hover:text-accent">Templates</Link></li>
              <li><Link href="/pricing" className="hover:text-accent">Pricing (Free)</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold mb-6 text-lg">Legal</h5>
            <ul className="flex flex-col gap-4 text-slate-400">
              <li><Link href="/privacy" className="hover:text-accent">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-accent">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}

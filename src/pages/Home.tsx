import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Code, Database, BrainCircuit, Globe, LineChart, MessageSquare, CheckCircle2 } from "lucide-react";

export default function Home() {
  const features = [
    { icon: <Globe className="w-6 h-6 text-blue-400" />, title: "Custom Web Applications", desc: "Scalable, secure, and beautiful web apps built with modern React frameworks." },
    { icon: <BrainCircuit className="w-6 h-6 text-indigo-400" />, title: "Generative AI Solutions", desc: "Custom AI agents, LLM integrations, and intelligent chatbots for your business." },
    { icon: <Database className="w-6 h-6 text-cyan-400" />, title: "Enterprise ERP Systems", desc: "Streamline your operations with tailored enterprise resource planning software." },
    { icon: <LineChart className="w-6 h-6 text-purple-400" />, title: "Analytics & Dashboards", desc: "Make data-driven decisions with interactive Power BI and custom dashboards." }
  ];

  return (
    <AppLayout>
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-[-2]">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
            alt="Hero background" 
            className="w-full h-full object-cover opacity-40 mix-blend-screen"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background z-[-1]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              Empowering Digital Transformation
            </span>
            <h1 className="text-5xl md:text-7xl font-bold font-display tracking-tight mb-6 max-w-4xl mx-auto leading-tight">
              Building <span className="text-gradient">Tomorrow's Software</span> Today
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              We design and develop premium web applications, enterprise systems, and custom AI solutions that drive real business growth.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact">
                <Button size="lg" className="h-12 px-8 text-base bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/25 w-full sm:w-auto">
                  Start Your Project
                </Button>
              </Link>
              <Link href="/services">
                <Button size="lg" variant="outline" className="h-12 px-8 text-base bg-background/50 backdrop-blur-sm border-border/50 hover:bg-secondary w-full sm:w-auto">
                  Explore Services <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-card/30 border-y border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Expertise</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">End-to-end technical capabilities to bring your vision to life.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border/50 rounded-2xl p-6 hover:border-primary/50 transition-all card-glow group"
              >
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Partner With TechForge?</h2>
              <p className="text-muted-foreground mb-8 text-lg">
                We don't just write code; we solve business problems. Our engineering team acts as an extension of your company, ensuring quality and transparency at every step.
              </p>
              
              <ul className="space-y-4">
                {["Senior-level engineering talent", "Agile and transparent workflow", "Focus on scalable architecture", "Deep expertise in modern AI tooling"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              
              <div className="mt-10">
                <Link href="/about">
                  <Button variant="link" className="p-0 text-primary hover:text-primary/80">
                    Learn more about our team <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="flex-1 w-full">
              <div className="relative rounded-2xl overflow-hidden border border-border/50 shadow-2xl aspect-square lg:aspect-auto lg:h-[500px]">
                <img 
                  src={`${import.meta.env.BASE_URL}images/ai-agent.png`} 
                  alt="AI Technology" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 p-6 bg-glass rounded-xl">
                  <div className="flex items-center gap-4">
                    <div className="bg-primary/20 p-3 rounded-lg">
                      <Code className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">Modern Stack</h4>
                      <p className="text-sm text-muted-foreground">React, Node, Python, Vector DBs</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-900/40 to-indigo-900/40 border border-primary/20 rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
            <h2 className="text-3xl md:text-5xl font-bold mb-6 relative z-10">Ready to build something amazing?</h2>
            <p className="text-lg text-blue-100/80 max-w-2xl mx-auto mb-10 relative z-10">
              Whether you need a new web application, an AI integration, or a complete digital overhaul, we're here to help.
            </p>
            <div className="relative z-10">
              <Link href="/contact">
                <Button size="lg" className="h-14 px-10 text-lg bg-primary hover:bg-primary/90 text-white shadow-xl shadow-primary/25">
                  Request a Free Quote
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </AppLayout>
  );
}

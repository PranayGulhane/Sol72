import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Globe, Smartphone, Database, Server, BrainCircuit, BarChart3, Bot, LayoutTemplate, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: <Globe className="w-8 h-8 text-blue-400" />,
    title: "Web Application Development",
    description: "We build fast, secure, and scalable web applications using React, Next.js, and modern backend technologies. From SaaS platforms to internal tools, we deliver code that performs.",
    features: ["Single Page Applications (SPA)", "Progressive Web Apps (PWA)", "Custom SaaS Platforms", "Legacy System Modernization"]
  },
  {
    icon: <BrainCircuit className="w-8 h-8 text-indigo-400" />,
    title: "Generative AI & LLM Integration",
    description: "Harness the power of AI to automate workflows and enhance user experiences. We specialize in building custom agents and integrating OpenAI/Anthropic models into existing systems.",
    features: ["Custom AI Agents", "RAG Pipeline Implementation", "Automated Workflows", "AI-Powered Content Generation"]
  },
  {
    icon: <Server className="w-8 h-8 text-cyan-400" />,
    title: "Enterprise ERP Systems",
    description: "Tailor-made Enterprise Resource Planning systems that fit your exact business processes. Stop adjusting your business to fit generic software.",
    features: ["Inventory Management", "HR & Payroll Modules", "Custom Reporting", "API Integrations"]
  },
  {
    icon: <BarChart3 className="w-8 h-8 text-purple-400" />,
    title: "Data Analytics & Dashboards",
    description: "Transform raw data into actionable insights. We build custom analytics dashboards and implement Power BI solutions for complex data visualization.",
    features: ["Power BI Implementation", "Real-time Dashboards", "Data Warehousing", "Predictive Analytics"]
  },
  {
    icon: <LayoutTemplate className="w-8 h-8 text-emerald-400" />,
    title: "E-Commerce Development",
    description: "High-conversion e-commerce platforms tailored for B2B and B2C. We build custom storefronts that seamlessly integrate with your inventory and fulfillment systems.",
    features: ["Custom Storefronts", "Payment Gateway Integration", "B2B Wholesale Portals", "Headless Commerce"]
  },
  {
    icon: <Bot className="w-8 h-8 text-pink-400" />,
    title: "Intelligent Chatbots & Voice Agents",
    description: "Provide 24/7 customer support and lead generation with context-aware AI chatbots and voice agents trained specifically on your company's data.",
    features: ["Customer Support Bots", "Lead Qualification Agents", "Voice-Enabled Assistants", "Multi-channel Integration"]
  }
];

export default function Services() {
  return (
    <AppLayout>
      <section className="pt-20 pb-16 border-b border-border/50 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold font-display mb-6">Our Services</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive software engineering and AI capabilities tailored to solve your most complex business challenges.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-8 rounded-3xl bg-card border border-border/50 hover:border-primary/30 transition-colors group"
              >
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    {service.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link href={`/contact?service=${encodeURIComponent(service.title)}`}>
                      <Button variant="outline" className="w-full sm:w-auto hover:bg-primary hover:text-primary-foreground border-border/50">
                        Inquire about this service <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      <section className="py-20 bg-primary/5 border-y border-primary/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Need a custom solution not listed here?</h2>
          <p className="text-muted-foreground mb-8 text-lg">We love tackling unique technical challenges. Let's discuss your specific requirements.</p>
          <Link href="/contact">
            <Button size="lg" className="bg-primary hover:bg-primary/90">Contact Our Engineering Team</Button>
          </Link>
        </div>
      </section>
    </AppLayout>
  );
}

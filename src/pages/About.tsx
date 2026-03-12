import { AppLayout } from "@/components/layout/AppLayout";
import { CheckCircle2, Code2, Users, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <AppLayout>
      <section className="pt-20 pb-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="flex-1 relative z-10">
              <h1 className="text-4xl md:text-6xl font-bold font-display mb-6">
                Engineering <span className="text-gradient">Excellence</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                TechForge was founded on a simple principle: businesses need software that actually works, built by engineers who understand business. We bridge the gap between technical complexity and business outcomes.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-card p-4 rounded-xl border border-border/50">
                  <div className="text-3xl font-bold text-primary mb-1">50+</div>
                  <div className="text-sm text-muted-foreground">Projects Delivered</div>
                </div>
                <div className="bg-card p-4 rounded-xl border border-border/50">
                  <div className="text-3xl font-bold text-primary mb-1">100%</div>
                  <div className="text-sm text-muted-foreground">Client Satisfaction</div>
                </div>
              </div>
            </div>
            <div className="flex-1 w-full">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative rounded-3xl overflow-hidden aspect-[4/3] border border-border shadow-2xl"
              >
                <img 
                  src={`${import.meta.env.BASE_URL}images/about-team.png`} 
                  alt="Our Team" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-card/30 border-y border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">The principles that guide our technical decisions and client relationships.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Code2 className="w-8 h-8" />, title: "Quality Code", desc: "We write clean, maintainable, and well-documented code that stands the test of time." },
              { icon: <Users className="w-8 h-8" />, title: "True Partnership", desc: "We act as your technical co-founders, invested in your product's long-term success." },
              { icon: <Zap className="w-8 h-8" />, title: "Pragmatic Innovation", desc: "We use cutting-edge tech like AI, but only when it provides genuine business value." }
            ].map((val, i) => (
              <div key={i} className="bg-background p-8 rounded-2xl border border-border hover:border-primary/30 transition-colors">
                <div className="w-14 h-14 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6">
                  {val.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{val.title}</h3>
                <p className="text-muted-foreground">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Our Technology Stack</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {['React', 'Next.js', 'Node.js', 'Python', 'PostgreSQL', 'AWS', 'Docker', 'OpenAI API', 'LangChain', 'Power BI', 'TypeScript', 'Tailwind CSS'].map((tech, i) => (
              <div key={i} className="bg-card py-4 px-6 rounded-xl border border-border/50 text-center font-medium text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors">
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>
    </AppLayout>
  );
}

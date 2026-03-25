"use client";
import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { Mail, Phone, MapPin, Loader2, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const { toast } = useToast();
  const [contactLoading, setContactLoading] = useState(false);
  const [quoteLoading, setQuoteLoading] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);
  const [quoteSuccess, setQuoteSuccess] = useState(false);

  const [cForm, setCForm] = useState({ name: "", email: "", company: "", service: "", message: "" });
  const [qForm, setQForm] = useState({ name: "", email: "", company: "", projectType: "", budget: "", timeline: "", description: "" });

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactLoading(true);
    try {
      const res = await fetch("/api/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cForm),
      });
      if (!res.ok) throw new Error("Failed");
      setContactSuccess(true);
      toast({ title: "Message sent!", description: "We'll get back to you shortly." });
    } catch {
      toast({ variant: "destructive", title: "Error", description: "Failed to send message. Please try again." });
    } finally {
      setContactLoading(false);
    }
  };

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setQuoteLoading(true);
    try {
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(qForm),
      });
      if (!res.ok) throw new Error("Failed");
      setQuoteSuccess(true);
      toast({ title: "Quote request sent!", description: "Our team will review your requirements." });
    } catch {
      toast({ variant: "destructive", title: "Error", description: "Failed to submit request." });
    } finally {
      setQuoteLoading(false);
    }
  };

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold font-display mb-6">Let's Talk</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Whether you have a quick question or a massive project in mind, our team is ready to assist you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-card p-8 rounded-3xl border border-border">
              <h3 className="text-xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg"><Mail className="w-5 h-5 text-primary" /></div>
                  <div>
                    <div className="text-sm font-medium text-muted-foreground">Email us at</div>
                    <a href="mailto:hello@solution72.com" className="text-foreground hover:text-primary transition-colors">hello@solution72.com</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg"><Phone className="w-5 h-5 text-primary" /></div>
                  <div>
                    <div className="text-sm font-medium text-muted-foreground">Call us at</div>
                    <a href="tel:+15551234567" className="text-foreground hover:text-primary transition-colors">+1 (555) 123-4567</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg"><MapPin className="w-5 h-5 text-primary" /></div>
                  <div>
                    <div className="text-sm font-medium text-muted-foreground">Visit us</div>
                    <div className="text-foreground">123 Innovation Drive<br/>Tech District, SF 94105</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <Tabs defaultValue="contact" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-8 h-12 bg-card border border-border">
                <TabsTrigger value="contact" className="text-base data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg">General Inquiry</TabsTrigger>
                <TabsTrigger value="quote" className="text-base data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg">Request a Quote</TabsTrigger>
              </TabsList>

              <TabsContent value="contact" className="bg-card p-6 md:p-8 rounded-3xl border border-border">
                {contactSuccess ? (
                  <div className="text-center py-12">
                    <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold mb-2">Message Received</h3>
                    <p className="text-muted-foreground mb-6">Thank you for reaching out. We will get back to you within 24 hours.</p>
                    <Button onClick={() => setContactSuccess(false)} variant="outline">Send another message</Button>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="c-name">Full Name *</Label>
                        <Input id="c-name" required value={cForm.name} onChange={e => setCForm({...cForm, name: e.target.value})} className="bg-background" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="c-email">Email Address *</Label>
                        <Input id="c-email" type="email" required value={cForm.email} onChange={e => setCForm({...cForm, email: e.target.value})} className="bg-background" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="c-company">Company</Label>
                        <Input id="c-company" value={cForm.company} onChange={e => setCForm({...cForm, company: e.target.value})} className="bg-background" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="c-service">Service of Interest</Label>
                        <Select value={cForm.service} onValueChange={v => setCForm({...cForm, service: v})}>
                          <SelectTrigger className="bg-background"><SelectValue placeholder="Select a service" /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="web">Web Development</SelectItem>
                            <SelectItem value="ai">AI & Chatbots</SelectItem>
                            <SelectItem value="erp">ERP Systems</SelectItem>
                            <SelectItem value="data">Data Analytics</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="c-message">Message *</Label>
                      <Textarea id="c-message" required rows={5} value={cForm.message} onChange={e => setCForm({...cForm, message: e.target.value})} className="bg-background resize-none" />
                    </div>
                    <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 text-white" disabled={contactLoading}>
                      {contactLoading ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Sending...</> : "Send Message"}
                    </Button>
                  </form>
                )}
              </TabsContent>

              <TabsContent value="quote" className="bg-card p-6 md:p-8 rounded-3xl border border-border">
                {quoteSuccess ? (
                  <div className="text-center py-12">
                    <CheckCircle2 className="w-16 h-16 text-primary mx-auto mb-4" />
                    <h3 className="text-2xl font-bold mb-2">Quote Request Submitted</h3>
                    <p className="text-muted-foreground mb-6">Our engineering team will review your project details and prepare an estimate.</p>
                    <Button onClick={() => setQuoteSuccess(false)} variant="outline">Submit another request</Button>
                  </div>
                ) : (
                  <form onSubmit={handleQuoteSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="q-name">Full Name *</Label>
                        <Input id="q-name" required value={qForm.name} onChange={e => setQForm({...qForm, name: e.target.value})} className="bg-background" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="q-email">Email Address *</Label>
                        <Input id="q-email" type="email" required value={qForm.email} onChange={e => setQForm({...qForm, email: e.target.value})} className="bg-background" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="q-company">Company Name</Label>
                      <Input id="q-company" value={qForm.company} onChange={e => setQForm({...qForm, company: e.target.value})} className="bg-background" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <Label>Project Type *</Label>
                        <Select value={qForm.projectType} onValueChange={v => setQForm({...qForm, projectType: v})}>
                          <SelectTrigger className="bg-background"><SelectValue placeholder="Select type" /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="New App">New App</SelectItem>
                            <SelectItem value="Modernization">Modernization</SelectItem>
                            <SelectItem value="Integration">Integration</SelectItem>
                            <SelectItem value="Consulting">Consulting</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Estimated Budget</Label>
                        <Select value={qForm.budget} onValueChange={v => setQForm({...qForm, budget: v})}>
                          <SelectTrigger className="bg-background"><SelectValue placeholder="Select budget" /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="< $10k">&lt; $10,000</SelectItem>
                            <SelectItem value="$10k - $50k">$10k - $50k</SelectItem>
                            <SelectItem value="$50k - $100k">$50k - $100k</SelectItem>
                            <SelectItem value="$100k+">$100k+</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Timeline</Label>
                        <Select value={qForm.timeline} onValueChange={v => setQForm({...qForm, timeline: v})}>
                          <SelectTrigger className="bg-background"><SelectValue placeholder="Timeline" /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="ASAP">ASAP</SelectItem>
                            <SelectItem value="1-3 Months">1-3 Months</SelectItem>
                            <SelectItem value="3-6 Months">3-6 Months</SelectItem>
                            <SelectItem value="Flexible">Flexible</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="q-desc">Project Description *</Label>
                      <Textarea id="q-desc" required rows={6} placeholder="Tell us about your goals, features needed, and any technical requirements..." value={qForm.description} onChange={e => setQForm({...qForm, description: e.target.value})} className="bg-background resize-none" />
                    </div>
                    <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 text-white" disabled={quoteLoading}>
                      {quoteLoading ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Submitting...</> : "Request Estimate"}
                    </Button>
                  </form>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

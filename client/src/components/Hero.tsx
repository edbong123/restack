import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-20 pb-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <img 
          src="/images/hero-bg.png" 
          alt="Background" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/50 to-background" />
      </div>

      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Sparkles className="w-4 h-4" />
            <span>AI-Native Infrastructure for SMBs</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight text-foreground animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
            Your AI-Powered <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">
              Business Infrastructure
            </span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            A modular open source back-end that allows you to production-ready website, stores, business solutions and agents by chatting with AI.
          </p>

          {/* Interactive Chat Input */}
          <div className="max-w-2xl mx-auto mt-12 p-2 bg-white/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 animate-in fade-in slide-in-from-bottom-12 duration-700 delay-300 ring-1 ring-black/5">
            <div className="relative flex items-center">
              <div className="absolute left-4 text-muted-foreground">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <Input 
                type="text" 
                placeholder="Build a production ready CRM..." 
                className="w-full pl-12 pr-36 h-14 text-lg bg-transparent border-none focus-visible:ring-0 shadow-none placeholder:text-muted-foreground/60"
              />
              <div className="absolute right-2">
                <Button size="lg" className="h-10 px-6 bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/25 transition-all hover:scale-105">
                  Generate Stack
                </Button>
              </div>
            </div>
          </div>

          {/* Process Flow */}
          <div className="mt-12 max-w-3xl mx-auto text-sm md:text-base text-muted-foreground/80 animate-in fade-in slide-in-from-bottom-12 duration-700 delay-400">
            <p className="leading-relaxed">
              Describe what you need <span className="text-primary font-bold">→</span> detect and deploy open source solutions where you want it. <span className="text-primary font-bold">→</span> access your data and software with AI <span className="text-primary font-bold">→</span> Start vibe coding your apps and interfaces yourself or with a partners.
            </p>
          </div>

          {/* Stack Visualization */}
          <div className="mt-16 relative animate-in fade-in slide-in-from-bottom-16 duration-1000 delay-500">
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
            <img 
              src="/images/dashboard-mockup.png" 
              alt="Restack Dashboard" 
              className="rounded-xl shadow-2xl border border-border/50 mx-auto transform hover:scale-[1.02] transition-transform duration-700"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

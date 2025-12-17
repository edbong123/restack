import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Sparkles, ChevronDown, Plus } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";

export default function Hero() {
  const [selectedTools, setSelectedTools] = useState({
    supabase: true,
    payload: true,
    openwebui: true,
    posthog: true
  });

  const toggleTool = (tool: keyof typeof selectedTools) => {
    setSelectedTools(prev => ({
      ...prev,
      [tool]: !prev[tool]
    }));
  };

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
            <span>From AI to ROI</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight text-foreground animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
            AI-Powered <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">
              Business Infrastructure
            </span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            A modular open source back-end that allows you to start building production-ready website, stores, business solutions and agents in minutes.
          </p>

          {/* Interactive Chat Input */}
          <div className="max-w-2xl mx-auto mt-12 animate-in fade-in slide-in-from-bottom-12 duration-700 delay-300">
            <div className="p-2 bg-white/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 ring-1 ring-black/5 mb-6">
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

            {/* Stack Selection Toggles */}
            <div className="flex flex-wrap items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-500">
              <div className="flex items-center space-x-2 bg-background/50 backdrop-blur-sm px-3 py-1.5 rounded-full border border-border/50 shadow-sm">
                <Checkbox 
                  id="supabase" 
                  checked={selectedTools.supabase}
                  onCheckedChange={() => toggleTool('supabase')}
                />
                <label
                  htmlFor="supabase"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                >
                  Supabase
                </label>
              </div>

              <div className="flex items-center space-x-2 bg-background/50 backdrop-blur-sm px-3 py-1.5 rounded-full border border-border/50 shadow-sm">
                <Checkbox 
                  id="payload" 
                  checked={selectedTools.payload}
                  onCheckedChange={() => toggleTool('payload')}
                />
                <label
                  htmlFor="payload"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                >
                  Payload
                </label>
              </div>

              <div className="flex items-center space-x-2 bg-background/50 backdrop-blur-sm px-3 py-1.5 rounded-full border border-border/50 shadow-sm">
                <Checkbox 
                  id="openwebui" 
                  checked={selectedTools.openwebui}
                  onCheckedChange={() => toggleTool('openwebui')}
                />
                <label
                  htmlFor="openwebui"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                >
                  OpenWebUI
                </label>
              </div>

              <div className="flex items-center space-x-2 bg-background/50 backdrop-blur-sm px-3 py-1.5 rounded-full border border-border/50 shadow-sm">
                <Checkbox 
                  id="posthog" 
                  checked={selectedTools.posthog}
                  onCheckedChange={() => toggleTool('posthog')}
                />
                <label
                  htmlFor="posthog"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                >
                  PostHog
                </label>
              </div>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="h-8 rounded-full px-3 border-dashed border-primary/30 text-muted-foreground hover:text-primary hover:border-primary/60 bg-transparent">
                    <Plus className="w-3.5 h-3.5 mr-1" />
                    More
                    <ChevronDown className="w-3.5 h-3.5 ml-1 opacity-50" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-48">
                  <DropdownMenuItem>
                    <Checkbox id="n8n" className="mr-2" />
                    <label htmlFor="n8n" className="cursor-pointer flex-1">n8n</label>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Checkbox id="keycloak" className="mr-2" />
                    <label htmlFor="keycloak" className="cursor-pointer flex-1">Keycloak</label>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Checkbox id="algolia" className="mr-2" />
                    <label htmlFor="algolia" className="cursor-pointer flex-1">Algolia</label>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Checkbox id="mcp" className="mr-2" />
                    <label htmlFor="mcp" className="cursor-pointer flex-1">MCP</label>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <span className="text-muted-foreground italic text-xs pl-6">Even more...</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Process Flow */}
          <div className="mt-12 max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-12 duration-700 delay-400">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-left md:text-center">
              <div className="flex-1 flex flex-col items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">1</div>
                <p className="text-sm text-muted-foreground">Describe what you need</p>
              </div>
              <ArrowRight className="hidden md:block w-5 h-5 text-muted-foreground/50" />
              <div className="flex-1 flex flex-col items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">2</div>
                <p className="text-sm text-muted-foreground">Detect & deploy open source</p>
              </div>
              <ArrowRight className="hidden md:block w-5 h-5 text-muted-foreground/50" />
              <div className="flex-1 flex flex-col items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">3</div>
                <p className="text-sm text-muted-foreground">Access data with AI</p>
              </div>
              <ArrowRight className="hidden md:block w-5 h-5 text-muted-foreground/50" />
              <div className="flex-1 flex flex-col items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">4</div>
                <p className="text-sm text-muted-foreground">Vibe code your apps</p>
              </div>
            </div>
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

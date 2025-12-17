import { Sparkles, Network, Briefcase, Database, UserPlus } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function AgenticEconomy() {
  return (
    <section className="py-24 bg-gradient-to-b from-background to-secondary/20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container relative">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="secondary" className="mb-4 px-4 py-1 text-sm font-medium bg-primary/10 text-primary border-primary/20">
            Coming Soon
          </Badge>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
            Agentic Service Economy
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Imagine a marketplace where you can plug entire operational capabilities directly into your business. 
            From data enrichment to hiring, access a network of autonomous agents ready to work.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-background/50 backdrop-blur-sm p-8 rounded-2xl border border-border/50 hover:border-primary/30 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Database className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">Data Enrichment</h3>
            <p className="text-muted-foreground">
              Automatically enhance your CRM records with verified contact details, firmographics, and intent signals.
            </p>
          </div>

          <div className="bg-background/50 backdrop-blur-sm p-8 rounded-2xl border border-border/50 hover:border-primary/30 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Briefcase className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">Accounting Services</h3>
            <p className="text-muted-foreground">
              Plug in autonomous bookkeepers that categorize transactions, reconcile accounts, and prepare financial reports.
            </p>
          </div>

          <div className="bg-background/50 backdrop-blur-sm p-8 rounded-2xl border border-border/50 hover:border-primary/30 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <UserPlus className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">Outsourced Hiring</h3>
            <p className="text-muted-foreground">
              Deploy recruiting agents to source candidates, screen resumes, and schedule interviews automatically.
            </p>
          </div>
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 text-muted-foreground bg-secondary/50 px-6 py-3 rounded-full border border-border/50">
            <Network className="w-4 h-4" />
            <span className="text-sm">Connecting businesses to the future of work</span>
          </div>
        </div>
      </div>
    </section>
  );
}

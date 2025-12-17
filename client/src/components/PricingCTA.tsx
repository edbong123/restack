import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export default function PricingCTA() {
  return (
    <section id="pricing" className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white blur-3xl" />
        <div className="absolute top-1/2 right-0 w-64 h-64 rounded-full bg-purple-400 blur-3xl" />
      </div>

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight">
              Ready to own your stack?
            </h2>
            <p className="text-xl text-primary-foreground/80 max-w-xl">
              Join the SMBs who have stopped renting and started owning. 
              Deploy your custom AI-native infrastructure in minutes.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                  <Check className="w-4 h-4" />
                </div>
                <span className="text-lg">Full Data Ownership</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                  <Check className="w-4 h-4" />
                </div>
                <span className="text-lg">Enterprise-grade Security</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                  <Check className="w-4 h-4" />
                </div>
                <span className="text-lg">Unlimited Scalability</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" variant="secondary" className="text-primary font-bold h-14 px-8 text-lg shadow-xl">
                Start Building Now
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-white/30 text-white hover:bg-white/10 h-14 px-8 text-lg">
                Talk to Sales
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur-xl opacity-30 transform rotate-3 scale-105" />
            <div className="bg-white text-foreground p-8 rounded-2xl shadow-2xl relative">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">Flexible Deployment</h3>
                <p className="text-muted-foreground">Choose how you want to run your stack</p>
              </div>
              
              <div className="space-y-4">
                <div className="p-4 rounded-xl border bg-secondary/20 hover:bg-secondary/40 transition-colors cursor-pointer flex justify-between items-center">
                  <div>
                    <div className="font-bold">In-house</div>
                    <div className="text-sm text-muted-foreground">Deploy on your own servers</div>
                  </div>
                  <div className="w-4 h-4 rounded-full border-2 border-primary" />
                </div>
                
                <div className="p-4 rounded-xl border bg-secondary/20 hover:bg-secondary/40 transition-colors cursor-pointer flex justify-between items-center">
                  <div>
                    <div className="font-bold">Cloud PaaS</div>
                    <div className="text-sm text-muted-foreground">AWS, Google Cloud, Azure</div>
                  </div>
                  <div className="w-4 h-4 rounded-full border-2 border-primary" />
                </div>

                <div className="p-4 rounded-xl border bg-primary/5 border-primary/20 hover:bg-primary/10 transition-colors cursor-pointer flex justify-between items-center">
                  <div>
                    <div className="font-bold text-primary">Restack Cloud</div>
                    <div className="text-sm text-muted-foreground">Managed hosting & support</div>
                  </div>
                  <div className="w-4 h-4 rounded-full border-[5px] border-primary" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

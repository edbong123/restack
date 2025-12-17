import { Button } from "@/components/ui/button";
import { ArrowRight, RefreshCw, Rocket, Settings } from "lucide-react";

export default function UseCases() {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-display font-bold mb-6">What Do You Want to Do?</h2>
          <p className="text-lg text-muted-foreground">
            Whether you're migrating from legacy SaaS or building something new, 
            Restack has a path for you.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Migrate */}
          <div className="bg-background p-8 rounded-2xl border shadow-sm hover:shadow-md transition-all">
            <div className="w-14 h-14 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-6">
              <RefreshCw className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Migrate</h3>
            <p className="text-muted-foreground mb-6">
              Migrate an existing website or app to your own stack. Enjoy AI co-Pilot, 
              powerful WP hosting and 90+ PageSpeed.
            </p>
            <Button variant="outline" className="w-full group">
              Start Migration 
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Rebuild */}
          <div className="bg-background p-8 rounded-2xl border shadow-sm hover:shadow-md transition-all">
            <div className="w-14 h-14 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center mb-6">
              <Settings className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Rebuild</h3>
            <p className="text-muted-foreground mb-6">
              Turn your app or website into an AI native experience. Turn any website 
              into an editable WordPress draft.
            </p>
            <Button variant="outline" className="w-full group">
              Start Rebuilding
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Start Over */}
          <div className="bg-background p-8 rounded-2xl border shadow-sm hover:shadow-md transition-all">
            <div className="w-14 h-14 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center mb-6">
              <Rocket className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Start Over</h3>
            <p className="text-muted-foreground mb-6">
              Create a website or app that meets your specific needs. Build your dream 
              website in seconds with AI Website Builder.
            </p>
            <Button variant="outline" className="w-full group">
              Start Fresh
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

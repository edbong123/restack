import { Button } from "@/components/ui/button";
import { ArrowRight, RefreshCw, Rocket, Settings, Code, Zap, LayoutTemplate, Wrench, Users, Crown } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function UseCases() {
  return (
    <section className="py-24 bg-background">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-display font-bold mb-6">What Do You Want to Do?</h2>
          <p className="text-lg text-muted-foreground">
            Whether you're migrating from legacy SaaS or building something new, 
            Restack has a path for you.
          </p>
        </div>

        <Tabs defaultValue="use-cases" className="w-full max-w-5xl mx-auto">
          <TabsList className="grid w-full grid-cols-4 mb-12">
            <TabsTrigger value="use-cases">Use Cases</TabsTrigger>
            <TabsTrigger value="paths">Three Paths</TabsTrigger>
            <TabsTrigger value="tools">Tools</TabsTrigger>
            <TabsTrigger value="approaches">Approaches</TabsTrigger>
          </TabsList>

          <TabsContent value="use-cases" className="space-y-8">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-card p-8 rounded-2xl border shadow-sm hover:shadow-md transition-all">
                <div className="w-14 h-14 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-6">
                  <RefreshCw className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Migrate</h3>
                <p className="text-muted-foreground mb-6">
                  Migrate an existing website or app to your own stack.
                </p>
              </div>
              <div className="bg-card p-8 rounded-2xl border shadow-sm hover:shadow-md transition-all">
                <div className="w-14 h-14 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center mb-6">
                  <Settings className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Rebuild</h3>
                <p className="text-muted-foreground mb-6">
                  Turn your app or website into an AI native experience.
                </p>
              </div>
              <div className="bg-card p-8 rounded-2xl border shadow-sm hover:shadow-md transition-all">
                <div className="w-14 h-14 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center mb-6">
                  <Rocket className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Start Over</h3>
                <p className="text-muted-foreground mb-6">
                  Create a website or app that meets your specific needs.
                </p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="paths" className="space-y-8">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-card p-8 rounded-2xl border shadow-sm hover:shadow-md transition-all">
                <h3 className="text-xl font-bold mb-4">Migrate your website</h3>
                <p className="text-muted-foreground">
                  Enjoy AI co-Pilot, powerful WP hosting and 90+ PageSpeed.
                </p>
              </div>
              <div className="bg-card p-8 rounded-2xl border shadow-sm hover:shadow-md transition-all">
                <h3 className="text-xl font-bold mb-4">Recreate any website</h3>
                <p className="text-muted-foreground">
                  Turn any website into an editable WordPress draft.
                </p>
              </div>
              <div className="bg-card p-8 rounded-2xl border shadow-sm hover:shadow-md transition-all">
                <h3 className="text-xl font-bold mb-4">Start with a blank site</h3>
                <p className="text-muted-foreground">
                  Build your dream website in seconds with AI Website Builder.
                </p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="tools" className="space-y-8">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-card p-8 rounded-2xl border shadow-sm hover:shadow-md transition-all">
                <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-6">
                  <Code className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-4">Native</h3>
                <p className="text-muted-foreground">
                  Use your own chat based assistant to code apps and page.
                </p>
              </div>
              <div className="bg-card p-8 rounded-2xl border shadow-sm hover:shadow-md transition-all">
                <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-6">
                  <Zap className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-4">Vibe</h3>
                <p className="text-muted-foreground">
                  Use Loveable, V0 or Builder to build apps and pages.
                </p>
              </div>
              <div className="bg-card p-8 rounded-2xl border shadow-sm hover:shadow-md transition-all">
                <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-6">
                  <LayoutTemplate className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-4">Platform</h3>
                <p className="text-muted-foreground">
                  Rely on Google or Microsoft as your primary platform.
                </p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="approaches" className="space-y-8">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-card p-8 rounded-2xl border shadow-sm hover:shadow-md transition-all">
                <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-6">
                  <Wrench className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-4">DIY</h3>
                <p className="text-muted-foreground">
                  Setup your stack and start building instantly.
                </p>
              </div>
              <div className="bg-card p-8 rounded-2xl border shadow-sm hover:shadow-md transition-all">
                <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-6">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-4">Partners</h3>
                <p className="text-muted-foreground">
                  Work with a partners that understand your needs.
                </p>
              </div>
              <div className="bg-card p-8 rounded-2xl border shadow-sm hover:shadow-md transition-all">
                <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-6">
                  <Crown className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-4">White Glove</h3>
                <p className="text-muted-foreground">
                  Our trained team can help you get kick-started.
                </p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}

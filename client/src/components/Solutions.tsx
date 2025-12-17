import { Globe, ShoppingCart, MessageCircle, Building2 } from "lucide-react";

export default function Solutions() {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-display font-bold mb-6">Platform Capabilities</h2>
          <p className="text-lg text-muted-foreground">
            Beyond landing pages and prototypes. One AI-powered platform to build websites, store fonts, business solutions and AI agents. Here are a few things our customers have built:
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-background p-6 rounded-xl border text-center hover:border-primary/50 transition-colors">
            <div className="w-12 h-12 mx-auto rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-4">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="font-bold">Websites</h3>
          </div>
          
          <div className="bg-background p-6 rounded-xl border text-center hover:border-primary/50 transition-colors">
            <div className="w-12 h-12 mx-auto rounded-full bg-green-100 text-green-600 flex items-center justify-center mb-4">
              <ShoppingCart className="w-6 h-6" />
            </div>
            <h3 className="font-bold">Ecommerce</h3>
          </div>

          <div className="bg-background p-6 rounded-xl border text-center hover:border-primary/50 transition-colors">
            <div className="w-12 h-12 mx-auto rounded-full bg-purple-100 text-purple-600 flex items-center justify-center mb-4">
              <MessageCircle className="w-6 h-6" />
            </div>
            <h3 className="font-bold">Chat Systems</h3>
          </div>

          <div className="bg-background p-6 rounded-xl border text-center hover:border-primary/50 transition-colors">
            <div className="w-12 h-12 mx-auto rounded-full bg-orange-100 text-orange-600 flex items-center justify-center mb-4">
              <Building2 className="w-6 h-6" />
            </div>
            <h3 className="font-bold">Internal Tools</h3>
          </div>
        </div>
      </div>
    </section>
  );
}

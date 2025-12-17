import { Server, MessageSquare, Code2 } from "lucide-react";

export default function WhyRestack() {
  return (
    <section className="py-24 bg-background">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-display font-bold mb-6">Why Restack?</h2>
          <p className="text-lg text-muted-foreground">
            Want to get rid of bloated and expensive SaaS solutions? Do you see AI as an opportunity to solve specific pains in your business? Then restack is just for you. Here is why:
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Benefit 1 */}
          <div className="bg-card p-8 rounded-2xl border shadow-sm hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-6">
              <Server className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-4">Deploy Tailor-Made Solutions</h3>
            <p className="text-muted-foreground">
              Restack allows you to deploy a tailor made open source back-end by choosing from dozen of proven open source solutions that meet your specific needs.
            </p>
          </div>

          {/* Benefit 2 */}
          <div className="bg-card p-8 rounded-2xl border shadow-sm hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-6">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-4">AI-Powered Data Access</h3>
            <p className="text-muted-foreground">
              All the data in your stack - from website pages to CRM records - becomes instantly available via your AI powered chat.
            </p>
          </div>

          {/* Benefit 3 */}
          <div className="bg-card p-8 rounded-2xl border shadow-sm hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-6">
              <Code2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-4">Build Custom Applications</h3>
            <p className="text-muted-foreground">
              Then start building customized web sites and business apps that fit your specific needs yourself or work with any of our partners.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

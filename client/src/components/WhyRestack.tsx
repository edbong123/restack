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
            <h3 className="text-xl font-bold mb-4">Deploy Proven Open Source</h3>
            <p className="text-muted-foreground">
              Deploy a proven Open Source backend in minutes and easily migrate your data over, giving you a robust foundation without the lock-in.
            </p>
          </div>

          {/* Benefit 2 */}
          <div className="bg-card p-8 rounded-2xl border shadow-sm hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-6">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-4">Immediate Data Access</h3>
            <p className="text-muted-foreground">
              Get immediate access to all your data without having to build any UIs first. Your entire stack becomes instantly queryable.
            </p>
          </div>

          {/* Benefit 3 */}
          <div className="bg-card p-8 rounded-2xl border shadow-sm hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-6">
              <Code2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-4">Vibe Code Your Apps</h3>
            <p className="text-muted-foreground">
              Use our own or any AI-assisted coding tool to start building custom apps yourself, or collaborate with our certified partners.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

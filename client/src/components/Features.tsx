import { Database, Lock, Workflow, Search, HardDrive, BarChart3, Layers, Zap } from "lucide-react";

const features = [
  {
    icon: Database,
    title: "Supabase",
    category: "Database",
    description: "The open source Firebase alternative. Postgres database, Authentication, instant APIs."
  },
  {
    icon: Layers,
    title: "Payload CMS",
    category: "CMS",
    description: "Headless CMS and application framework. Built with React, MongoDB, and TypeScript."
  },
  {
    icon: Workflow,
    title: "n8n",
    category: "Workflow",
    description: "Workflow automation that doesn't break the bank. Connect anything to anything."
  },
  {
    icon: BarChart3,
    title: "PostHog",
    category: "Analytics",
    description: "Product analytics, session recording, feature flags, and A/B testing."
  },
  {
    icon: Search,
    title: "Meilisearch",
    category: "Search",
    description: "Lightning fast, hyper-relevant search engine that fits effortlessly into your apps."
  },
  {
    icon: Lock,
    title: "Keycloak",
    category: "Auth",
    description: "Open Source Identity and Access Management. Add authentication to applications."
  },
  {
    icon: HardDrive,
    title: "MinIO",
    category: "Storage",
    description: "High Performance Object Storage, API compatible with Amazon S3."
  },
  {
    icon: Zap,
    title: "Redis",
    category: "Cache",
    description: "The open source, in-memory data store used by millions of developers."
  }
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-background">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-display font-bold mb-6">The Power of Open Source</h2>
          <p className="text-lg text-muted-foreground">
            We combine the best open-source tools into a unified platform. 
            The best of the best at no cost.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-6 rounded-2xl border bg-card hover:shadow-lg hover:border-primary/50 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="w-6 h-6" />
              </div>
              <div className="text-xs font-medium text-primary mb-2 uppercase tracking-wider">
                {feature.category}
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <img 
            src="/images/open-source-grid.png" 
            alt="Open Source Ecosystem" 
            className="rounded-2xl shadow-xl border mx-auto max-w-4xl w-full"
          />
        </div>
      </div>
    </section>
  );
}

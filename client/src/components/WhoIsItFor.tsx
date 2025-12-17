import { Building2, Code2, Server, Users2 } from "lucide-react";

const audiences = [
  {
    title: "SMBs",
    description: "Small, medium and growth companies looking to implement AI capabilities with real ROI.",
    icon: Building2,
    color: "bg-blue-100 text-blue-600"
  },
  {
    title: "Indie Devs",
    description: "Developers and vibe coders looking for a way of launching a full back-end for their startup.",
    icon: Code2,
    color: "bg-purple-100 text-purple-600"
  },
  {
    title: "Hosting",
    description: "Companies looking for innovative solutions to deliver to their customer base.",
    icon: Server,
    color: "bg-orange-100 text-orange-600"
  },
  {
    title: "Agencies",
    description: "Teams with technical and/or vertical expertise looking to deliver ROI to their customers.",
    icon: Users2,
    color: "bg-green-100 text-green-600"
  }
];

export default function WhoIsItFor() {
  return (
    <section className="py-24 bg-background">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-display font-bold mb-6">Who is it for?</h2>
          <p className="text-lg text-muted-foreground">
            Restack is built to empower everyone from solo founders to growing enterprises.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {audiences.map((audience, index) => (
            <div 
              key={index} 
              className="bg-card p-8 rounded-2xl border shadow-sm hover:shadow-md transition-all hover:-translate-y-1 group"
            >
              <div className={`w-14 h-14 rounded-xl ${audience.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <audience.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-4">{audience.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {audience.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

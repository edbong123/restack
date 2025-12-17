import { 
  Users, 
  LineChart, 
  FileText, 
  UserPlus, 
  Layout, 
  Globe, 
  PieChart, 
  Receipt, 
  CreditCard, 
  Kanban 
} from "lucide-react";

const solutions = [
  {
    title: "Customer Insight Agent",
    description: "An agent that surfaces unified customer profiles, recent activities, and recommended next-best actions from your CRM and data warehouse.",
    icon: Users,
    color: "bg-blue-100 text-blue-600"
  },
  {
    title: "Sales Copilot Agent",
    description: "A sales assistant that summarizes pipeline health, highlights at‑risk deals, and proposes next steps for each opportunity.",
    icon: LineChart,
    color: "bg-green-100 text-green-600"
  },
  {
    title: "Deal Support & Quoting Agent",
    description: "A multi-step agent that looks up prices and availability, drafts quotes, tracks order status, and logs updates back into your CRM or ERP.",
    icon: FileText,
    color: "bg-purple-100 text-purple-600"
  },
  {
    title: "Account Onboarding Agent",
    description: "An agent that reads account history and documents to brief new team members and suggest a 30‑day action plan for key accounts.",
    icon: UserPlus,
    color: "bg-orange-100 text-orange-600"
  },
  {
    title: "Lightweight CRM Starter App",
    description: "A scaffolded app that provides basic lead, contact, and deal tracking with AI-assisted data entry and follow‑up reminders.",
    icon: Layout,
    color: "bg-pink-100 text-pink-600"
  },
  {
    title: "Website‑to‑Lead CRM App",
    description: "A template that combines a simple CRM backend with auto-generated landing pages and web‑to‑lead forms defined via natural language prompts.",
    icon: Globe,
    color: "bg-indigo-100 text-indigo-600"
  },
  {
    title: "Financial Insights Agent",
    description: "A finance-focused agent that answers questions on revenue, margins, variances, and KPIs and produces short narrative summaries for stakeholders.",
    icon: PieChart,
    color: "bg-teal-100 text-teal-600"
  },
  {
    title: "Accounts Payable Workflow Agent",
    description: "An agent that reads invoices, extracts key fields, suggests codes, routes approvals, and prepares payment batches.",
    icon: Receipt,
    color: "bg-yellow-100 text-yellow-600"
  },
  {
    title: "Accounts Receivable & Collections Agent",
    description: "A receivables agent that builds aging reports, prioritizes collection efforts, and drafts tailored follow‑up emails.",
    icon: CreditCard,
    color: "bg-red-100 text-red-600"
  },
  {
    title: "Project Analytics Dashboard App",
    description: "A dashboard template that turns plain-language descriptions of metrics and boards into a working project tracking and analytics UI.",
    icon: Kanban,
    color: "bg-cyan-100 text-cyan-600"
  }
];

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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {solutions.map((solution, index) => (
            <div 
              key={index} 
              className="bg-background p-6 rounded-xl border hover:border-primary/50 transition-all hover:shadow-lg group"
            >
              <div className={`w-12 h-12 rounded-lg ${solution.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <solution.icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg mb-2">{solution.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {solution.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

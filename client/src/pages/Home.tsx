import Layout from "@/components/Layout";
import Hero from "@/components/Hero";
import Comparison from "@/components/Comparison";
import WhyRestack from "@/components/WhyRestack";
import Features from "@/components/Features";
import Solutions from "@/components/Solutions";
import UseCases from "@/components/UseCases";
import PricingCTA from "@/components/PricingCTA";
import AgenticEconomy from "@/components/AgenticEconomy";
import WhoIsItFor from "@/components/WhoIsItFor";

export default function Home() {
  return (
    <Layout>
      <Hero />
      <Comparison />
      <WhyRestack />
      <Features />
      <Solutions />
      <UseCases />
      <PricingCTA />
      <WhoIsItFor />
      <AgenticEconomy />
    </Layout>
  );
}

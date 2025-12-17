import Layout from "@/components/Layout";
import Hero from "@/components/Hero";
import Comparison from "@/components/Comparison";
import WhyRestack from "@/components/WhyRestack";
import Features from "@/components/Features";
import Solutions from "@/components/Solutions";
import UseCases from "@/components/UseCases";
import PricingCTA from "@/components/PricingCTA";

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
    </Layout>
  );
}

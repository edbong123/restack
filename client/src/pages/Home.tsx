import Layout from "@/components/Layout";
import Hero from "@/components/Hero";
import Comparison from "@/components/Comparison";
import Features from "@/components/Features";
import UseCases from "@/components/UseCases";
import PricingCTA from "@/components/PricingCTA";

export default function Home() {
  return (
    <Layout>
      <Hero />
      <Comparison />
      <Features />
      <UseCases />
      <PricingCTA />
    </Layout>
  );
}

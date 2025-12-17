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
import { useAuth } from "@/_core/hooks/useAuth";

export default function Home() {
  // The useAuth hook provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  // Uncomment the line below when you need authentication in this component
  // const { user, loading, error, isAuthenticated, logout } = useAuth();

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

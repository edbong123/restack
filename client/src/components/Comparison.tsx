import { Check, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Comparison() {
  return (
    <section id="comparison" className="py-24 bg-secondary/30">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="destructive" className="mb-4">THE OLD WAY</Badge>
          <h2 className="text-4xl font-display font-bold mb-6">Stop Renting. Start Owning.</h2>
          <p className="text-lg text-muted-foreground">
            Traditional SaaS like HubSpot and Salesforce charge you for every seat, 
            lock your data in their cloud, and force you to pay for features you never use.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* The Old Way Card */}
          <Card className="border-destructive/20 bg-destructive/5">
            <CardHeader>
              <CardTitle className="text-destructive flex items-center gap-2">
                <X className="w-6 h-6" />
                Traditional SaaS
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <h4 className="font-bold text-lg">Expensive Per-Seat Pricing</h4>
                <p className="text-muted-foreground">$24,000/year for a team of 20. Price increases every year.</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-lg">Data Lock-in</h4>
                <p className="text-muted-foreground">Your data lives in their "walled garden." Good luck exporting it.</p>
              </div>
              <div className="pt-6 border-t border-destructive/10">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-muted-foreground">Annual Cost</span>
                  <span className="text-2xl font-bold text-destructive">$24,000/yr</span>
                </div>
                <p className="text-sm text-right text-muted-foreground mt-1">Rented Software</p>
              </div>
            </CardContent>
          </Card>

          {/* The Restack Way Card */}
          <Card className="border-primary/20 bg-background shadow-xl shadow-primary/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
              WINNER
            </div>
            <CardHeader>
              <CardTitle className="text-primary flex items-center gap-2">
                <Check className="w-6 h-6" />
                Restack
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <h4 className="font-bold text-lg">Owned Infrastructure</h4>
                <p className="text-muted-foreground">Pay for infrastructure, not seats. Scale without penalties.</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-lg">Full Data Ownership</h4>
                <p className="text-muted-foreground">Direct SQL access. Export anytime. Your data, your rules.</p>
              </div>
              <div className="pt-6 border-t border-primary/10">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-muted-foreground">Annual Cost</span>
                  <span className="text-2xl font-bold text-primary">$2,000/yr</span>
                </div>
                <p className="text-sm text-right text-muted-foreground mt-1">Owned Infrastructure</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

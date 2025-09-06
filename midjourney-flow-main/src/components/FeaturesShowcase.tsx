import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, Layers, BarChart3, Clock, Shield, Workflow } from "lucide-react";

const features = [
  {
    icon: <Zap className="h-8 w-8" />,
    title: "Automated Processing",
    description: "Set it and forget it. Your prompts process automatically while you focus on creativity.",
    color: "text-yellow-400",
    bgColor: "bg-yellow-400/10",
  },
  {
    icon: <Layers className="h-8 w-8" />,
    title: "Batch Operations", 
    description: "Process hundreds of prompts simultaneously with intelligent queue management.",
    color: "text-blue-400",
    bgColor: "bg-blue-400/10",
  },
  {
    icon: <BarChart3 className="h-8 w-8" />,
    title: "Real-time Monitoring",
    description: "Track progress, view thumbnails, and get detailed analytics on all your generations.",
    color: "text-green-400",
    bgColor: "bg-green-400/10",
  },
  {
    icon: <Clock className="h-8 w-8" />,
    title: "Smart Scheduling",
    description: "Schedule batch processing during off-peak hours for optimal performance.",
    color: "text-purple-400",
    bgColor: "bg-purple-400/10",
  },
  {
    icon: <Shield className="h-8 w-8" />,
    title: "Secure & Reliable",
    description: "Enterprise-grade security with 99.9% uptime and automatic failover.",
    color: "text-red-400",
    bgColor: "bg-red-400/10",
  },
  {
    icon: <Workflow className="h-8 w-8" />,
    title: "Custom Workflows",
    description: "Create custom automation rules and triggers for your specific use cases.",
    color: "text-indigo-400",
    bgColor: "bg-indigo-400/10",
  },
];

export function FeaturesShowcase() {
  return (
    <section className="py-16 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Powerful Features</h2>
          <p className="text-muted-foreground text-lg">
            Everything you need to supercharge your Midjourney workflow
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="bg-gradient-card border-border shadow-card hover:shadow-glow transition-all duration-300 hover:scale-105 group"
            >
              <CardHeader className="pb-4">
                <div className={`
                  w-16 h-16 rounded-2xl ${feature.bgColor} flex items-center justify-center mb-4
                  group-hover:scale-110 transition-transform duration-300
                `}>
                  <div className={feature.color}>
                    {feature.icon}
                  </div>
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
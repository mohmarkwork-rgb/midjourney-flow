import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Clock, Play } from "lucide-react";

interface Step {
  id: number;
  title: string;
  description: string;
  status: "completed" | "pending" | "active";
  icon: React.ReactNode;
}

export function WorkflowSteps() {
  const steps: Step[] = [
    {
      id: 1,
      title: "Connect Google Sheets",
      description: "Link your spreadsheet with prompts and configurations",
      status: "completed",
      icon: <CheckCircle className="h-6 w-6" />,
    },
    {
      id: 2,
      title: "Connect Midjourney",
      description: "Authenticate with Midjourney API for direct processing",
      status: "active",
      icon: <Play className="h-6 w-6" />,
    },
    {
      id: 3,
      title: "Start Processing",
      description: "Begin automated batch processing of your prompts",
      status: "pending",
      icon: <Clock className="h-6 w-6" />,
    },
  ];

  const getStepBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge variant="success">Completed</Badge>;
      case "active":
        return <Badge variant="info">In Progress</Badge>;
      case "pending":
        return <Badge variant="pending">Pending</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const getStepStyles = (status: string) => {
    switch (status) {
      case "completed":
        return "border-success bg-success/5";
      case "active":
        return "border-info bg-info/5 shadow-glow";
      case "pending":
        return "border-border bg-muted/20";
      default:
        return "border-border";
    }
  };

  return (
    <section className="py-16 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Workflow Steps</h2>
          <p className="text-muted-foreground text-lg">
            Follow these simple steps to set up your automated Midjourney workflow
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => (
              <div key={step.id} className="relative">
                <Card className={`${getStepStyles(step.status)} transition-all duration-300 hover:scale-105`}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className={`
                        flex h-12 w-12 items-center justify-center rounded-lg
                        ${step.status === "completed" ? "bg-success text-success-foreground" : 
                          step.status === "active" ? "bg-info text-info-foreground" : 
                          "bg-muted text-muted-foreground"}
                      `}>
                        {step.icon}
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold">{step.title}</h3>
                          {getStepBadge(step.status)}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Connection Line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-border z-10">
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-border rounded-full"></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
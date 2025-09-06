import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { Play, Pause, Square, Eye, Download } from "lucide-react";

interface QueueItem {
  id: string;
  prompt: string;
  status: "pending" | "processing" | "completed" | "failed";
  progress: number;
  thumbnail?: string;
  estimatedTime?: string;
}

export function ProcessingQueue() {
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const [queueItems] = useState<QueueItem[]>([
    {
      id: "1",
      prompt: "A majestic dragon soaring through storm clouds, digital art, highly detailed",
      status: "completed",
      progress: 100,
      thumbnail: "🐉",
    },
    {
      id: "2", 
      prompt: "Futuristic cyberpunk cityscape at night, neon lights, rain reflections",
      status: "processing",
      progress: 65,
      estimatedTime: "2m 30s",
    },
    {
      id: "3",
      prompt: "Peaceful zen garden with cherry blossoms and traditional architecture",
      status: "pending",
      progress: 0,
      estimatedTime: "5m 15s",
    },
    {
      id: "4",
      prompt: "Abstract geometric patterns in vibrant colors, modern art style",
      status: "pending", 
      progress: 0,
      estimatedTime: "4m 20s",
    },
    {
      id: "5",
      prompt: "Vintage steam locomotive crossing a mountain bridge at sunset",
      status: "failed",
      progress: 0,
    },
  ]);

  const handleStart = () => {
    setIsProcessing(true);
    toast({
      title: "Processing Started",
      description: "Queue processing has begun",
    });
  };

  const handlePause = () => {
    setIsProcessing(false);
    toast({
      title: "Processing Paused",
      description: "Queue processing has been paused",
    });
  };

  const handleStop = () => {
    setIsProcessing(false);
    toast({
      title: "Processing Stopped",
      description: "Queue processing has been stopped",
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge variant="success">Completed</Badge>;
      case "processing":
        return <Badge variant="info">Processing</Badge>;
      case "pending":
        return <Badge variant="pending">Pending</Badge>;
      case "failed":
        return <Badge variant="destructive">Failed</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const completedCount = queueItems.filter(item => item.status === "completed").length;
  const totalCount = queueItems.length;
  const overallProgress = (completedCount / totalCount) * 100;

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-4">Processing Queue</h2>
            <p className="text-muted-foreground text-lg mb-6">
              Monitor and control your Midjourney prompt processing in real-time
            </p>
            
            {/* Overall Progress */}
            <Card className="bg-gradient-card border-border shadow-card mb-6">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Overall Progress</CardTitle>
                    <CardDescription>
                      {completedCount} of {totalCount} prompts completed
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      onClick={handleStart}
                      disabled={isProcessing}
                      className="bg-success hover:bg-success/90"
                    >
                      <Play className="h-4 w-4 mr-1" />
                      Start
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      onClick={handlePause}
                      disabled={!isProcessing}
                    >
                      <Pause className="h-4 w-4 mr-1" />
                      Pause
                    </Button>
                    <Button 
                      size="sm" 
                      variant="destructive" 
                      onClick={handleStop}
                    >
                      <Square className="h-4 w-4 mr-1" />
                      Stop
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Progress value={overallProgress} className="h-3" />
                <div className="mt-2 text-sm text-muted-foreground">
                  {overallProgress.toFixed(1)}% complete
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Queue Items */}
          <div className="space-y-4">
            {queueItems.map((item) => (
              <Card key={item.id} className="bg-gradient-card border-border shadow-card hover:shadow-glow transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    {/* Thumbnail/Status Indicator */}
                    <div className="flex-shrink-0">
                      {item.status === "completed" && item.thumbnail ? (
                        <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center text-2xl">
                          {item.thumbnail}
                        </div>
                      ) : (
                        <div className={`
                          w-16 h-16 rounded-lg flex items-center justify-center
                          ${item.status === "processing" ? "bg-info/20 animate-pulse" :
                            item.status === "failed" ? "bg-destructive/20" :
                            "bg-muted/50"}
                        `}>
                          <div className="w-8 h-8 rounded-full bg-current opacity-20"></div>
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-medium text-foreground truncate pr-4">
                          {item.prompt}
                        </h3>
                        {getStatusBadge(item.status)}
                      </div>

                      {/* Progress Bar */}
                      {(item.status === "processing" || item.status === "completed") && (
                        <div className="mb-2">
                          <Progress value={item.progress} className="h-2" />
                          <div className="flex justify-between text-xs text-muted-foreground mt-1">
                            <span>{item.progress}%</span>
                            {item.estimatedTime && (
                              <span>ETA: {item.estimatedTime}</span>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Actions */}
                      <div className="flex gap-2 mt-3">
                        {item.status === "completed" && (
                          <>
                            <Button size="sm" variant="outline">
                              <Eye className="h-3 w-3 mr-1" />
                              View
                            </Button>
                            <Button size="sm" variant="outline">
                              <Download className="h-3 w-3 mr-1" />
                              Download
                            </Button>
                          </>
                        )}
                        {item.status === "failed" && (
                          <Button size="sm" variant="outline">
                            Retry
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
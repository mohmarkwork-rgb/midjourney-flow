import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, AlertCircle, ExternalLink, Zap } from "lucide-react";

export function ConnectionCards() {
  const [sheetsConnected, setSheetsConnected] = useState(false);
  const [midJourneyConnected, setMidJourneyConnected] = useState(false);
  const { toast } = useToast();

  const handleSheetsConnect = () => {
    setSheetsConnected(true);
    toast({
      title: "Google Sheets Connected",
      description: "Successfully connected to your spreadsheet",
    });
  };

  const handleMidJourneyConnect = () => {
    setMidJourneyConnected(true);
    toast({
      title: "Midjourney API Connected",
      description: "Ready to process your prompts",
    });
  };

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Connect Your Services</h2>
          <p className="text-muted-foreground text-lg">
            Link your Google Sheets and Midjourney API to start automating your workflow
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
          {/* Google Sheets Connection */}
          <Card className="bg-gradient-card border-border shadow-card hover:shadow-glow transition-all duration-300">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                    <ExternalLink className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <CardTitle>Google Sheets</CardTitle>
                    <CardDescription>Connect your prompt spreadsheet</CardDescription>
                  </div>
                </div>
                <Badge variant={sheetsConnected ? "connected" : "disconnected"}>
                  {sheetsConnected ? (
                    <>
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Connected
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-3 h-3 mr-1" />
                      Disconnected
                    </>
                  )}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="sheet-id">Sheet ID</Label>
                <Input 
                  id="sheet-id" 
                  placeholder="1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms"
                  disabled={sheetsConnected}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="api-key">API Key</Label>
                <Input 
                  id="api-key" 
                  type="password" 
                  placeholder="Your Google Sheets API key"
                  disabled={sheetsConnected}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="prompt-column">Prompt Column</Label>
                <Input 
                  id="prompt-column" 
                  placeholder="A (or column letter/number)"
                  disabled={sheetsConnected}
                />
              </div>
              <Button 
                onClick={handleSheetsConnect} 
                disabled={sheetsConnected}
                className="w-full"
              >
                {sheetsConnected ? "Connected" : "Connect Google Sheets"}
              </Button>
            </CardContent>
          </Card>

          {/* Midjourney Connection */}
          <Card className="bg-gradient-card border-border shadow-card hover:shadow-glow transition-all duration-300">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                    <Zap className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <CardTitle>Midjourney API</CardTitle>
                    <CardDescription>Direct API integration</CardDescription>
                  </div>
                </div>
                <Badge variant={midJourneyConnected ? "connected" : "disconnected"}>
                  {midJourneyConnected ? (
                    <>
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Connected
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-3 h-3 mr-1" />
                      Disconnected
                    </>
                  )}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="api-token">API Token</Label>
                <Input 
                  id="api-token" 
                  type="password" 
                  placeholder="Your Midjourney API token"
                  disabled={midJourneyConnected}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="endpoint">API Endpoint</Label>
                <Input 
                  id="endpoint" 
                  placeholder="https://api.midjourney.com/v1"
                  disabled={midJourneyConnected}
                />
              </div>
              <Button 
                onClick={handleMidJourneyConnect} 
                disabled={midJourneyConnected}
                className="w-full"
              >
                {midJourneyConnected ? "Connected" : "Connect Midjourney"}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
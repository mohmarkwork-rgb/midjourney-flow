import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ExternalLink, FileSpreadsheet, Key, Zap, Play, CheckCircle } from "lucide-react";

export function BeginnerGuide() {
  return (
    <section className="py-16 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Complete Setup Guide</h2>
          <p className="text-muted-foreground text-lg">
            Follow these steps to automate your Midjourney workflow from zero
          </p>
        </div>

        <div className="space-y-8 max-w-4xl mx-auto">
          {/* Step 1: Google Sheets Setup */}
          <Card className="bg-gradient-card border-border shadow-card">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                  <FileSpreadsheet className="h-5 w-5 text-white" />
                </div>
                <div>
                  <CardTitle className="flex items-center gap-2">
                    Step 1: Create Your Google Sheet
                    <Badge variant="outline">Beginner</Badge>
                  </CardTitle>
                  <CardDescription>Set up your prompt spreadsheet</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2">1. Create a new Google Sheet</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Go to sheets.google.com</li>
                    <li>• Click "Blank" to create new sheet</li>
                    <li>• Name it "Midjourney Prompts"</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">2. Set up your columns</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• <strong>Column A:</strong> Your prompts</li>
                    <li>• <strong>Column B:</strong> Status (optional)</li>
                    <li>• <strong>Column C:</strong> Image URL (auto-filled)</li>
                  </ul>
                </div>
              </div>
              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Example Sheet Structure:</h4>
                <div className="text-sm font-mono bg-background p-3 rounded border">
                  <div>A1: "a futuristic city at sunset, cyberpunk style"</div>
                  <div>A2: "cute cat wearing a wizard hat, digital art"</div>
                  <div>A3: "mountain landscape with aurora, photorealistic"</div>
                </div>
              </div>
              <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  <strong>💡 Pro Tip:</strong> Copy the Sheet ID from your URL (the long string between /d/ and /edit)
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Step 2: Google Sheets API */}
          <Card className="bg-gradient-card border-border shadow-card">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                  <Key className="h-5 w-5 text-white" />
                </div>
                <div>
                  <CardTitle className="flex items-center gap-2">
                    Step 2: Get Google Sheets API Key
                    <Badge variant="outline">Free</Badge>
                  </CardTitle>
                  <CardDescription>Enable API access to your sheet</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2">1. Go to Google Cloud Console</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Visit console.cloud.google.com</li>
                    <li>• Create new project or select existing</li>
                    <li>• Go to "APIs & Services" → "Library"</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">2. Enable Google Sheets API</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Search "Google Sheets API"</li>
                    <li>• Click "Enable"</li>
                    <li>• Go to "Credentials" → "Create API Key"</li>
                  </ul>
                </div>
              </div>
              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2">3. Make your sheet public (read-only)</h4>
                <p className="text-sm text-muted-foreground mb-2">In your Google Sheet:</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Click "Share" button</li>
                  <li>• Click "Change to anyone with the link"</li>
                  <li>• Set permission to "Viewer"</li>
                  <li>• Click "Done"</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Step 3: Midjourney API */}
          <Card className="bg-gradient-card border-border shadow-card">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                  <Zap className="h-5 w-5 text-white" />
                </div>
                <div>
                  <CardTitle className="flex items-center gap-2">
                    Step 3: Get Midjourney API Access
                    <Badge variant="outline">Paid</Badge>
                  </CardTitle>
                  <CardDescription>Set up direct API integration</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-yellow-50 dark:bg-yellow-950/20 p-4 rounded-lg border border-yellow-200 dark:border-yellow-800">
                <p className="text-sm text-yellow-800 dark:text-yellow-200">
                  <strong>⚠️ Important:</strong> Official Midjourney API is currently in limited access. 
                  Alternative options include third-party services like GoAPI, UseAPI, or Replicate.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2">Option 1: Official Midjourney API</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Apply at midjourney.com/api</li>
                    <li>• Wait for approval (limited access)</li>
                    <li>• Get your API token when approved</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Option 2: Third-party APIs</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• <strong>GoAPI:</strong> goapi.ai/midjourney</li>
                    <li>• <strong>UseAPI:</strong> useapi.net/docs/api-v2</li>
                    <li>• <strong>Replicate:</strong> replicate.com/collections/midjourney</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Step 4: Connect Everything */}
          <Card className="bg-gradient-card border-border shadow-card">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                  <Play className="h-5 w-5 text-white" />
                </div>
                <div>
                  <CardTitle>Step 4: Connect & Start Processing</CardTitle>
                  <CardDescription>Link everything together in this dashboard</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2">1. Google Sheets Connection</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Paste your Sheet ID</li>
                    <li>• Enter your API key</li>
                    <li>• Set prompt column (usually "A")</li>
                    <li>• Click "Connect Google Sheets"</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">2. Midjourney Connection</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Enter your API token</li>
                    <li>• Set the API endpoint URL</li>
                    <li>• Click "Connect Midjourney"</li>
                    <li>• Start your automation!</li>
                  </ul>
                </div>
              </div>
              <div className="bg-green-50 dark:bg-green-950/20 p-4 rounded-lg border border-green-200 dark:border-green-800">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <h4 className="font-semibold text-green-800 dark:text-green-200">You're Ready!</h4>
                </div>
                <p className="text-sm text-green-700 dark:text-green-300">
                  Once connected, the dashboard will automatically read prompts from your sheet, 
                  send them to Midjourney, and update the status in real-time.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Quick Reference */}
          <Card className="bg-gradient-card border-border shadow-card">
            <CardHeader>
              <CardTitle>Quick Reference & Troubleshooting</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <h4 className="font-semibold mb-2">Common Issues</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Sheet not found: Check ID</li>
                    <li>• API errors: Verify keys</li>
                    <li>• No prompts: Check column</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Best Practices</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Keep prompts under 4000 chars</li>
                    <li>• Test with 1-2 prompts first</li>
                    <li>• Monitor rate limits</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Costs</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Google Sheets API: Free</li>
                    <li>• Midjourney API: ~$0.01-0.10/image</li>
                    <li>• This dashboard: Free</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
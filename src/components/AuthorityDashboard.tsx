import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  AlertTriangle, 
  Eye, 
  TrendingUp,
  MapPin,
  Activity,
  Search,
  FileText
} from "lucide-react";

const AuthorityDashboard = () => {
  return (
    <section id="authority" className="py-20">
      <div className="container">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-destructive/10 text-destructive border-destructive/20">
            Authority Portal
          </Badge>
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Real-Time Monitoring Center</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive oversight of tourist activities with AI-powered analytics and emergency response
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6 mb-8">
          {/* Key Metrics */}
          <Card className="bg-gradient-card border-0 shadow-soft">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Users className="h-5 w-5 text-primary" />
                Active Tourists
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary mb-2">2,847</div>
              <div className="flex items-center gap-1 text-sm">
                <TrendingUp className="h-3 w-3 text-success" />
                <span className="text-success">+12%</span>
                <span className="text-muted-foreground">vs yesterday</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border-0 shadow-soft">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <AlertTriangle className="h-5 w-5 text-warning" />
                Active Alerts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-warning mb-2">7</div>
              <div className="flex items-center gap-1 text-sm">
                <span className="text-muted-foreground">3 weather, 4 zone alerts</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border-0 shadow-soft">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Eye className="h-5 w-5 text-info" />
                Under Monitor
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-info mb-2">23</div>
              <div className="flex items-center gap-1 text-sm">
                <span className="text-muted-foreground">High-risk area visitors</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border-0 shadow-soft">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <FileText className="h-5 w-5 text-success" />
                E-FIRs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-success mb-2">12</div>
              <div className="flex items-center gap-1 text-sm">
                <span className="text-muted-foreground">Auto-generated today</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Live Alerts */}
          <Card className="bg-gradient-card border-0 shadow-soft">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-destructive" />
                Live Alerts
              </CardTitle>
              <CardDescription>Real-time incidents and anomalies</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3 bg-destructive/5 rounded-lg border border-destructive/20">
                  <div className="w-2 h-2 rounded-full bg-destructive animate-pulse"></div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">Tourist Missed Check-in</p>
                    <p className="text-xs text-muted-foreground">ID: TID-2024-5847 • Dawki Border Area</p>
                  </div>
                  <Button size="sm" variant="outline" className="text-xs">
                    <Search className="mr-1 h-3 w-3" />
                    Investigate
                  </Button>
                </div>
                <div className="flex items-center gap-4 p-3 bg-warning/5 rounded-lg border border-warning/20">
                  <div className="w-2 h-2 rounded-full bg-warning"></div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">Weather Alert Active</p>
                    <p className="text-xs text-muted-foreground">Heavy rainfall warning • Cherrapunji region</p>
                  </div>
                  <Badge variant="outline" className="text-warning border-warning/30 bg-warning/5 text-xs">
                    Weather
                  </Badge>
                </div>
                <div className="flex items-center gap-4 p-3 bg-info/5 rounded-lg border border-info/20">
                  <div className="w-2 h-2 rounded-full bg-info"></div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">Large Group Activity</p>
                    <p className="text-xs text-muted-foreground">25+ tourists • Umiam Lake area</p>
                  </div>
                  <Button size="sm" variant="outline" className="text-xs">
                    <Eye className="mr-1 h-3 w-3" />
                    Monitor
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tourist Heat Map */}
          <Card className="bg-gradient-card border-0 shadow-soft">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                Tourist Heat Map
              </CardTitle>
              <CardDescription>Popular destinations and crowd density</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-destructive"></div>
                      <span className="font-medium text-sm">Shillong Peak</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-destructive border-destructive/30 bg-destructive/5 text-xs">
                        High Density
                      </Badge>
                      <span className="text-sm font-bold">847</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-warning"></div>
                      <span className="font-medium text-sm">Umiam Lake</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-warning border-warning/30 bg-warning/5 text-xs">
                        Medium Density
                      </Badge>
                      <span className="text-sm font-bold">423</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-success"></div>
                      <span className="font-medium text-sm">Elephant Falls</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-success border-success/30 bg-success/5 text-xs">
                        Low Density
                      </Badge>
                      <span className="text-sm font-bold">156</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-info"></div>
                      <span className="font-medium text-sm">Living Root Bridge</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-info border-info/30 bg-info/5 text-xs">
                        Moderate
                      </Badge>
                      <span className="text-sm font-bold">289</span>
                    </div>
                  </div>
                </div>
                <div className="pt-3 border-t">
                  <Button variant="outline" className="w-full text-sm">
                    <MapPin className="mr-2 h-4 w-4" />
                    View Full Map
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default AuthorityDashboard;
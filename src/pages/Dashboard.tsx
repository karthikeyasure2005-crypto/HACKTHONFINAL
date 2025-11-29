import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Shield, Vote, AlertCircle, BarChart3, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import VotingSection from "@/components/VotingSection";
import ReportSection from "@/components/ReportSection";
import AnalyticsSection from "@/components/AnalyticsSection";
import ResultsSection from "@/components/ResultsSection";
import AnalystReports from "@/components/AnalystReports";

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const isAuthenticated = localStorage.getItem("isAuthenticated");
    const storedUser = localStorage.getItem("user");
    
    if (!isAuthenticated || !storedUser) {
      navigate("/login");
      return;
    }
    
    setUser(JSON.parse(storedUser));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    navigate("/login");
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Shield className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              ElectionGuard
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">
              {user.fullName} ({user.role})
            </span>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">
            {user.role === "observer" 
              ? "Observer Dashboard" 
              : user.role === "analyst" 
              ? "Analyst Dashboard" 
              : "Citizen Dashboard"}
          </h2>
          <p className="text-muted-foreground">
            {user.role === "observer" 
              ? "Monitor election data and track voting analytics" 
              : user.role === "analyst"
              ? "Review citizen reports, analyze data, and track election results"
              : "Participate in democracy, report issues, and view election results"}
          </p>
        </div>

        {user.role === "citizen" ? (
          <Tabs defaultValue="voting" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid">
              <TabsTrigger value="voting" className="gap-2">
                <Vote className="h-4 w-4" />
                Voting
              </TabsTrigger>
              <TabsTrigger value="reports" className="gap-2">
                <AlertCircle className="h-4 w-4" />
                Reports
              </TabsTrigger>
              <TabsTrigger value="results" className="gap-2">
                <BarChart3 className="h-4 w-4" />
                Results
              </TabsTrigger>
            </TabsList>

            <TabsContent value="voting">
              <VotingSection />
            </TabsContent>

            <TabsContent value="reports">
              <ReportSection />
            </TabsContent>

            <TabsContent value="results">
              <ResultsSection />
            </TabsContent>
          </Tabs>
        ) : user.role === "analyst" ? (
          <Tabs defaultValue="reports" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid">
              <TabsTrigger value="reports" className="gap-2">
                <AlertCircle className="h-4 w-4" />
                Reports
              </TabsTrigger>
              <TabsTrigger value="analytics" className="gap-2">
                <BarChart3 className="h-4 w-4" />
                Analytics
              </TabsTrigger>
              <TabsTrigger value="results" className="gap-2">
                <Vote className="h-4 w-4" />
                Results
              </TabsTrigger>
            </TabsList>

            <TabsContent value="reports">
              <AnalystReports />
            </TabsContent>

            <TabsContent value="analytics">
              <AnalyticsSection />
            </TabsContent>

            <TabsContent value="results">
              <ResultsSection />
            </TabsContent>
          </Tabs>
        ) : (
          <Tabs defaultValue="analytics" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2 lg:w-auto lg:inline-grid">
              <TabsTrigger value="analytics" className="gap-2">
                <BarChart3 className="h-4 w-4" />
                Analytics
              </TabsTrigger>
              <TabsTrigger value="results" className="gap-2">
                <Vote className="h-4 w-4" />
                Results
              </TabsTrigger>
            </TabsList>

            <TabsContent value="analytics">
              <AnalyticsSection />
            </TabsContent>

            <TabsContent value="results">
              <ResultsSection />
            </TabsContent>
          </Tabs>
        )}
      </main>
    </div>
  );
};

export default Dashboard;

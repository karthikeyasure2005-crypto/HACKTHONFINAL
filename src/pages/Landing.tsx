import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Shield, Eye, BarChart3, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Shield,
      title: "Secure & Transparent",
      description: "Military-grade security ensuring every vote counts and election integrity is maintained."
    },
    {
      icon: Eye,
      title: "Real-time Monitoring",
      description: "Track election processes live with instant updates and anomaly detection."
    },
    {
      icon: BarChart3,
      title: "Data Analytics",
      description: "Comprehensive analytics and visualization tools for informed civic engagement."
    },
    {
      icon: Users,
      title: "Community Driven",
      description: "Empower citizens, observers, and analysts to participate in democratic processes."
    }
  ];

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
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => navigate("/login")}>
              Login
            </Button>
            <Button onClick={() => navigate("/register")} className="bg-gradient-to-r from-primary to-primary/90">
              Get Started
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20 text-center animate-fade-in">
        <div className="max-w-4xl mx-auto space-y-6">
          <h2 className="text-5xl md:text-6xl font-bold leading-tight">
            Safeguarding Democracy Through{" "}
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Transparency
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Monitor elections, prevent fraud, and inspire civic engagement with our comprehensive election monitoring platform.
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <Button size="lg" onClick={() => navigate("/register")} className="bg-gradient-to-r from-primary to-primary/90 shadow-elevated">
              Start Monitoring
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate("/login")}>
              Sign In
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="p-6 hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 border-border/50 bg-card/50 backdrop-blur-sm"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <feature.icon className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Roles Section */}
      <section className="container mx-auto px-6 py-20 bg-gradient-to-br from-secondary/30 to-transparent rounded-3xl">
        <h3 className="text-3xl font-bold text-center mb-12">Who Benefits?</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {[
            { role: "Citizens", desc: "Track elections, report issues, and engage in civic discussions" },
            { role: "Election Observers", desc: "Monitor activities, report anomalies, ensure fairness" },
            { role: "Data Analysts", desc: "Generate insights, analyze trends, provide real-time updates" },
            { role: "Administrators", desc: "Manage the system, ensure security, oversee operations" }
          ].map((item, index) => (
            <div key={index} className="text-center p-6">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent mx-auto mb-4 flex items-center justify-center text-white font-bold text-xl">
                {item.role[0]}
              </div>
              <h4 className="font-bold mb-2">{item.role}</h4>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-card/30 backdrop-blur-sm mt-20">
        <div className="container mx-auto px-6 py-8 text-center text-muted-foreground">
          <p>&copy; 2025 ElectionGuard. Building trust in democracy.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;

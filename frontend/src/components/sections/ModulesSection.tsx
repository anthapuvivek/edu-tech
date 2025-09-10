import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, 
  Users, 
  Trophy, 
  Bus, 
  Calendar, 
  MessageSquare,
  Brain,
  Camera,
  Route,
  ChevronRight
} from "lucide-react";

const ModulesSection = () => {
  const coreModules = [
    {
      icon: BookOpen,
      title: "Academic Tracking",
      description: "Comprehensive grade management, report cards, and assignment tracking.",
      features: ["Grade Management", "Report Cards", "Assignment Tracking", "Academic Analytics"],
      color: "primary",
      gradient: "bg-gradient-primary"
    },
    {
      icon: Users,
      title: "Attendance Management", 
      description: "Real-time attendance tracking with automated alerts and reporting.",
      features: ["Daily Attendance", "Automated Alerts", "Monthly Reports", "Pattern Analysis"],
      color: "accent",
      gradient: "bg-gradient-accent"
    },
    {
      icon: Trophy,
      title: "Activities & Events",
      description: "Track co-curricular activities, sports, and award participation points.",
      features: ["Activity Tracking", "Event Management", "Badge System", "Achievement Records"],
      color: "success",
      gradient: "bg-gradient-to-br from-success to-success/80"
    },
    {
      icon: Bus,
      title: "Bus Tracking",
      description: "GPS-based real-time bus tracking with RFID boarding system.",
      features: ["Live GPS Tracking", "RFID Boarding", "Route Optimization", "Parent Notifications"],
      color: "warning",
      gradient: "bg-gradient-to-br from-warning to-warning/80"
    },
    {
      icon: Calendar,
      title: "Events Calendar",
      description: "School-wide event management with automated reminders and scheduling.",
      features: ["Event Scheduling", "Automated Reminders", "Exam Calendar", "Holiday Planning"],
      color: "primary",
      gradient: "bg-gradient-primary"
    },
    {
      icon: MessageSquare,
      title: "Communication Hub",
      description: "Secure messaging between students, parents, teachers, and administration.",
      features: ["Direct Messaging", "Group Communication", "Announcement System", "Parent Portal"],
      color: "accent",
      gradient: "bg-gradient-accent"
    }
  ];

  const aiFeatures = [
    {
      icon: Brain,
      title: "Predictive Analytics",
      description: "AI-powered grade prediction and early intervention alerts."
    },
    {
      icon: Camera,
      title: "Face Recognition",
      description: "Automated attendance using advanced facial recognition technology."
    },
    {
      icon: Route,
      title: "Smart Routing",
      description: "AI-optimized bus routes with real-time traffic analysis."
    }
  ];

  return (
    <section id="modules" className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary" className="px-4 py-2">
            🎯 Core Modules
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold">
            Complete School Management
            <span className="block bg-gradient-primary bg-clip-text text-transparent">
              Ecosystem
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Six comprehensive modules designed to handle every aspect of school administration,
            from academics to transport, all integrated seamlessly.
          </p>
        </div>

        {/* Core Modules Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {coreModules.map((module, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-large transition-all duration-300 hover:-translate-y-2 bg-gradient-card border-2 hover:border-primary/20"
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className={`p-3 rounded-lg ${module.gradient} shadow-primary`}>
                    <module.icon className="h-6 w-6 text-white" />
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <CardTitle className="text-xl">{module.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">{module.description}</p>
                <div className="space-y-2">
                  {module.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      <span className="text-sm text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
                <Button 
                  variant="ghost" 
                  className="w-full mt-4 hover:bg-primary hover:text-primary-foreground"
                >
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* AI Features */}
        <div className="relative">
          <div className="text-center space-y-4 mb-12">
            <Badge className="px-4 py-2 bg-gradient-primary text-primary-foreground">
              🤖 AI-Powered Features
            </Badge>
            <h3 className="text-2xl md:text-4xl font-bold">
              Next-Generation Intelligence
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Cutting-edge AI integration for predictive insights, automation, and smart decision-making.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {aiFeatures.map((feature, index) => (
              <Card 
                key={index} 
                className="text-center p-6 bg-gradient-to-br from-card to-muted/30 hover:shadow-medium transition-all duration-300"
              >
                <div className="mx-auto w-16 h-16 bg-gradient-accent rounded-full flex items-center justify-center mb-4">
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h4 className="text-lg font-semibold mb-2">{feature.title}</h4>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ModulesSection;
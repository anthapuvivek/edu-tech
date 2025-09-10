import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  GraduationCap, 
  UserCheck, 
  Users, 
  Shield,
  ArrowRight,
  CheckCircle,
  Play
} from "lucide-react";
import DemoModal from "@/components/ui/demo-modal";

const LoginSection = () => {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  const userRoles = [
    {
      icon: GraduationCap,
      title: "Students",
      description: "Access grades, assignments, schedules, and connect with classmates.",
      features: [
        "View grades & report cards",
        "Submit assignments online",
        "Track attendance records",
        "Access study materials",
        "Join virtual classes"
      ],
      color: "primary",
      gradient: "bg-gradient-primary"
    },
    {
      icon: UserCheck,
      title: "Teachers", 
      description: "Manage classes, grade assignments, and communicate with students.",
      features: [
        "Grade management system",
        "Attendance tracking", 
        "Assignment creation",
        "Student progress analytics",
        "Parent communication"
      ],
      color: "accent",
      gradient: "bg-gradient-accent"
    },
    {
      icon: Users,
      title: "Parents",
      description: "Monitor your child's progress and stay connected with school.",
      features: [
        "Real-time grade updates",
        "Attendance notifications",
        "Bus tracking & alerts",
        "Teacher communication",
        "Event calendar access"
      ],
      color: "success", 
      gradient: "bg-gradient-to-br from-success to-success/80"
    },
    {
      icon: Shield,
      title: "Administration",
      description: "Complete school oversight with advanced analytics and management.",
      features: [
        "School-wide analytics",
        "Staff management",
        "System configuration",
        "Report generation",
        "Security oversight"
      ],
      color: "warning",
      gradient: "bg-gradient-to-br from-warning to-warning/80"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary" className="px-4 py-2">
            🔐 Role-Based Access
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold">
            Tailored Experience for
            <span className="block bg-gradient-primary bg-clip-text text-transparent">
              Every User
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Secure, personalized dashboards designed specifically for students, teachers, 
            parents, and administrators with role-appropriate features and permissions.
          </p>
        </div>

        {/* User Roles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {userRoles.map((role, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-large transition-all duration-300 hover:-translate-y-2 bg-gradient-card relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-primary/10 to-transparent rounded-bl-3xl"></div>
              
              <CardHeader className="text-center">
                <div className={`mx-auto p-4 rounded-xl ${role.gradient} shadow-primary mb-4`}>
                  <role.icon className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl">{role.title}</CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm text-center">{role.description}</p>
                
                <div className="space-y-3">
                  {role.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <Button 
                  className="w-full mt-6 group-hover:bg-primary group-hover:text-primary-foreground transition-all"
                  variant="outline"
                >
                  Access Portal
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Access Demo */}
        <Card className="max-w-4xl mx-auto bg-gradient-card shadow-large">
          <CardContent className="p-8">
            <div className="text-center space-y-6">
              <h3 className="text-2xl font-bold">Ready to Experience EduTrack AI?</h3>
              <p className="text-muted-foreground text-lg">
                Choose your role below to explore a personalized demo of our platform
              </p>
              
              <div className="flex flex-wrap justify-center gap-4 pt-4">
                <Button 
                  size="lg" 
                  className="bg-gradient-primary shadow-primary"
                  onClick={() => setIsDemoModalOpen(true)}
                >
                  <Play className="h-4 w-4 mr-2" />
                  Request Demo
                </Button>
                <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
                  Demo Student Portal
                </Button>
                <Button size="lg" variant="outline" className="border-success text-success hover:bg-success hover:text-success-foreground">
                  Demo Teacher Portal  
                </Button>
                <Button size="lg" variant="outline" className="border-warning text-warning hover:bg-warning hover:text-warning-foreground">
                  Demo Parent Portal
                </Button>
              </div>
              
              <p className="text-sm text-muted-foreground pt-4">
                No registration required • Full feature access • Instant setup
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Demo Modal */}
      <DemoModal 
        isOpen={isDemoModalOpen} 
        onClose={() => setIsDemoModalOpen(false)} 
      />
    </section>
  );
};

export default LoginSection;
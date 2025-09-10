import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Clock, Mail, Phone, School, User, CheckCircle, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { DemoBookingFormData, CreateDemoBookingRequest, ApiResponse } from "@/types/demo-booking";
import DemoBookingAPI from "@/services/demo-booking-api";

const DemoBookingForm = ({ onClose }: { onClose?: () => void }) => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<DemoBookingFormData>({
    name: "",
    designation: "",
    mobile: "",
    location: "",
    school_name: "",
    student_count: "",
    email: "",
    landline: "",
    meet_link: "",
    status: "pending"
  });

  const designations = [
    "Principal",
    "Vice Principal",
    "IT Administrator",
    "Academic Coordinator",
    "School Administrator",
    "Teacher",
    "Other"
  ];

  const studentCountRanges = [
    "1-50",
    "51-100",
    "101-200",
    "201-500",
    "501-1000",
    "1000+"
  ];

  const handleInputChange = (field: keyof DemoBookingFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const validateForm = (): string | null => {
    if (!formData.name.trim()) return "Name is required";
    if (!formData.email.trim()) return "Email is required";
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) return "Please enter a valid email address";
    
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const validationError = validateForm();
    if (validationError) {
      toast({
        title: "Validation Error",
        description: validationError,
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Convert form data to API request format
      const requestData: CreateDemoBookingRequest = {
        name: formData.name,
        designation: formData.designation || undefined,
        mobile: formData.mobile || undefined,
        location: formData.location || undefined,
        school_name: formData.school_name || undefined,
        student_count: formData.student_count ? parseInt(formData.student_count.toString()) : undefined,
        email: formData.email,
        landline: formData.landline || undefined,
        meet_link: formData.meet_link || undefined,
        status: 'pending'
      };

      const result = await DemoBookingAPI.createDemoBooking(requestData);

      if (result.success) {
        toast({
          title: "Demo Request Submitted!",
          description: "Thank you for your interest. We'll contact you soon to schedule your demo.",
        });
        
        // Reset form
        setFormData({
          name: "",
          designation: "",
          mobile: "",
          location: "",
          school_name: "",
          student_count: "",
          email: "",
          landline: "",
          meet_link: "",
          status: "pending"
        });

        // Close modal if onClose is provided
        if (onClose) {
          onClose();
        }
      } else {
        throw new Error(result.message || 'Failed to submit demo request');
      }
    } catch (error) {
      console.error('Error submitting demo request:', error);
      toast({
        title: "Submission Failed",
        description: error instanceof Error ? error.message : "Please try again later.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
          Request a Demo
        </CardTitle>
        <CardDescription className="text-lg">
          Schedule a personalized demonstration of our school management system
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              Personal Information
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@school.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="designation">Designation</Label>
                <Select value={formData.designation} onValueChange={(value) => handleInputChange('designation', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your designation" />
                  </SelectTrigger>
                  <SelectContent>
                    {designations.map((designation) => (
                      <SelectItem key={designation} value={designation}>
                        {designation}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="mobile">Mobile Number</Label>
                <Input
                  id="mobile"
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  value={formData.mobile}
                  onChange={(e) => handleInputChange('mobile', e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="landline">Landline Number</Label>
                <Input
                  id="landline"
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  value={formData.landline}
                  onChange={(e) => handleInputChange('landline', e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  type="text"
                  placeholder="City, State, Country"
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* School Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <School className="h-5 w-5 text-primary" />
              School Information
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="school_name">School Name</Label>
                <Input
                  id="school_name"
                  type="text"
                  placeholder="Enter your school name"
                  value={formData.school_name}
                  onChange={(e) => handleInputChange('school_name', e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="student_count">Student Count</Label>
                <Select value={formData.student_count.toString()} onValueChange={(value) => handleInputChange('student_count', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select student count range" />
                  </SelectTrigger>
                  <SelectContent>
                    {studentCountRanges.map((range) => (
                      <SelectItem key={range} value={range}>
                        {range} students
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Meeting Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              Meeting Information
            </h3>
            
            <div className="space-y-2">
              <Label htmlFor="meet_link">Meeting Link (Optional)</Label>
              <Input
                id="meet_link"
                type="url"
                placeholder="https://meet.google.com/your-meeting-link"
                value={formData.meet_link}
                onChange={(e) => handleInputChange('meet_link', e.target.value)}
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 bg-gradient-primary hover:shadow-large transition-all duration-300"
              size="lg"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Submitting...
                </>
              ) : (
                <>
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Request Demo
                </>
              )}
            </Button>
            
            {onClose && (
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="flex-1"
                size="lg"
              >
                Cancel
              </Button>
            )}
          </div>

          {/* Privacy Notice */}
          <p className="text-sm text-muted-foreground text-center">
            By submitting this form, you agree to our privacy policy. We'll use your information 
            to contact you about the demo and our services.
          </p>
        </form>
      </CardContent>
    </Card>
  );
};

export default DemoBookingForm;

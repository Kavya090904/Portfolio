import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Mail, Phone, MapPin, Linkedin, Send, MessageSquare } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));

    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. I'll get back to you soon!",
    });

    setFormData({ name: "", email: "", message: "" });
    setIsSubmitting(false);
  };

  const contactInfo = [
    {
      icon: <Mail className="w-5 h-5" />,
      label: "Email",
      value: "kavyakalpesh994@gmail.com",
      action: () => window.open("mailto:kavyakalpesh994@gmail.com")
    },
    {
      icon: <Phone className="w-5 h-5" />,
      label: "Phone",
      value: "9725077780",
      action: () => window.open("tel:+919725077780")
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      label: "Location",
      value: "Himatnagar, India",
      action: null
    },
    {
      icon: <Linkedin className="w-5 h-5" />,
      label: "LinkedIn",
      value: "linkedin.com/in/kavya-patel-66b068281",
      action: () => window.open("https://linkedin.com/in/kavya-patel-66b068281", "_blank")
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            Get In <span className="bg-gradient-primary bg-clip-text text-transparent">Touch</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            I'm always excited to discuss new projects, creative ideas, or opportunities to be part of your visions. 
            Let's connect and create something amazing together!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="p-8 shadow-medium border-0 animate-slide-up">
            <div className="flex items-center mb-6">
              <MessageSquare className="w-6 h-6 text-primary mr-3" />
              <h2 className="text-2xl font-bold">Send a Message</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Your Name</Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="border-0 shadow-soft"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="border-0 shadow-soft"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Your Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Tell me about your project, ideas, or how I can help you..."
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="border-0 shadow-soft resize-none"
                />
              </div>

              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-gradient-primary shadow-soft hover:shadow-medium transition-all"
              >
                {isSubmitting ? (
                  "Sending..."
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8 animate-slide-up" style={{ animationDelay: "200ms" }}>
            <Card className="p-8 shadow-medium border-0">
              <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div 
                    key={info.label}
                    className={`flex items-center space-x-4 p-4 rounded-lg transition-all ${
                      info.action ? 'hover:bg-accent cursor-pointer group' : 'bg-muted/30'
                    }`}
                    onClick={info.action || undefined}
                  >
                    <div className="p-2 bg-primary/10 rounded-lg text-primary">
                      {info.icon}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-muted-foreground">{info.label}</p>
                      <p className={`font-medium ${info.action ? 'group-hover:text-primary' : ''} transition-colors`}>
                        {info.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Availability Card */}
            <Card className="p-8 shadow-soft border-0 bg-gradient-primary/5">
              <h3 className="text-xl font-bold mb-4">Let's Work Together</h3>
              <p className="text-muted-foreground mb-6">
                I'm currently available for new projects and opportunities. Whether you need 
                UI/UX design, web development, or consultation, I'd love to hear from you.
              </p>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-primary mb-1">24hrs</div>
                  <p className="text-xs text-muted-foreground">Response Time</p>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary mb-1">Available</div>
                  <p className="text-xs text-muted-foreground">For Projects</p>
                </div>
              </div>
            </Card>

            {/* Social Links */}
            <Card className="p-6 shadow-soft border-0">
              <h3 className="text-lg font-semibold mb-4">Connect With Me</h3>
              <div className="flex space-x-4">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => window.open("https://linkedin.com/in/kavya-patel-66b068281", "_blank")}
                  className="hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => window.open("mailto:kavyakalpesh994@gmail.com")}
                  className="hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Briefcase, GraduationCap, Smartphone, Globe, Shield, Zap, Figma } from "lucide-react";

const Projects = () => {
  const clientProjects = [
    {
      title: "Indux Properties",
      description: "Business website with service showcase and responsive design",
      icon: <Briefcase className="w-6 h-6" />,
      type: "Business Website",
      technologies: ["HTML", "CSS", "Responsive Design"],
      figmaLink: "https://www.figma.com/design/1JP5ETu8euqYv6558h05dp/Indux-Properties-1.0?m=auto&t=pvTapwFSM01suCC3-1"
    },
    {
      title: "Ladakh Tourism Website",
      description: "Travel-focused site with destination highlights, gallery, and mobile-first layout",
      icon: <Globe className="w-6 h-6" />,
      type: "Tourism Website",
      technologies: ["HTML", "CSS", "Mobile-First", "Gallery"],
      figmaLink: "https://www.figma.com/design/9ilaoxkOZCMynHrSmUfggt/Ladakh?node-id=960-64&t=7wzbQXK2iy5RRPef-1"
    },
    {
      title: "Gym Website",
      description: "Fitness business site with trainer profiles, schedule, and contact form",
      icon: <Zap className="w-6 h-6" />,
      type: "Fitness Website", 
      technologies: ["HTML", "CSS", "Forms", "Responsive"]
    }
  ];

  const academicProjects = [
    {
      title: "Eco Pulse",
      description: "Mobile app to track and reduce carbon footprint with daily eco tasks, eco-coins, and challenges",
      icon: <Smartphone className="w-6 h-6" />,
      type: "Mobile App",
      technologies: ["Android Studio", "Java", "UI/UX"],
      features: ["Carbon Tracking", "Eco-coins System", "Daily Challenges"],
      githubLink: "https://github.com/git112/EcoPulse_50"
    },
    {
      title: "Online Auction System",
      description: "Land plot auction system with real-time bidding and remote access capabilities",
      icon: <GraduationCap className="w-6 h-6" />,
      type: "Web Application",
      technologies: ["Java", "SQL", "Real-time"],
      features: ["Real-time Bidding", "Remote Access", "Plot Management"],
      githubLink: "https://github.com/Kavya090904/Online-Auction-System.git"
    },
    {
      title: "AgriConnect",
      description: "Platform for farmers to easily access agricultural items, tools, and resources with streamlined connectivity",
      icon: <Globe className="w-6 h-6" />,
      type: "Web Application",
      technologies: ["Web Development", "Database", "UI/UX"],
      features: ["Easy Access", "Resource Management", "Farmer Connectivity", "Item Catalog"],
      githubLink: "https://github.com/Kavya090904/SGP-PROJECT.git"
    },
    {
      title: "Home Security System",
      description: "IoT project using Arduino with fire/water detection, alerts via buzzer, LED, and mobile Bluetooth",
      icon: <Shield className="w-6 h-6" />,
      type: "IoT Project",
      technologies: ["Arduino", "IoT", "Bluetooth", "Sensors"],
      features: ["Fire Detection", "Water Detection", "Mobile Alerts", "LED Indicators"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            My <span className="bg-gradient-primary bg-clip-text text-transparent">Projects</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            A collection of my work spanning client projects, academic endeavors, and personal innovations. 
            Each project represents a step in my journey as a developer and designer.
          </p>
        </div>

        {/* Client Projects */}
        <section className="mb-16 animate-slide-up">
          <div className="flex items-center mb-8">
            <Briefcase className="w-8 h-8 text-primary mr-3" />
            <h2 className="text-3xl font-bold">Client Projects</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clientProjects.map((project, index) => (
              <Card key={project.title} className="p-6 shadow-soft border-0 hover:shadow-medium transition-all group" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="flex items-center mb-4">
                  <div className="p-2 bg-accent rounded-lg text-primary mr-3">
                    {project.icon}
                  </div>
                  <Badge variant="outline" className="text-xs">{project.type}</Badge>
                </div>
                
                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
                
                {project.figmaLink && (
                  <Button variant="outline" size="sm" className="w-full" asChild>
                    <a href={project.figmaLink} target="_blank" rel="noopener noreferrer">
                      <Figma className="w-4 h-4 mr-2" />
                      View Design
                    </a>
                  </Button>
                )}
              </Card>
            ))}
          </div>
        </section>

        {/* Academic/Personal Projects */}
        <section className="animate-slide-up" style={{ animationDelay: "300ms" }}>
          <div className="flex items-center mb-8">
            <GraduationCap className="w-8 h-8 text-primary mr-3" />
            <h2 className="text-3xl font-bold">Academic & Personal Projects</h2>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {academicProjects.map((project, index) => (
              <Card key={project.title} className="p-8 shadow-soft border-0 hover:shadow-medium transition-all group" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center">
                    <div className="p-3 bg-accent rounded-lg text-primary mr-4">
                      {project.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <Badge variant="outline" className="text-xs mt-1">{project.type}</Badge>
                    </div>
                  </div>
                </div>
                
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold mb-3">Key Features:</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {project.features.map((feature) => (
                      <div key={feature} className="flex items-center text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
                
                {project.githubLink && (
                  <Button variant="outline" size="sm" className="w-full" asChild>
                    <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4 mr-2" />
                      View Code
                    </a>
                  </Button>
                )}
              </Card>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="mt-16 text-center animate-fade-in" style={{ animationDelay: "500ms" }}>
          <Card className="p-8 shadow-medium border-0 bg-gradient-primary/5">
            <h3 className="text-2xl font-bold mb-4">Interested in Working Together?</h3>
            <p className="text-muted-foreground mb-6">
              I'm always excited to take on new challenges and create innovative solutions. 
              Let's discuss how we can bring your ideas to life!
            </p>
            <Button className="bg-gradient-primary shadow-soft" asChild>
              <a href="/contact">
                Get In Touch
                <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default Projects;
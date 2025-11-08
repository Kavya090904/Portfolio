import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Briefcase, MapPin, Calendar, Users, Lightbulb, Code, Palette, ExternalLink } from "lucide-react";

const Experience = () => {
  const experience = {
    company: "Indux Solar Company",
    role: "UI/UX Intern",
    location: "Pune, Maharashtra",
    duration: "3 Months",
    description: "Worked on website design and development. Created responsive layouts for solar services using Figma and HTML/CSS. Gained hands-on experience with client communication and collaborative design.",
    responsibilities: [
      "Designed responsive website layouts for solar energy services",
      "Developed user-friendly interfaces using HTML, CSS, and modern design principles",
      "Collaborated with development team to implement design solutions",
      "Created wireframes and prototypes using Figma",
      "Conducted client communication and gathered requirements",
      "Optimized designs for mobile-first responsive layouts",
      "Participated in design reviews and iterative improvement processes"
    ],
    skills: ["UI/UX Design", "Figma", "HTML", "CSS", "Responsive Design", "Client Communication", "Wireframing", "Prototyping"],
    achievements: [
      "Successfully delivered responsive website design for solar services",
      "Improved user experience through intuitive interface design",
      "Gained valuable experience in client-facing design work",
      "Enhanced technical skills in web development"
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-subtle py-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            My <span className="bg-gradient-primary bg-clip-text text-transparent">Experience</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            My professional journey in UI/UX design and web development, highlighting key projects, 
            skills developed, and contributions to real-world business solutions.
          </p>
        </div>

        {/* Main Experience Card */}
        <Card className="p-8 shadow-medium border-0 mb-8 animate-slide-up">
          <div className="flex items-start justify-between flex-wrap gap-4 mb-6">
            <div className="flex items-center">
              <div className="p-3 bg-primary/10 rounded-full text-primary mr-4">
                <Briefcase className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-primary">{experience.role}</h2>
                <h3 className="text-xl font-semibold text-foreground">{experience.company}</h3>
              </div>
            </div>
            <Badge className="bg-gradient-primary text-sm px-4 py-2">Internship</Badge>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="flex items-center text-muted-foreground">
              <MapPin className="w-5 h-5 mr-2 text-primary" />
              <span>{experience.location}</span>
            </div>
            <div className="flex items-center text-muted-foreground">
              <Calendar className="w-5 h-5 mr-2 text-primary" />
              <span>{experience.duration}</span>
            </div>
          </div>

          <p className="text-muted-foreground leading-relaxed mb-8">
            {experience.description}
          </p>

          {/* Key Responsibilities */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <Users className="w-6 h-6 text-primary mr-2" />
              <h4 className="text-lg font-semibold">Key Responsibilities</h4>
            </div>
            <div className="grid md:grid-cols-2 gap-3">
              {experience.responsibilities.map((responsibility, index) => (
                <div key={index} className="flex items-start text-sm text-muted-foreground">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3 mt-2 flex-shrink-0"></div>
                  <span>{responsibility}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Developed */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <Code className="w-6 h-6 text-primary mr-2" />
              <h4 className="text-lg font-semibold">Skills Developed</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {experience.skills.map((skill) => (
                <Badge key={skill} variant="outline" className="text-xs">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div>
            <div className="flex items-center mb-4">
              <Lightbulb className="w-6 h-6 text-primary mr-2" />
              <h4 className="text-lg font-semibold">Key Achievements</h4>
            </div>
            <div className="space-y-3">
              {experience.achievements.map((achievement, index) => (
                <div key={index} className="flex items-start text-sm text-muted-foreground">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3 mt-2 flex-shrink-0"></div>
                  <span>{achievement}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Experience Highlights */}
        <div className="grid md:grid-cols-3 gap-6 mb-8 animate-slide-up" style={{ animationDelay: "200ms" }}>
          <Card className="p-6 shadow-soft border-0 text-center">
            <div className="p-3 bg-primary/10 rounded-full text-primary mx-auto mb-4 w-fit">
              <Palette className="w-6 h-6" />
            </div>
            <h4 className="font-semibold mb-2">Design Focus</h4>
            <p className="text-sm text-muted-foreground">
              Specialized in creating user-centered designs for renewable energy solutions
            </p>
          </Card>

          <Card className="p-6 shadow-soft border-0 text-center">
            <div className="p-3 bg-primary/10 rounded-full text-primary mx-auto mb-4 w-fit">
              <Code className="w-6 h-6" />
            </div>
            <h4 className="font-semibold mb-2">Technical Skills</h4>
            <p className="text-sm text-muted-foreground">
              Developed proficiency in modern web technologies and design tools
            </p>
          </Card>

          <Card className="p-6 shadow-soft border-0 text-center">
            <div className="p-3 bg-primary/10 rounded-full text-primary mx-auto mb-4 w-fit">
              <Users className="w-6 h-6" />
            </div>
            <h4 className="font-semibold mb-2">Collaboration</h4>
            <p className="text-sm text-muted-foreground">
              Enhanced communication skills through client interaction and team work
            </p>
          </Card>
        </div>

        {/* Future Goals */}
        <Card className="p-8 shadow-medium border-0 bg-gradient-primary/5 text-center animate-fade-in" style={{ animationDelay: "400ms" }}>
          <h3 className="text-2xl font-bold mb-4">Looking Forward</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            I'm actively seeking new opportunities to apply my UI/UX design skills and contribute to innovative projects. 
            My internship experience has strengthened my foundation and prepared me for more challenging roles in design and development.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button className="bg-gradient-primary shadow-soft" asChild>
              <a href="/contact">
                Get In Touch
                <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a href="/projects">
                View My Work
              </a>
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Experience;
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Award, Code, Palette, Database, Wrench, Users, MessageSquare, Globe } from "lucide-react";

const About = () => {
  const skills = {
    Frontend: ["HTML", "CSS"],
    Programming: ["Java", "Python"],
    Backend: ["SQL"],
    Tools: ["Figma", "Visual Studio", "Android Studio", "Draw.io"],
    Soft: ["Team Management", "Documentation"],
    Languages: ["Gujarati", "Hindi", "English"]
  };

  const skillIcons = {
    Frontend: <Code className="w-5 h-5" />,
    Programming: <Code className="w-5 h-5" />,
    Backend: <Database className="w-5 h-5" />,
    Tools: <Wrench className="w-5 h-5" />,
    Soft: <Users className="w-5 h-5" />,
    Languages: <MessageSquare className="w-5 h-5" />
  };

  return (
    <div className="min-h-screen bg-gradient-subtle py-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            About <span className="bg-gradient-primary bg-clip-text text-transparent">Me</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            I am currently pursuing B.Tech in Information Technology. I am passionate about UI/UX design and web development. 
            Looking for real-world projects and internships to enhance my skills, grow professionally, and contribute to user-focused solutions.
          </p>
        </div>

        {/* Education Section */}
        <section className="mb-16 animate-slide-up">
          <div className="flex items-center mb-8">
            <GraduationCap className="w-8 h-8 text-primary mr-3" />
            <h2 className="text-3xl font-bold">Education</h2>
          </div>
          
          <div className="space-y-6">
            <Card className="p-6 shadow-soft border-0">
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">B.Tech in Information Technology</h3>
                  <p className="text-primary font-medium mb-1">Charusat University of Science & Technology</p>
                  <p className="text-muted-foreground">08/2024 – Present</p>
                </div>
                <Badge variant="secondary" className="text-sm">Current</Badge>
              </div>
            </Card>

            <Card className="p-6 shadow-soft border-0">
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">Diploma in Information Technology</h3>
                  <p className="text-primary font-medium mb-1">Gujarat Technological University</p>
                  <p className="text-muted-foreground mb-2">05/2021 – 05/2024</p>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <Award className="w-4 h-4 text-primary mr-1" />
                      <span className="text-sm font-medium">CGPA: 9.63</span>
                    </div>
                    <Badge className="bg-gradient-primary">🥇 First Rank Holder</Badge>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Skills Section */}
        <section className="animate-slide-up" style={{ animationDelay: "200ms" }}>
          <div className="flex items-center mb-8">
            <Palette className="w-8 h-8 text-primary mr-3" />
            <h2 className="text-3xl font-bold">Skills</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(skills).map(([category, skillList]) => (
              <Card key={category} className="p-6 shadow-soft border-0 hover:shadow-medium transition-shadow">
                <div className="flex items-center mb-4">
                  {skillIcons[category as keyof typeof skillIcons]}
                  <h3 className="text-lg font-semibold ml-2">{category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skillList.map((skill) => (
                    <Badge key={skill} variant="outline" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Personal Quote */}
        <section className="mt-16 text-center animate-fade-in" style={{ animationDelay: "400ms" }}>
          <Card className="p-8 shadow-medium border-0 bg-gradient-primary/5">
            <blockquote className="text-lg italic text-muted-foreground mb-4">
              "The best way to predict the future is to design it."
            </blockquote>
            <p className="text-sm text-muted-foreground">
              This philosophy drives my approach to UI/UX design and development, 
              always thinking about how design can shape better user experiences.
            </p>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default About;
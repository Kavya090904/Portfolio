import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Award, FileText, Zap, Star, Medal } from "lucide-react";

const Achievements = () => {
  const academicAchievements = [
    {
      title: "1st Rank Holder",
      description: "Diploma in Information Technology",
      institution: "Gujarat Technological University (GTU)",
      cgpa: "9.63",
      icon: <Trophy className="w-6 h-6" />
    }
  ];

  const certificates = [
    {
      title: "Web Designing",
      provider: "Great Learning",
      icon: <FileText className="w-5 h-5" />,
      category: "Web Development"
    },
    {
      title: "UI/UX Designing",
      provider: "Great Learning", 
      icon: <FileText className="w-5 h-5" />,
      category: "Design"
    },
    {
      title: "Cloud Computing",
      provider: "IBM",
      icon: <FileText className="w-5 h-5" />,
      category: "Cloud Technology"
    },
    {
      title: "Data Structures & Algorithms",
      provider: "NPTEL",
      icon: <FileText className="w-5 h-5" />,
      category: "Programming"
    },
    {
      title: "Java Programming",
      provider: "HackerRank",
      icon: <FileText className="w-5 h-5" />,
      category: "Programming"
    }
  ];

  const hackathons = [
    {
      title: "Odoo x Gujarat Vidhyapith Hackathon",
      status: "Selected",
      description: "Successfully selected for prestigious hackathon collaboration",
      icon: <Zap className="w-5 h-5" />,
      badge: "Selected"
    },
    {
      title: "Odoo Hackathon 2025",
      status: "Participated",
      description: "Participated in innovative technology hackathon",
      icon: <Star className="w-5 h-5" />,
      badge: "Participated"
    },
    {
      title: "WWT Hackathon",
      status: "Participated", 
      description: "Engaged in competitive programming and innovation challenge",
      icon: <Medal className="w-5 h-5" />,
      badge: "Participated"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            My <span className="bg-gradient-primary bg-clip-text text-transparent">Achievements</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            A collection of my academic excellence, professional certifications, and competitive programming achievements 
            that showcase my commitment to continuous learning and growth.
          </p>
        </div>

        {/* Academic Achievements */}
        <section className="mb-16 animate-slide-up">
          <div className="flex items-center mb-8">
            <Trophy className="w-8 h-8 text-primary mr-3" />
            <h2 className="text-3xl font-bold">Academic Excellence</h2>
          </div>
          
          <div className="grid gap-6">
            {academicAchievements.map((achievement, index) => (
              <Card key={achievement.title} className="p-8 shadow-medium border-0 bg-gradient-primary/5" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="flex items-start justify-between flex-wrap gap-4">
                  <div className="flex items-center">
                    <div className="p-3 bg-primary/10 rounded-full text-primary mr-4">
                      {achievement.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-2 text-primary">{achievement.title}</h3>
                      <p className="text-lg font-medium mb-1">{achievement.description}</p>
                      <p className="text-muted-foreground">{achievement.institution}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge className="bg-gradient-primary text-lg px-4 py-2">🥇 CGPA: {achievement.cgpa}</Badge>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Certificates */}
        <section className="mb-16 animate-slide-up" style={{ animationDelay: "200ms" }}>
          <div className="flex items-center mb-8">
            <Award className="w-8 h-8 text-primary mr-3" />
            <h2 className="text-3xl font-bold">Certifications</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificates.map((cert, index) => (
              <Card key={cert.title} className="p-6 shadow-soft border-0 hover:shadow-medium transition-all group" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="flex items-center mb-4">
                  <div className="p-2 bg-accent rounded-lg text-primary mr-3">
                    {cert.icon}
                  </div>
                  <Badge variant="outline" className="text-xs">{cert.category}</Badge>
                </div>
                
                <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                  {cert.title}
                </h3>
                
                <p className="text-muted-foreground text-sm mb-4">
                  Certified by <span className="font-medium">{cert.provider}</span>
                </p>
                
                <Badge variant="secondary" className="text-xs">
                  ✅ Completed
                </Badge>
              </Card>
            ))}
          </div>
        </section>

        {/* Hackathon Participation */}
        <section className="animate-slide-up" style={{ animationDelay: "400ms" }}>
          <div className="flex items-center mb-8">
            <Zap className="w-8 h-8 text-primary mr-3" />
            <h2 className="text-3xl font-bold">Hackathon Participation</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hackathons.map((hackathon, index) => (
              <Card key={hackathon.title} className="p-6 shadow-soft border-0 hover:shadow-medium transition-all group" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="flex items-start justify-between mb-4">
                  <div className="p-2 bg-accent rounded-lg text-primary">
                    {hackathon.icon}
                  </div>
                  <Badge 
                    variant={hackathon.status === "Selected" ? "default" : "secondary"}
                    className={hackathon.status === "Selected" ? "bg-gradient-primary" : ""}
                  >
                    {hackathon.status === "Selected" ? "✅" : "🚀"} {hackathon.badge}
                  </Badge>
                </div>
                
                <h3 className="text-lg font-semibold mb-3 group-hover:text-primary transition-colors">
                  {hackathon.title}
                </h3>
                
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {hackathon.description}
                </p>
              </Card>
            ))}
          </div>
        </section>

        {/* Achievement Summary */}
        <section className="mt-16 text-center animate-fade-in" style={{ animationDelay: "600ms" }}>
          <Card className="p-8 shadow-medium border-0 bg-gradient-primary/5">
            <h3 className="text-2xl font-bold mb-4">Achievement Highlights</h3>
            <div className="grid md:grid-cols-3 gap-6 mt-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">🥇</div>
                <p className="text-sm text-muted-foreground">First Rank in Diploma</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">5</div>
                <p className="text-sm text-muted-foreground">Professional Certificates</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">3</div>
                <p className="text-sm text-muted-foreground">Hackathon Participations</p>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default Achievements;
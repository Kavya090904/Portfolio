import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8 animate-fade-in">
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                  Hi, I'm{" "}
                  <span className="bg-gradient-primary bg-clip-text text-transparent">
                    Kavya Patel
                  </span>
                </h1>
                <h2 className="text-2xl lg:text-3xl text-muted-foreground font-medium">
                  UI/UX Designer | Creative Thinker | Developer
                </h2>
                <p className="text-lg text-muted-foreground max-w-md">
                  "Passionate about creative design and solving real-world problems through innovation."
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <Button 
                  size="lg" 
                  className="bg-gradient-primary shadow-medium hover:shadow-soft transition-all"
                  onClick={() => window.open("https://drive.google.com/file/d/1CJt7VUz4mAyKFNq0UXfSMC1BW72Tfv6j/view?usp=sharing", "_blank")}
                >
                  <Download className="w-5 h-5 mr-2" />
                  Download Resume
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/contact">
                    <Mail className="w-5 h-5 mr-2" />
                    Get In Touch
                  </Link>
                </Button>
              </div>

              <div className="flex space-x-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => window.open("https://linkedin.com/in/kavya-patel-66b068281", "_blank")}
                >
                  <Linkedin className="w-5 h-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => window.open("mailto:kavyakalpesh994@gmail.com", "_blank")}
                >
                  <Mail className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* Right Content - Image */}
            <div className="flex justify-center lg:justify-end animate-scale-in">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-primary rounded-full blur-2xl opacity-20 scale-110"></div>
                <img
                  src="/lovable-uploads/386b89d1-483c-4ebc-aaf5-06b0a5b5aa82.png"
                  alt="Kavya Patel"
                  className="relative w-80 h-80 lg:w-96 lg:h-96 object-cover rounded-full shadow-medium border-4 border-card"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Navigation Cards */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12">Explore My Portfolio</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "About Me", desc: "Learn about my background and education", path: "/about", icon: "👩‍💻" },
              { title: "Projects", desc: "Explore my creative work and development", path: "/projects", icon: "🔧" },
              { title: "Achievements", desc: "My academic and professional milestones", path: "/achievements", icon: "🏆" },
              { title: "Experience", desc: "Professional journey and internships", path: "/experience", icon: "🧑‍💼" },
              { title: "Contact", desc: "Let's connect and collaborate", path: "/contact", icon: "📬" },
              { title: "Hobbies", desc: "My interests outside of work", path: "/hobbies", icon: "✏️" },
            ].map((item, index) => (
              <Card key={item.title} className="p-6 hover:shadow-medium transition-all animate-slide-up cursor-pointer group border-0 shadow-soft" style={{ animationDelay: `${index * 100}ms` }}>
                <Link to={item.path} className="block">
                  <div className="text-3xl mb-3">{item.icon}</div>
                  <h4 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-muted-foreground mb-4">{item.desc}</p>
                  <div className="flex items-center text-primary group-hover:translate-x-1 transition-transform">
                    <span className="text-sm font-medium">Learn more</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </div>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
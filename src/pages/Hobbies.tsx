import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Palette, Heart, Zap, Smile } from "lucide-react";

const Hobbies = () => {
  const hobbies = [
    {
      title: "Drawing & Sketching",
      description: "I love expressing creativity through art. Drawing helps me visualize ideas and enhances my design skills for UI/UX work.",
      icon: <Palette className="w-8 h-8" />,
      benefits: ["Enhances creativity", "Improves visual thinking", "Stress relief", "Design inspiration"],
      gradient: "from-pink-500 to-purple-600"
    },
    {
      title: "Yoga & Meditation",
      description: "Regular practice helps maintain mental clarity, focus, and balance. It's essential for my productivity and well-being.",
      icon: <Heart className="w-8 h-8" />,
      benefits: ["Mental clarity", "Stress management", "Better focus", "Physical wellness"],
      gradient: "from-green-500 to-teal-600"
    },
    {
      title: "Playing Badminton",
      description: "An active sport that keeps me physically fit and provides a great way to unwind after coding sessions.",
      icon: <Zap className="w-8 h-8" />,
      benefits: ["Physical fitness", "Quick reflexes", "Team spirit", "Competitive spirit"],
      gradient: "from-blue-500 to-cyan-600"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            My <span className="bg-gradient-primary bg-clip-text text-transparent">Hobbies</span> & Interests
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Beyond coding and design, I believe in maintaining a balanced lifestyle. 
            Here are the activities that keep me inspired, creative, and energized in both my personal and professional life.
          </p>
        </div>

        {/* Hobbies Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {hobbies.map((hobby, index) => (
            <Card key={hobby.title} className="p-8 shadow-medium border-0 hover:shadow-soft transition-all group animate-slide-up" style={{ animationDelay: `${index * 200}ms` }}>
              <div className="text-center mb-6">
                <div className="p-4 bg-accent rounded-full text-primary mx-auto mb-4 w-fit group-hover:scale-110 transition-transform">
                  {hobby.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {hobby.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {hobby.description}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-semibold mb-3">Benefits:</h4>
                <div className="grid grid-cols-2 gap-2">
                  {hobby.benefits.map((benefit) => (
                    <Badge key={benefit} variant="outline" className="text-xs justify-center">
                      {benefit}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* How Hobbies Help My Work */}
        <section className="animate-fade-in" style={{ animationDelay: "600ms" }}>
          <Card className="p-8 shadow-medium border-0 bg-gradient-primary/5">
            <div className="text-center mb-8">
              <div className="p-3 bg-primary/10 rounded-full text-primary mx-auto mb-4 w-fit">
                <Smile className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-bold mb-4">How My Hobbies Enhance My Work</h2>
              <p className="text-muted-foreground max-w-3xl mx-auto">
                Each of my hobbies contributes to my professional growth in unique ways, 
                making me a more well-rounded designer and developer.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl mb-3">🎨</div>
                <h4 className="font-semibold mb-2">Creative Problem Solving</h4>
                <p className="text-sm text-muted-foreground">
                  Drawing enhances my ability to visualize solutions and think creatively about user interfaces.
                </p>
              </div>

              <div className="text-center">
                <div className="text-4xl mb-3">🧘</div>
                <h4 className="font-semibold mb-2">Focus & Clarity</h4>
                <p className="text-sm text-muted-foreground">
                  Meditation helps maintain focus during long coding sessions and makes better design decisions.
                </p>
              </div>

              <div className="text-center">
                <div className="text-4xl mb-3">🏸</div>
                <h4 className="font-semibold mb-2">Quick Thinking</h4>
                <p className="text-sm text-muted-foreground">
                  Badminton improves reflexes and quick decision-making, valuable skills in fast-paced development.
                </p>
              </div>
            </div>
          </Card>
        </section>

        {/* Life Philosophy */}
        <section className="mt-16 text-center animate-fade-in" style={{ animationDelay: "800ms" }}>
          <Card className="p-8 shadow-soft border-0 max-w-3xl mx-auto">
            <blockquote className="text-xl italic text-muted-foreground mb-4">
              "A balanced life leads to balanced design. Every hobby teaches me something new that I can apply to my work."
            </blockquote>
            <p className="text-sm text-muted-foreground">
              I believe that diverse interests make better designers. By staying curious and engaged with various activities, 
              I bring fresh perspectives to every project I work on.
            </p>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default Hobbies;
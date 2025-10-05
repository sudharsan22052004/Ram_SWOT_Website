import { Users, Target, Award, Clock } from "lucide-react";

const About = () => {
  const stats = [
    { icon: Users, label: "Happy Clients", value: "500+" },
    { icon: Target, label: "Projects Completed", value: "1200+" },
    { icon: Award, label: "Awards Won", value: "25" },
    { icon: Clock, label: "Years Experience", value: "15+" },
  ];

  const team = [
    {
      name: "John Smith",
      role: "CEO & Founder",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
    },
    {
      name: "Sarah Johnson",
      role: "CTO",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face",
    },
    {
      name: "Mike Chen",
      role: "Head of Operations",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
    },
    {
      name: "Emily Davis",
      role: "Creative Director",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="font-poppins font-bold text-4xl md:text-5xl text-foreground mb-6">
              About BusinessPro
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              We are a team of passionate professionals dedicated to delivering exceptional business solutions 
              that drive growth and success for our clients.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-smooth">
                  <stat.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground" />
                </div>
                <div className="font-poppins font-bold text-3xl text-foreground mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-poppins font-bold text-3xl md:text-4xl text-foreground mb-6">
                Our Mission & Vision
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-poppins font-semibold text-xl text-foreground mb-3">Mission</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To empower businesses with innovative solutions and exceptional service, helping them 
                    achieve sustainable growth and competitive advantage in their markets.
                  </p>
                </div>
                <div>
                  <h3 className="font-poppins font-semibold text-xl text-foreground mb-3">Vision</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To be the leading provider of comprehensive business solutions, recognized for our 
                    expertise, innovation, and commitment to client success.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-primary rounded-2xl p-8 text-center">
              <div className="text-primary-foreground">
                <h3 className="font-poppins font-bold text-2xl mb-4">15+ Years</h3>
                <p className="text-lg opacity-90">
                  of excellence in delivering professional business solutions across various industries.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-poppins font-bold text-3xl md:text-4xl text-foreground mb-6">
              Meet Our Team
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our experienced professionals are committed to delivering exceptional results for every project.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-card rounded-2xl p-6 shadow-card hover-lift text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="font-poppins font-semibold text-lg text-card-foreground mb-2">
                  {member.name}
                </h3>
                <p className="text-muted-foreground">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
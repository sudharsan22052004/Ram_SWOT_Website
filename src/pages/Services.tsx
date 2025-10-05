import { Code, Palette, BarChart3, Smartphone, Cloud, Shield, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const Services = () => {
  const services = [
    {
      icon: Code,
      title: "Web Development",
      description: "Custom web applications built with modern technologies and best practices.",
      features: ["Responsive Design", "SEO Optimization", "Fast Performance", "Security Focus"],
      color: "bg-blue-500/10 text-blue-600",
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "Beautiful and intuitive interfaces that enhance user experience.",
      features: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
      color: "bg-purple-500/10 text-purple-600",
    },
    {
      icon: BarChart3,
      title: "Digital Marketing",
      description: "Data-driven marketing strategies to grow your online presence.",
      features: ["Social Media", "Content Strategy", "Analytics", "Ad Campaigns"],
      color: "bg-green-500/10 text-green-600",
    },
    {
      icon: Smartphone,
      title: "Mobile Development",
      description: "Native and cross-platform mobile apps for iOS and Android.",
      features: ["Native Apps", "Cross-Platform", "App Store Optimization", "Maintenance"],
      color: "bg-orange-500/10 text-orange-600",
    },
    {
      icon: Cloud,
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure and migration services.",
      features: ["Cloud Migration", "Infrastructure", "DevOps", "Monitoring"],
      color: "bg-cyan-500/10 text-cyan-600",
    },
    {
      icon: Shield,
      title: "Cybersecurity",
      description: "Comprehensive security solutions to protect your business.",
      features: ["Security Audit", "Compliance", "Threat Detection", "Training"],
      color: "bg-red-500/10 text-red-600",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="font-poppins font-bold text-4xl md:text-5xl text-foreground mb-6">
              Our Services
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Comprehensive business solutions tailored to your needs. From web development to 
              digital marketing, we have the expertise to help your business thrive.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-card rounded-2xl p-8 shadow-card hover-lift border border-border">
                <div className={`w-16 h-16 rounded-xl ${service.color} flex items-center justify-center mb-6`}>
                  <service.icon className="w-8 h-8" />
                </div>
                
                <h3 className="font-poppins font-bold text-xl text-card-foreground mb-4">
                  {service.title}
                </h3>
                
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-2 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Button variant="outline" className="w-full group">
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-poppins font-bold text-3xl md:text-4xl mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Let's discuss how our services can help your business achieve its goals. 
            Contact us today for a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg" className="gap-2">
              Get Free Quote
            </Button>
            <Button variant="outline" size="lg" className="gap-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              Schedule Call
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
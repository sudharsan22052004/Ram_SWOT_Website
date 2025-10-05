import { ExternalLink, Calendar, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";

const Projects = () => {
  const categories = ["All", "Web Development", "Mobile Apps", "E-commerce", "Branding"];
  
  const projects = [
    {
      title: "E-Commerce Platform",
      category: "E-commerce",
      description: "Modern online shopping platform with advanced features and seamless user experience.",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop",
      date: "2024",
      tags: ["React", "Node.js", "MongoDB"],
      link: "#"
    },
    {
      title: "Healthcare Mobile App",
      category: "Mobile Apps",
      description: "Comprehensive healthcare management app for patients and healthcare providers.",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop",
      date: "2024",
      tags: ["React Native", "Firebase", "AI"],
      link: "#"
    },
    {
      title: "Corporate Website",
      category: "Web Development",
      description: "Professional corporate website with modern design and CMS integration.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
      date: "2023",
      tags: ["Next.js", "TypeScript", "Tailwind"],
      link: "#"
    },
    {
      title: "Brand Identity Design",
      category: "Branding",
      description: "Complete brand identity package including logo, colors, and brand guidelines.",
      image: "https://images.unsplash.com/photo-1634942537034-2531766767d1?w=600&h=400&fit=crop",
      date: "2023",
      tags: ["Illustrator", "Photoshop", "Figma"],
      link: "#"
    },
    {
      title: "Restaurant Management",
      category: "Web Development",
      description: "Complete restaurant management system with ordering, inventory, and analytics.",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop",
      date: "2023",
      tags: ["Vue.js", "Laravel", "MySQL"],
      link: "#"
    },
    {
      title: "Fitness Tracking App",
      category: "Mobile Apps",
      description: "Comprehensive fitness tracking app with workout plans and nutrition guidance.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
      date: "2022",
      tags: ["Flutter", "Dart", "API Integration"],
      link: "#"
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="font-poppins font-bold text-4xl md:text-5xl text-foreground mb-6">
              Our Projects
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Explore our portfolio of successful projects across various industries. 
              Each project showcases our commitment to quality and innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-background border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category, index) => (
              <Button
                key={index}
                variant={index === 0 ? "default" : "outline"}
                className="rounded-full"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-card rounded-2xl overflow-hidden shadow-card hover-lift border border-border group">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <Button
                    size="sm"
                    className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4 mr-1" />
                      {project.date}
                    </div>
                    <div className="text-sm text-primary font-medium">
                      {project.category}
                    </div>
                  </div>
                  
                  <h3 className="font-poppins font-bold text-xl text-card-foreground mb-3">
                    {project.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex items-center gap-2 mb-4">
                    <Tag className="w-4 h-4 text-muted-foreground" />
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="px-2 py-1 bg-muted rounded-md text-xs text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <Button variant="outline" className="w-full">
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-poppins font-bold text-3xl md:text-4xl text-foreground mb-6">
            Have a Project in Mind?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's bring your vision to life. Contact us to discuss your project requirements 
            and get a personalized quote.
          </p>
          <Button size="lg" className="gap-2">
            Start Your Project
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Projects;
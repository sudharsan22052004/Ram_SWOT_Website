import { ArrowRight, CheckCircle, Users, Trophy, Star, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-image.jpg";

const Index = () => {
  const services = [
    {
      title: "Web Development",
      description: "Modern, responsive websites built with cutting-edge technologies.",
      icon: "🌐",
    },
    {
      title: "Mobile Apps",
      description: "Native and cross-platform mobile applications for iOS and Android.",
      icon: "📱",
    },
    {
      title: "Digital Marketing",
      description: "Data-driven strategies to grow your online presence and reach.",
      icon: "📈",
    },
    {
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure and migration services.",
      icon: "☁️",
    },
  ];

  const stats = [
    { label: "Happy Clients", value: "500+", icon: Users },
    { label: "Projects Completed", value: "1200+", icon: Trophy },
    { label: "Awards Won", value: "25", icon: Star },
    { label: "Years Experience", value: "15+", icon: Clock },
  ];

  const featuredProjects = [
    {
      title: "E-Commerce Platform",
      description: "Modern online shopping experience with advanced features.",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop",
      category: "E-commerce",
    },
    {
      title: "Healthcare Mobile App",
      description: "Comprehensive health management for patients and providers.",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=300&fit=crop",
      category: "Mobile Apps",
    },
    {
      title: "Corporate Website",
      description: "Professional corporate presence with modern design.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
      category: "Web Development",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 bg-gradient-hero overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="font-poppins font-bold text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight">
                Professional Business Solutions for 
                <span className="text-primary"> Modern Enterprises</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                We help businesses thrive with innovative solutions, expert consultation, 
                and cutting-edge technology. Transform your ideas into reality with our proven expertise.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="gap-2 shadow-button">
                  Get Started Today
                  <ArrowRight className="w-5 h-5" />
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/about">Learn More About Us</Link>
                </Button>
              </div>
              
              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <stat.icon className="w-8 h-8 text-primary mx-auto mb-2" />
                    <div className="font-poppins font-bold text-2xl text-foreground">
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <img
                src={heroImage}
                alt="Professional business team"
                className="rounded-2xl shadow-elegant w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Snippet */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-poppins font-bold text-3xl md:text-4xl text-foreground mb-6">
                Why Choose BusinessPro?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                With over 15 years of experience, we've helped hundreds of businesses achieve 
                their goals through innovative solutions and exceptional service. Our team of 
                experts is dedicated to delivering results that matter.
              </p>
              
              <div className="space-y-4 mb-8">
                {[
                  "Proven track record with 500+ successful projects",
                  "Expert team with diverse technical expertise",
                  "Transparent process and regular communication",
                  "Post-launch support and maintenance",
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-secondary flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
              
              <Button variant="outline" asChild>
                <Link to="/about">Read Our Full Story</Link>
              </Button>
            </div>
            
            <div className="bg-gradient-primary rounded-2xl p-8 text-center text-primary-foreground">
              <h3 className="font-poppins font-bold text-2xl mb-4">15+ Years</h3>
              <p className="text-lg opacity-90 mb-6">
                of excellence in delivering professional business solutions across various industries.
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="font-bold text-lg">98%</div>
                  <div className="opacity-80">Client Satisfaction</div>
                </div>
                <div>
                  <div className="font-bold text-lg">24/7</div>
                  <div className="opacity-80">Support Available</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-poppins font-bold text-3xl md:text-4xl text-foreground mb-6">
              Our Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive solutions tailored to meet your business needs and drive growth.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-card rounded-2xl p-6 shadow-card hover-lift text-center border border-border">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="font-poppins font-semibold text-lg text-card-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {service.description}
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  Learn More
                </Button>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button size="lg" asChild>
              <Link to="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-poppins font-bold text-3xl md:text-4xl text-foreground mb-6">
              Featured Projects
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover some of our latest successful projects across different industries.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <div key={index} className="bg-card rounded-2xl overflow-hidden shadow-card hover-lift border border-border group">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-primary text-primary-foreground text-xs rounded-full">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-poppins font-semibold text-lg text-card-foreground mb-2">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button size="lg" asChild>
              <Link to="/projects">View All Projects</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Blog Preview Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-poppins font-bold text-3xl md:text-4xl text-foreground mb-6">
              Latest From Our Blog
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Stay updated with the latest insights, tutorials, and industry trends from our expert team.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "The Future of Web Development: Trends to Watch in 2024",
                excerpt: "Explore the latest trends shaping the future of web development, from AI integration to progressive web apps.",
                author: "John Smith",
                date: "Dec 15, 2024",
                readTime: "5 min read",
                image: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=250&fit=crop",
                category: "Technology"
              },
              {
                title: "Building Scalable Business Solutions: A Complete Guide", 
                excerpt: "Learn how to create business solutions that grow with your company, covering architecture and best practices.",
                author: "Sarah Johnson",
                date: "Dec 12, 2024", 
                readTime: "8 min read",
                image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop",
                category: "Business"
              },
              {
                title: "UI/UX Design Principles for Better User Engagement",
                excerpt: "Discover essential design principles that create meaningful user experiences and drive engagement.",
                author: "Emily Davis", 
                date: "Dec 10, 2024",
                readTime: "6 min read",
                image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400&h=250&fit=crop",
                category: "Design"
              }
            ].map((post, index) => (
              <article key={index} className="bg-card rounded-2xl overflow-hidden shadow-card hover-lift border border-border group">
                <div className="relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-primary text-primary-foreground text-xs rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 mb-3 text-xs text-muted-foreground">
                    <span>{post.author}</span>
                    <span>•</span>
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="font-poppins font-semibold text-lg text-card-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>
              </article>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button size="lg" asChild>
              <Link to="/blog">Read All Articles</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-poppins font-bold text-3xl md:text-4xl mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Let's discuss how we can help you achieve your business goals with our proven solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg" asChild>
              <Link to="/contact">Get Free Consultation</Link>
            </Button>
            <Button variant="outline" size="lg" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              Call +91 (555) 123-4567
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;

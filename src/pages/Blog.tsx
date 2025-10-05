import { useState } from "react";
import { Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import BlogCard from "@/components/BlogCard";

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const categories = ["All", "Technology", "Business", "Design", "Marketing", "Development"];

  const blogPosts = [
    {
      title: "The Future of Web Development: Trends to Watch in 2024",
      excerpt: "Explore the latest trends shaping the future of web development, from AI integration to progressive web apps and emerging frameworks.",
      author: "John Smith",
      date: "Dec 15, 2024",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=600&h=400&fit=crop",
      category: "Technology",
      slug: "future-web-development-2024"
    },
    {
      title: "Building Scalable Business Solutions: A Complete Guide",
      excerpt: "Learn how to create business solutions that grow with your company, covering architecture, technology choices, and best practices.",
      author: "Sarah Johnson",
      date: "Dec 12, 2024",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
      category: "Business",
      slug: "scalable-business-solutions"
    },
    {
      title: "UI/UX Design Principles for Better User Engagement",
      excerpt: "Discover essential design principles that create meaningful user experiences and drive engagement in modern digital products.",
      author: "Emily Davis",
      date: "Dec 10, 2024",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600&h=400&fit=crop",
      category: "Design",
      slug: "ux-design-principles"
    },
    {
      title: "Digital Marketing Strategies That Actually Work",
      excerpt: "Data-driven marketing strategies and tactics that deliver real results for businesses of all sizes in the digital age.",
      author: "Mike Chen",
      date: "Dec 8, 2024",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=600&h=400&fit=crop",
      category: "Marketing",
      slug: "digital-marketing-strategies"
    },
    {
      title: "Cloud Migration: Best Practices and Common Pitfalls",
      excerpt: "A comprehensive guide to successful cloud migration, including planning strategies and how to avoid common mistakes.",
      author: "Alex Rodriguez",
      date: "Dec 5, 2024",
      readTime: "9 min read",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop",
      category: "Technology",
      slug: "cloud-migration-guide"
    },
    {
      title: "Mobile App Development: Native vs Cross-Platform",
      excerpt: "Compare native and cross-platform development approaches to make the right choice for your mobile app project.",
      author: "Lisa Park",
      date: "Dec 3, 2024",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop",
      category: "Development",
      slug: "native-vs-cross-platform"
    },
    {
      title: "Cybersecurity Essentials for Modern Businesses",
      excerpt: "Essential cybersecurity practices every business should implement to protect against evolving digital threats.",
      author: "David Kim",
      date: "Nov 30, 2024",
      readTime: "10 min read",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=400&fit=crop",
      category: "Technology",
      slug: "cybersecurity-essentials"
    },
    {
      title: "E-commerce Trends Shaping Online Retail",
      excerpt: "Latest e-commerce trends and technologies that are transforming the online retail landscape and customer expectations.",
      author: "Rachel Green",
      date: "Nov 28, 2024",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
      category: "Business",
      slug: "ecommerce-trends-2024"
    },
    {
      title: "The Art of Brand Storytelling in Digital Age",
      excerpt: "How to craft compelling brand stories that resonate with your audience and build emotional connections in the digital world.",
      author: "Tom Wilson",
      date: "Nov 25, 2024",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&h=400&fit=crop",
      category: "Marketing",
      slug: "brand-storytelling-digital"
    }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="font-poppins font-bold text-4xl md:text-5xl text-foreground mb-6">
              Our Blog
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Insights, tutorials, and industry trends from our team of experts. 
              Stay updated with the latest in business and technology.
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-12 bg-background border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search Bar */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-smooth"
              />
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="rounded-full"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-6 text-sm text-muted-foreground">
            {filteredPosts.length === blogPosts.length ? (
              `Showing all ${blogPosts.length} articles`
            ) : (
              `Found ${filteredPosts.length} articles ${selectedCategory !== "All" ? `in ${selectedCategory}` : ""}`
            )}
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {filteredPosts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post, index) => (
                <BlogCard key={index} {...post} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Filter className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-poppins font-semibold text-xl text-foreground mb-2">
                No articles found
              </h3>
              <p className="text-muted-foreground">
                Try adjusting your search or filter criteria.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-card rounded-2xl p-8 md:p-12 text-center shadow-card">
            <h2 className="font-poppins font-bold text-3xl text-card-foreground mb-4">
              Stay Updated
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Subscribe to our newsletter for the latest insights, tutorials, and industry news 
              delivered directly to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-smooth"
              />
              <Button className="px-8">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
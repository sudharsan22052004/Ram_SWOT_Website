import { Calendar, Clock, User, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface BlogCardProps {
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  category: string;
  slug?: string;
}

const BlogCard: React.FC<BlogCardProps> = ({
  title,
  excerpt,
  author,
  date,
  readTime,
  image,
  category,
  slug = "#"
}) => {
  return (
    <article className="bg-card rounded-2xl overflow-hidden shadow-card hover-lift border border-border group">
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-primary text-primary-foreground text-xs rounded-full font-medium">
            {category}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        {/* Meta Information */}
        <div className="flex items-center gap-4 mb-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <User className="w-3 h-3" />
            <span>{author}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>{readTime}</span>
          </div>
        </div>
        
        {/* Title */}
        <h3 className="font-poppins font-bold text-xl text-card-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        
        {/* Excerpt */}
        <p className="text-muted-foreground mb-4 leading-relaxed line-clamp-3">
          {excerpt}
        </p>
        
        {/* Read More Button */}
        <Button variant="outline" className="w-full group/btn">
          Read More
          <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
        </Button>
      </div>
    </article>
  );
};

export default BlogCard;
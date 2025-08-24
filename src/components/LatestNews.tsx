import { Calendar, Clock, ArrowRight, TrendingUp, Shield, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const news = [
  {
    id: 1,
    title: "New Zero-Day Vulnerability Discovered in Enterprise Firewalls",
    excerpt: "Critical security flaw affects over 50,000 enterprise installations worldwide. Our researchers provide immediate mitigation strategies.",
    category: "Threat Intelligence",
    readTime: "8 min read",
    publishDate: "2024-01-20",
    trending: true,
    icon: Shield
  },
  {
    id: 2,
    title: "AI-Powered Ransomware: The Next Generation of Cyber Threats",
    excerpt: "Machine learning algorithms are being weaponized by cybercriminals. Exclusive analysis of emerging attack patterns.",
    category: "Research Analysis",
    readTime: "12 min read", 
    publishDate: "2024-01-18",
    trending: false,
    icon: Zap
  },
  {
    id: 3,
    title: "Quantum Computing's Impact on Current Encryption Standards",
    excerpt: "Interview with Dr. Sarah Chen on quantum-resistant cryptography and the future of data protection in the post-quantum era.",
    category: "Expert Interview",
    readTime: "15 min read",
    publishDate: "2024-01-15",
    trending: true,
    icon: TrendingUp
  },
  {
    id: 4,
    title: "Supply Chain Security: Lessons from Recent Breaches",
    excerpt: "Comprehensive analysis of supply chain vulnerabilities and best practices for securing vendor relationships.",
    category: "Industry Report",
    readTime: "10 min read",
    publishDate: "2024-01-12",
    trending: false,
    icon: Shield
  }
];

const LatestNews = () => {
  return (
    <section id="latest-intelligence" className="py-20 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Latest <span className="neon-text text-primary">Intelligence</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Stay ahead of emerging threats with our latest cybersecurity research, 
            expert analysis, and industry insights
          </p>
        </div>
        
        <div className="grid grid-cols-1 gap-6 mb-12 max-w-4xl mx-auto">
          {news.map((article, index) => {
            const IconComponent = article.icon;
            return (
              <article 
                key={article.id}
                className="cyber-card group cursor-pointer animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs text-primary uppercase tracking-wider font-medium bg-primary/10 px-2 py-1 rounded">
                        {article.category}
                      </span>
                      {article.trending && (
                        <span className="flex items-center gap-1 text-xs text-accent font-medium">
                          <TrendingUp className="w-3 h-3" />
                          Trending
                        </span>
                      )}
                    </div>
                    
                    <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    
                    <p className="text-muted-foreground mb-4 line-clamp-3">
                      {article.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(article.publishDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{article.readTime}</span>
                        </div>
                      </div>
                      
                      <ArrowRight className="w-5 h-5 text-primary group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        
        {/* View All CTA */}
        <div className="text-center">
          <Button variant="outline" size="lg" className="group" asChild>
            <a href="/archive">
              View All Publications
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default LatestNews;
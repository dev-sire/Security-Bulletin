import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Clock, TrendingUp, Shield, Bug, Zap, Database } from "lucide-react";

const LatestNews = () => {
  const news = [
    {
      id: 1,
      title: "Advanced Persistent Threat Analysis: Q4 2024 Report",
      excerpt: "Comprehensive analysis of sophisticated attack vectors targeting enterprise infrastructure with machine learning detection patterns.",
      category: "Threat Intelligence",
      readTime: "12 min read",
      publishDate: "2025-01-23",
      trending: true,
      icon: Shield,
    },
    {
      id: 2,
      title: "Zero-Day Vulnerability Research: Supply Chain Attacks",
      excerpt: "Deep dive into recently discovered supply chain vulnerabilities affecting Fortune 500 companies and mitigation strategies.",
      category: "Vulnerability Research",
      readTime: "18 min read",
      publishDate: "2025-01-21",
      trending: true,
      icon: Bug,
    },
    {
      id: 3,
      title: "Next-Gen Encryption Protocols: Post-Quantum Cryptography",
      excerpt: "Exploring quantum-resistant encryption algorithms and their implementation in modern cybersecurity frameworks.",
      category: "Cryptography",
      readTime: "15 min read",
      publishDate: "2025-01-19",
      trending: false,
      icon: Zap,
    },
    {
      id: 4,
      title: "AI-Powered Security Operations: Machine Learning in SOC",
      excerpt: "Revolutionary approaches to security operations using artificial intelligence and automated threat response systems.",
      category: "AI Security",
      readTime: "20 min read", 
      publishDate: "2025-01-17",
      trending: false,
      icon: Database,
    },
  ];

  return (
    <section id="research" className="py-20 bg-background relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 binary-pattern opacity-30"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-6">
            <div className="w-2 h-2 bg-electric-blue rounded-full animate-electric-pulse"></div>
            <span className="text-sm uppercase tracking-wider text-electric-blue font-mono">
              Latest Intelligence
            </span>
            <div className="w-8 h-px bg-gradient-to-r from-electric-blue to-transparent"></div>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-cyber-white mb-6">
            RECENT <span className="electric-title">PUBLICATIONS</span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-mono">
            Stay ahead of emerging threats with our cutting-edge research and expert analysis
          </p>
        </div>

        {/* Single Row Layout for Publications */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {news.map((article, index) => {
            const IconComponent = article.icon;
            return (
              <article 
                key={article.id} 
                className="cyber-card p-6 h-full flex flex-col group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-electric-blue/10 rounded-lg group-hover:bg-electric-blue/20 transition-colors">
                    <IconComponent className="w-6 h-6 text-electric-blue" />
                  </div>
                  {article.trending && (
                    <div className="flex items-center gap-1 text-xs text-electric-blue font-mono">
                      <TrendingUp className="w-3 h-3" />
                      <span>TRENDING</span>
                    </div>
                  )}
                </div>

                {/* Category */}
                <div className="text-xs text-electric-blue font-mono uppercase tracking-wider mb-3">
                  {article.category}
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-cyber-white mb-3 group-hover:text-electric-blue transition-colors leading-tight">
                  {article.title}
                </h3>

                {/* Excerpt */}
                <p className="text-sm text-muted-foreground mb-4 flex-1 line-clamp-3">
                  {article.excerpt}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between text-xs text-muted-foreground font-mono mt-auto pt-4 border-t border-border">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{new Date(article.publishDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{article.readTime}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link to="/archive">
            <Button 
              size="lg"
              className="group bg-transparent border-2 border-electric-blue text-electric-blue hover:bg-electric-blue hover:text-deep-black px-8 py-4 transition-all duration-300 hover:scale-105"
            >
              <Database className="mr-3 w-5 h-5" />
              View All Publications
              <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default LatestNews;
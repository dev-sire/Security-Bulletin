import { useState } from "react";
import { Calendar, Clock, Search, Filter, ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import CyberNavigation from "@/components/CyberNavigation";
import CyberFooter from "@/components/CyberFooter";

const publications = [
  {
    id: 1,
    title: "The Evolution of Ransomware: From Simple Encryption to AI-Powered Attacks",
    excerpt: "A comprehensive analysis of ransomware evolution over the past decade, including emerging AI-powered variants and defense strategies.",
    category: "Threat Analysis",
    publishDate: "2023-12-15",
    readTime: "18 min read",
    downloads: 2847,
    featured: true
  },
  {
    id: 2,
    title: "Zero Trust Architecture: Implementation Guide for Enterprise Networks",
    excerpt: "Complete guide to implementing zero trust security model in enterprise environments with practical case studies.",
    category: "Architecture Guide",
    publishDate: "2023-11-28",
    readTime: "22 min read",
    downloads: 1923,
    featured: false
  },
  {
    id: 3,
    title: "Cloud Security Misconfiguration: The Hidden Risk in Modern Infrastructure",
    excerpt: "Analysis of common cloud security misconfigurations and their impact on organizational security posture.",
    category: "Cloud Security",
    publishDate: "2023-11-10",
    readTime: "15 min read",
    downloads: 3156,
    featured: true
  },
  {
    id: 4,
    title: "Social Engineering 2.0: AI-Enhanced Phishing Campaigns",
    excerpt: "Investigation into how artificial intelligence is being used to create more convincing and targeted phishing attacks.",
    category: "Social Engineering",
    publishDate: "2023-10-22",
    readTime: "12 min read",
    downloads: 2341,
    featured: false
  },
  {
    id: 5,
    title: "Securing IoT Devices: Challenges and Solutions for Smart Cities",
    excerpt: "Comprehensive review of IoT security challenges in smart city implementations and recommended solutions.",
    category: "IoT Security",
    publishDate: "2023-10-08",
    readTime: "20 min read",
    downloads: 1876,
    featured: false
  },
  {
    id: 6,
    title: "Quantum Computing and Cryptography: Preparing for the Post-Quantum Era",
    excerpt: "Analysis of quantum computing's impact on current cryptographic standards and migration strategies.",
    category: "Cryptography",
    publishDate: "2023-09-25",
    readTime: "25 min read",
    downloads: 4123,
    featured: true
  }
];

const categories = ["All", "Threat Analysis", "Architecture Guide", "Cloud Security", "Social Engineering", "IoT Security", "Cryptography"];

const Archive = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("newest");

  const filteredPublications = publications
    .filter(pub => 
      (selectedCategory === "All" || pub.category === selectedCategory) &&
      (searchTerm === "" || pub.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
       pub.excerpt.toLowerCase().includes(searchTerm.toLowerCase()))
    )
    .sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime();
        case "oldest":
          return new Date(a.publishDate).getTime() - new Date(b.publishDate).getTime();
        case "popular":
          return b.downloads - a.downloads;
        default:
          return 0;
      }
    });

  return (
    <div className="min-h-screen bg-background">
      <CyberNavigation />
      
      {/* Header */}
      <section className="pt-24 pb-12 matrix-bg">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Publications <span className="neon-text text-primary">Archive</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore our comprehensive collection of cybersecurity research, analysis, 
              and industry insights from our expert team
            </p>
          </div>
          
          {/* Search and Filters */}
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-4 mb-8">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="Search publications..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 cyber-border"
                />
              </div>
              
              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 bg-card border border-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="popular">Most Downloaded</option>
              </select>
            </div>
            
            {/* Category Filters */}
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="text-xs p-2"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* Publications Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredPublications.map((publication, index) => (
              <article
                key={publication.id}
                className={`cyber-card p-6 group cursor-pointer animate-fade-in-up h-full flex flex-col justify-between ${
                  publication.featured ? "ring-2 ring-primary/20" : ""
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div>
                  {/* Header Row */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-primary uppercase tracking-wider font-medium bg-primary/10 px-2 py-1 rounded">
                        {publication.category}
                      </span>
                      {publication.featured && (
                        <span className="text-xs bg-accent/10 text-accent px-2 py-1 rounded font-medium">
                          Featured
                        </span>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>

                  {/* Title + Excerpt */}
                  <h2 className="text-lg md:text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {publication.title}
                  </h2>

                  <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                    {publication.excerpt}
                  </p>
                </div>

                {/* Footer Metadata */}
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(publication.publishDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{publication.readTime}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Download className="w-4 h-4" />
                      <span>{publication.downloads.toLocaleString()}</span>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-primary group-hover:translate-x-1 transition-transform" />
                </div>
              </article>
            ))}
          </div>
          
          {filteredPublications.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No publications found</h3>
              <p className="text-muted-foreground">Try adjusting your search terms or filters</p>
            </div>
          )}
          
          {/* Load More */}
          {filteredPublications.length > 0 && (
            <div className="text-center mt-12">
              <Button variant="outline" size="lg">
                Load More Publications
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          )}
        </div>
      </section>
      
      <CyberFooter />
    </div>
  );
};

export default Archive;
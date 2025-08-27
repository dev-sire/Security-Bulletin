import { User, Award, BookOpen, GitBranch, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";

const AuthorsShowcase = () => {
  const authors = [
    {
      name: "Dr. Sarah Chen",
      role: "Lead Security Researcher",
      specialization: "Advanced Persistent Threats",
      experience: "15+ years",
      publications: 47,
      image: "/api/placeholder/150/150"
    },
    {
      name: "Marcus Rodriguez",
      role: "Penetration Testing Expert", 
      specialization: "Web Application Security",
      experience: "12+ years",
      publications: 23,
      image: "/api/placeholder/150/150"
    },
    {
      name: "Dr. Aisha Patel",
      role: "Cryptography Specialist",
      specialization: "Quantum-Safe Cryptography",
      experience: "10+ years", 
      publications: 31,
      image: "/api/placeholder/150/150"
    },
    {
      name: "Jake Thompson",
      role: "Incident Response Lead",
      specialization: "Malware Analysis & Forensics",
      experience: "8+ years",
      publications: 19,
      image: "/api/placeholder/150/150"
    },
    {
      name: "Dr. Elena Volkov",
      role: "AI Security Researcher",
      specialization: "Machine Learning Security",
      experience: "9+ years",
      publications: 35,
      image: "/api/placeholder/150/150"
    },
    {
      name: "David Kim",
      role: "Cloud Security Architect",
      specialization: "Container & DevSecOps",
      experience: "11+ years",
      publications: 28,
      image: "/api/placeholder/150/150"
    }
  ];

  return (
    <section id="authors" className="py-20 bg-background relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 hero-bg opacity-50"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-6">
            <div className="w-2 h-2 bg-electric-blue rounded-full animate-electric-pulse"></div>
            <span className="text-sm uppercase tracking-wider text-electric-blue font-mono">
              Expert Contributors
            </span>
            <div className="w-8 h-px bg-gradient-to-r from-electric-blue to-transparent"></div>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-cyber-white mb-6">
            RESEARCH <span className="electric-title">TEAM</span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-mono">
            Meet our world-class team of cybersecurity researchers, analysts, and practitioners 
            who contribute to the CyberTrend Bulletin
          </p>
        </div>
        
        {/* Authors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {authors.map((author, index) => (
            <div 
              key={author.name}
              className="cyber-card p-6 group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-center">
                {/* Avatar */}
                <div className="relative w-20 h-20 mx-auto mb-4">
                  <div className="w-full h-full bg-gradient-to-br from-electric-blue/20 to-cyber-green/10 rounded-full flex items-center justify-center group-hover:from-electric-blue/30 group-hover:to-cyber-green/20 transition-all duration-300">
                    <User className="w-10 h-10 text-electric-blue group-hover:text-electric-blue-bright transition-colors" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-electric-blue rounded-full flex items-center justify-center">
                    <Award className="w-3 h-3 text-deep-black" />
                  </div>
                </div>
                
                {/* Author Info */}
                <h3 className="text-lg font-bold text-cyber-white mb-1 group-hover:text-electric-blue transition-colors">
                  {author.name}
                </h3>
                <p className="text-electric-blue font-semibold mb-2 font-mono text-sm">{author.role}</p>
                <p className="text-sm text-muted-foreground mb-4">{author.specialization}</p>
                
                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <BookOpen className="w-4 h-4 text-electric-blue" />
                      <span className="text-lg font-bold text-cyber-white">{author.publications}</span>
                    </div>
                    <span className="text-xs text-muted-foreground font-mono">PUBLICATIONS</span>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <GitBranch className="w-4 h-4 text-electric-blue" />
                      <span className="text-lg font-bold text-cyber-white">{author.experience}</span>
                    </div>
                    <span className="text-xs text-muted-foreground font-mono">EXPERIENCE</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Join Team CTA */}
        <div className="text-center cyber-card p-8 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <h3 className="text-2xl font-bold text-cyber-white mb-4">
            Join Our <span className="electric-title">Research Team</span>
          </h3>
          <p className="text-muted-foreground mb-6 font-mono max-w-2xl mx-auto">
            Are you a cybersecurity expert, researcher, or analyst? Contribute to advancing digital security 
            and share your expertise with our global community.
          </p>
          <Button 
            size="lg"
            className="group bg-transparent border-2 border-electric-blue text-electric-blue hover:bg-electric-blue hover:text-deep-black px-8 py-4 transition-all duration-300 hover:scale-105"
          >
            <UserPlus className="mr-3 w-5 h-5" />
            Apply Now
            <div className="ml-3 w-5 h-5 border border-electric-blue rounded-full group-hover:bg-deep-black transition-colors"></div>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default AuthorsShowcase;
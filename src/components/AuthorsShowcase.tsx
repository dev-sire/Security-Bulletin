import { User, Award, BookOpen, GitBranch } from "lucide-react";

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

const AuthorsShowcase = () => {
  return (
    <section className="py-20 matrix-bg">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Expert <span className="neon-text text-primary">Authors</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Meet our world-class team of cybersecurity researchers, analysts, and practitioners 
            who contribute to the CyberTrend Bulletin
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {authors.map((author, index) => (
            <div 
              key={author.name}
              className="cyber-card group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-center">
                {/* Avatar */}
                <div className="relative w-24 h-24 mx-auto mb-4">
                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center group-hover:from-primary/30 group-hover:to-accent/30 transition-all duration-300">
                    <User className="w-12 h-12 text-primary" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                    <Award className="w-3 h-3 text-primary-foreground" />
                  </div>
                </div>
                
                {/* Author Info */}
                <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                  {author.name}
                </h3>
                <p className="text-primary font-medium mb-2">{author.role}</p>
                <p className="text-sm text-muted-foreground mb-4">{author.specialization}</p>
                
                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <BookOpen className="w-4 h-4 text-primary" />
                      <span className="text-lg font-bold text-foreground">{author.publications}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">Publications</span>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <GitBranch className="w-4 h-4 text-primary" />
                      <span className="text-lg font-bold text-foreground">{author.experience}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">Experience</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Join Team CTA */}
        <div className="text-center mt-16">
          <div className="cyber-card inline-block">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5 text-primary" />
                <span className="font-semibold">Join Our Research Team</span>
              </div>
              <button className="text-primary hover:text-accent transition-colors font-medium">
                Apply Now →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AuthorsShowcase;
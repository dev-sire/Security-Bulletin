import { Shield, Mail, Twitter, Linkedin, Github } from "lucide-react";

const CyberFooter = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Shield className="w-8 h-8 text-primary" />
              <span className="text-xl font-bold">
                <span className="text-primary">Cyber</span>Trend
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Leading cybersecurity intelligence platform dedicated to 
              <span className="text-primary"> #savingdigitallives</span>
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/company/cybertrendbulletin/posts/?feedView=all" target="_blank" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          {/* Research */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Research</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Latest Publications</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Threat Intelligence</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Security Analysis</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Expert Interviews</a></li>
            </ul>
          </div>
          
          {/* Community */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Community</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Authors</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contributors</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Partners</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Join Us</a></li>
            </ul>
          </div>
          
          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Contact</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors flex items-center gap-2">
                <Mail className="w-4 h-4" />
                contact@cybertrendbulletin.com
              </a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Media Kit</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Partnership Inquiry</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">
            © 2025 CyberTrend Bulletin. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-muted-foreground mt-4 md:mt-0">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default CyberFooter;
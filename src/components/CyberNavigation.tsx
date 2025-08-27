import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Shield, Menu, X } from "lucide-react";

const CyberNavigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  

  const navItems = [
    { name: "Home", routePath: "/", hashId: "" },
    { name: "Research", routePath: "/", hashId: "research" },
    { name: "Partners", routePath: "/", hashId: "partners" },
    { name: "Archives", routePath: "/archive", hashId: "" },
    { name: "Authors", routePath: "/", hashId: "authors" },
  ];

  const handleNavClick = (item: typeof navItems[0]) => {
    setIsMenuOpen(false); // Close mobile menu

    let targetUrl = item.routePath;
    if (item.hashId) {
      targetUrl += `#${item.hashId}`;
    }
    navigate(targetUrl);
  };

  const isActive = (itemRoutePath: string, itemHashId: string) => {
    const pathMatches = location.pathname === itemRoutePath;
    const hashMatches = itemHashId === "" ? location.hash === "" : location.hash === `#${itemHashId}`;
    return pathMatches && hashMatches;
  };

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.substring(1);
      const element = document.getElementById(id);

      if (element) {
        const scrollTimeout = setTimeout(() => {
          const navbarHeight = 64;
          const elementPosition = element.getBoundingClientRect().top + window.scrollY;
          const offsetPosition = elementPosition - navbarHeight - 10;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }, 100);

        return () => clearTimeout(scrollTimeout); // Cleanup the timeout
      }
    } else if (location.pathname === "/" && location.hash === "") {
        // Optional: Ensure Home scrolls to top if no hash is present
        // This acts as a fallback or a specific "Home" scroll.
        // Be mindful if you have a separate ScrollToTop component also doing this.
        // window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location.pathname, location.hash]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-electric-blue/20">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <Shield className="w-8 h-8 text-electric-blue group-hover:text-electric-blue-bright transition-colors" />
              <div className="absolute inset-0 w-8 h-8 border border-electric-blue/30 rounded-sm animate-electric-pulse"></div>
            </div>
            <div className="hidden sm:block">
              <span className="text-xl font-bold text-cyber-white">CYBER</span>
              <span className="text-xl font-bold text-electric-blue">TREND</span>
            </div>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.routePath + (item.hashId ? `#${item.hashId}` : '')}
                className="text-muted-foreground hover:text-electric-blue transition-colors duration-300 font-mono text-sm uppercase tracking-wide relative group"
              >
                {item.name}
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-electric-blue group-hover:w-full transition-all duration-300"></div>
              </Link>
            ))}
          </div>
          
          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden text-electric-blue hover:text-electric-blue-bright"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>
        
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-electric-blue/20">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.routePath + (item.hashId ? `#${item.hashId}` : '')}
                  className="text-muted-foreground hover:text-electric-blue transition-colors duration-300 font-mono text-sm uppercase tracking-wide px-4 py-2"
                  onClick={(e) => { 
                    e.preventDefault();
                    handleNavClick(item);
                  }}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default CyberNavigation;
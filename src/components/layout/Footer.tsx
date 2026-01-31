import { Leaf, Heart } from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 font-bold text-xl text-primary mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Leaf className="w-5 h-5 text-primary-foreground" />
              </div>
              <span>EcoNeighbor</span>
            </Link>
            <p className="text-muted-foreground max-w-md">
              Empowering communities to live sustainably. Together, we can build
              greener neighborhoods and a healthier planet for future generations.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Explore</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/air-quality" className="text-muted-foreground hover:text-primary transition-colors">
                  Air Quality
                </Link>
              </li>
              <li>
                <Link to="/energy-water" className="text-muted-foreground hover:text-primary transition-colors">
                  Energy & Water
                </Link>
              </li>
              <li>
                <Link to="/waste" className="text-muted-foreground hover:text-primary transition-colors">
                  Waste Segregation
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Resources</h4>
            <ul className="space-y-2">
              <li>
                <a href="/resources/community-guidelines.html" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" title="Community Guidelines">
                  Community Guidelines
                </a>
              </li>
              <li>
                <a href="/resources/environment-tips.html" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" title="Environmental Tips">
                  Environmental Tips
                </a>
              </li>
              <li>
                <a href="/resources/get-involved.html" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" title="Get Involved">
                  Get Involved
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Contact Us</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/feedback" className="text-muted-foreground hover:text-primary transition-colors">
                  Send Feedback
                </Link>
              </li>
              <li>
                <a href="/resources/email-support-report-issue.html" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" title="Email Support">
                  Email Support
                </a>
              </li>
              <li>
                <a href="/resources/email-support-report-issue.html" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" title="Report Issue">
                  Report Issue
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} EcoNeighbor. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> for a sustainable future
          </p>
        </div>
      </div>
    </footer>
  );
}

import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const socialLinks = [
    { 
      icon: Github, 
      href: "https://github.com/Silpar55", 
      label: "GitHub" 
    },
    { 
      icon: Linkedin, 
      href: "https://www.linkedin.com/in/asilvaj/", 
      label: "LinkedIn" 
    },
    { 
      icon: Mail, 
      href: "mailto:asilva.tech@gmail.com", 
      label: "Email" 
    },
  ];

  return (
    <footer className="bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="font-bold text-xl text-blue-600">Alejandro Silva</h3>
            <p className="text-slate-600 max-w-sm">
              Full-Stack Developer & ML Engineer building scalable web applications 
              and exploring the intersection of web development and AI.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-slate-900">Quick Links</h4>
            <nav className="flex flex-col space-y-2">
              <a href="/" className="text-slate-600 hover:text-blue-600 transition-colors">
                Home
              </a>
              <a href="/about" className="text-slate-600 hover:text-blue-600 transition-colors">
                About
              </a>
              <a href="/projects" className="text-slate-600 hover:text-blue-600 transition-colors">
                Projects
              </a>
              <a href="/contact" className="text-slate-600 hover:text-blue-600 transition-colors">
                Contact
              </a>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-semibold text-slate-900">Connect</h4>
            <div className="flex space-x-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-600 hover:text-blue-600 transition-colors p-2 rounded-lg hover:bg-blue-50"
                  aria-label={link.label}
                >
                  <link.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
            <p className="text-sm text-slate-500">
              Available for freelance projects and collaborations
            </p>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-200 text-center">
          <p className="text-slate-500 text-sm">
            © {currentYear} Alejandro Silva. Built with React and passion for clean code.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
import React, { useState } from "react";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { 
  Mail, 
  MapPin, 
  Clock, 
  Github, 
  Linkedin, 
  Send, 
  CheckCircle,
  ExternalLink
} from "lucide-react";
import { useToast } from "../hooks/use-toast";
import { personalInfo } from "../data/mock";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Message sent!",
        description: "Thank you for your message. I'll get back to you soon.",
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  const contactMethods = [
    {
      icon: Mail,
      title: "Email",
      description: "Drop me a line anytime",
      value: "asilva.tech@gmail.com",
      href: "mailto:asilva.tech@gmail.com",
      color: "text-blue-600"
    },
    {
      icon: MapPin,
      title: "Location",
      description: "Based in",
      value: personalInfo.location,
      href: "#",
      color: "text-green-600"
    },
    {
      icon: Clock,
      title: "Response Time",
      description: "Usually within",
      value: "24 hours",
      href: "#",
      color: "text-purple-600"
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      name: "GitHub",
      href: personalInfo.github,
      description: "Check out my code"
    },
    {
      icon: Linkedin,
      name: "LinkedIn",
      href: personalInfo.linkedin,
      description: "Let's connect professionally"
    },
    {
      icon: Mail,
      name: "Email",
      href: "mailto:asilva.tech@gmail.com",
      description: "Send me a direct message"
    }
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Get In Touch</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Ready to work together? I'd love to hear about your project and discuss how I can help bring your ideas to life.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Send a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Name</Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="mt-1"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="mt-1"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                      id="subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="mt-1"
                      placeholder="Project inquiry, collaboration, etc."
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      className="mt-1 min-h-32"
                      placeholder="Tell me about your project, timeline, and how I can help..."
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full" 
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      "Sending..."
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Methods */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Contact Information</h2>
              <div className="space-y-4">
                {contactMethods.map((method, index) => (
                  <Card key={index} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-center">
                        <method.icon className={`h-6 w-6 ${method.color} mr-4`} />
                        <div>
                          <div className="font-semibold text-slate-900">{method.title}</div>
                          <div className="text-sm text-slate-600">{method.description}</div>
                          <div className="text-sm font-medium text-slate-900">{method.value}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">Connect With Me</h3>
              <div className="space-y-3">
                {socialLinks.map((social, index) => (
                  <Card key={index} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between group"
                      >
                        <div className="flex items-center">
                          <social.icon className="h-5 w-5 text-slate-600 mr-3" />
                          <div>
                            <div className="font-medium text-slate-900 group-hover:text-blue-600 transition-colors">
                              {social.name}
                            </div>
                            <div className="text-sm text-slate-600">{social.description}</div>
                          </div>
                        </div>
                        <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
                      </a>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Availability */}
            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <CheckCircle className="h-6 w-6 text-green-600 mr-3" />
                  <h3 className="text-lg font-semibold text-slate-900">Currently Available</h3>
                </div>
                <p className="text-slate-700 mb-4">
                  I'm actively looking for new freelance opportunities and interesting projects. 
                  Whether you need help with web development, machine learning, or cloud solutions, 
                  I'm here to help.
                </p>
                <div className="text-sm text-green-700 font-medium">
                  ✓ Available for immediate start<br />
                  ✓ Open to both short-term and long-term projects<br />
                  ✓ Flexible with time zones and communication
                </div>
              </CardContent>
            </Card>

            {/* Project Types */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">What I Can Help With</h3>
                <ul className="space-y-2 text-slate-700">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-blue-600 mr-2" />
                    Full-stack web application development
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-blue-600 mr-2" />
                    Machine learning and computer vision projects
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-blue-600 mr-2" />
                    Cloud deployment and architecture (AWS, Azure)
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-blue-600 mr-2" />
                    API development and integration
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-blue-600 mr-2" />
                    Technical consulting and code reviews
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <Card className="bg-blue-600 text-white">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">Ready to Start Your Project?</h3>
              <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
                Every great project starts with a conversation. Let's discuss your ideas, 
                challenges, and how we can work together to create something amazing.
              </p>
              <Button 
                variant="secondary" 
                size="lg" 
                asChild
              >
                <a href="mailto:asilva.tech@gmail.com">
                  <Mail className="mr-2 h-5 w-5" />
                  Start the Conversation
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Contact;
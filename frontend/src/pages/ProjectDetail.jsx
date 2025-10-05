import React from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { 
  ArrowLeft, 
  ExternalLink, 
  Github, 
  Calendar, 
  Users, 
  CheckCircle, 
  Target,
  TrendingUp,
  Play
} from "lucide-react";
import { projects } from "../data/mock";

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projects.find(p => p.id === id);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const VideoEmbed = ({ url, title }) => {
    // Extract YouTube video ID
    const getYouTubeId = (url) => {
      const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
      const match = url.match(regExp);
      return (match && match[2].length === 11) ? match[2] : null;
    };

    const videoId = getYouTubeId(url);
    
    if (!videoId) {
      return (
        <div className="bg-slate-100 rounded-lg p-8 text-center">
          <p className="text-slate-600">Unable to load video</p>
        </div>
      );
    }

    return (
      <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}`}
          title={title}
          className="w-full h-full"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  };

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation */}
        <div className="mb-8">
          <Button variant="ghost" asChild className="mb-6">
            <Link to="/projects">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Projects
            </Link>
          </Button>
        </div>

        {/* Project Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <h1 className="text-4xl font-bold text-slate-900">{project.title}</h1>
            <div className="flex gap-2">
              {project.featured && (
                <Badge className="bg-blue-600">Featured</Badge>
              )}
              {project.status === 'coming-soon' && (
                <Badge className="bg-orange-600">Coming Soon</Badge>
              )}
            </div>
          </div>
          
          <p className="text-xl text-blue-600 font-medium mb-4">{project.role}</p>
          <p className="text-lg text-slate-600 mb-8">{project.longDescription}</p>

          {/* Project Meta */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 text-blue-600 mr-3" />
                  <div>
                    <div className="text-sm font-medium text-slate-900">Timeline</div>
                    <div className="text-sm text-slate-600">{project.timeline}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center">
                  <Users className="h-5 w-5 text-blue-600 mr-3" />
                  <div>
                    <div className="text-sm font-medium text-slate-900">Team</div>
                    <div className="text-sm text-slate-600">{project.teamSize}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center">
                  <Target className="h-5 w-5 text-blue-600 mr-3" />
                  <div>
                    <div className="text-sm font-medium text-slate-900">Category</div>
                    <div className="text-sm text-slate-600">{project.category}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 mb-12">
            <Button asChild>
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" />
                Live Demo
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4" />
                View Code
              </a>
            </Button>
          </div>
        </div>

        {/* Demo Videos for Autonomous Car */}
        {project.id === 'autonomous-car' && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Project Demonstrations</h2>
            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-4">First Map Navigation</h3>
                <VideoEmbed 
                  url="https://www.youtube.com/watch?v=72kGig6Tx5U" 
                  title="Autonomous Car - First Map"
                />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Second Map Navigation</h3>
                <VideoEmbed 
                  url="https://www.youtube.com/watch?v=GVDVLXQCeTQ" 
                  title="Autonomous Car - Second Map"
                />
              </div>
            </div>
          </div>
        )}

        {/* Project Image for other projects */}
        {project.id !== 'autonomous-car' && (
          <div className="mb-12">
            <img
              src={project.image}
              alt={project.title}
              className="w-full rounded-lg shadow-lg"
            />
          </div>
        )}

        {/* Technologies */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Technologies Used</h2>
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-wrap gap-3">
                {project.technologies.map((tech) => (
                  <Badge key={tech} variant="secondary" className="text-sm px-3 py-1">
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Key Features */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Key Features</h2>
          <Card>
            <CardContent className="p-6">
              <ul className="space-y-3">
                {project.keyFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Challenges */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Challenges & Solutions</h2>
          <Card>
            <CardContent className="p-6">
              <ul className="space-y-4">
                {project.challenges.map((challenge, index) => (
                  <li key={index} className="flex items-start">
                    <Target className="h-5 w-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700">{challenge}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Results */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Results & Impact</h2>
          <Card>
            <CardContent className="p-6">
              <ul className="space-y-3">
                {project.results.map((result, index) => (
                  <li key={index} className="flex items-start">
                    <TrendingUp className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700">{result}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Next Steps */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">What I Learned</h2>
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-6">
              <p className="text-slate-700 leading-relaxed">
                This project taught me valuable lessons about {project.category.toLowerCase()} development, 
                particularly in handling complex technical challenges and implementing scalable solutions. 
                The experience of working with {project.technologies.slice(0, 3).join(', ')} deepened my 
                understanding of modern development practices and reinforced the importance of clean, 
                maintainable code architecture.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Navigation to other projects */}
        <div className="border-t border-slate-200 pt-12">
          <div className="flex justify-between items-center">
            <Button variant="outline" asChild>
              <Link to="/projects">
                <ArrowLeft className="mr-2 h-4 w-4" />
                All Projects
              </Link>
            </Button>
            <Button asChild>
              <Link to="/contact">
                Work Together
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
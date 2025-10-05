import React from "react";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Download, MapPin, Calendar, Award } from "lucide-react";
import { personalInfo, experience, skills } from "../data/mock";

const About = () => {
  const allSkills = [
    ...skills.frontend,
    ...skills.backend,
    ...skills.database,
    ...skills.cloud,
    ...skills.ml,
    ...skills.tools
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="relative inline-block mb-6">
            <img
              src={personalInfo.photo}
              alt={personalInfo.name}
              className="w-32 h-32 rounded-full object-cover shadow-xl mx-auto"
            />
          </div>
          <h1 className="text-4xl font-bold text-slate-900 mb-4">{personalInfo.name}</h1>
          <p className="text-xl text-slate-600 mb-6">{personalInfo.title}</p>
          <div className="flex items-center justify-center space-x-4 text-slate-500 mb-8">
            <div className="flex items-center">
              <MapPin className="h-4 w-4 mr-1" />
              <span className="text-sm">{personalInfo.location}</span>
            </div>
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-1" />
              <span className="text-sm">Available for freelance</span>
            </div>
          </div>
          <Button asChild>
            <a href="/resume.pdf" download>
              <Download className="mr-2 h-4 w-4" />
              Download Resume
            </a>
          </Button>
        </div>

        {/* Bio Section */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">About Me</h2>
          <Card>
            <CardContent className="p-6">
              <p className="text-slate-700 leading-relaxed text-lg">
                {personalInfo.bio}
              </p>
              <div className="mt-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-600">
                <p className="text-slate-700">
                  <strong>What drives me:</strong> I'm passionate about the intersection of web development 
                  and artificial intelligence. I believe in writing clean, maintainable code and staying 
                  current with the latest technologies. When I'm not coding, you'll find me reading about 
                  the latest AI developments or experimenting with new frameworks.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Experience Section */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Experience & Education</h2>
          <div className="space-y-6">
            {experience.map((exp, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">{exp.title}</h3>
                      <p className="text-blue-600 font-medium">{exp.company}</p>
                    </div>
                    <Badge variant="outline">{exp.period}</Badge>
                  </div>
                  <p className="text-slate-600">{exp.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Skills Section */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Technical Skills</h2>
          <Card>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">Frontend Development</h3>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {skills.frontend.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>

                  <h3 className="text-lg font-semibold text-slate-900 mb-4">Backend Development</h3>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {skills.backend.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>

                  <h3 className="text-lg font-semibold text-slate-900 mb-4">Databases</h3>
                  <div className="flex flex-wrap gap-2">
                    {skills.database.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">Cloud & DevOps</h3>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {skills.cloud.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>

                  <h3 className="text-lg font-semibold text-slate-900 mb-4">Machine Learning</h3>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {skills.ml.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>

                  <h3 className="text-lg font-semibold text-slate-900 mb-4">Tools & Others</h3>
                  <div className="flex flex-wrap gap-2">
                    {skills.tools.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Certifications */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Certifications & Learning</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Award className="h-6 w-6 text-orange-500 mr-3" />
                  <h3 className="text-lg font-semibold text-slate-900">AWS Lab Learner</h3>
                </div>
                <p className="text-slate-600 mb-4">
                  Comprehensive hands-on experience with AWS services including EC2, Lambda, S3, 
                  DynamoDB, and cloud architecture patterns.
                </p>
                <Badge variant="outline" className="text-orange-600 border-orange-200">
                  Amazon Web Services
                </Badge>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Award className="h-6 w-6 text-blue-500 mr-3" />
                  <h3 className="text-lg font-semibold text-slate-900">Azure Development</h3>
                </div>
                <p className="text-slate-600 mb-4">
                  Practical experience deploying applications and managing cloud resources on 
                  Microsoft Azure platform.
                </p>
                <Badge variant="outline" className="text-blue-600 border-blue-200">
                  Microsoft Azure
                </Badge>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow md:col-span-2">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Award className="h-6 w-6 text-green-500 mr-3" />
                  <h3 className="text-lg font-semibold text-slate-900">Machine Learning from Zero to Hero</h3>
                </div>
                <p className="text-slate-600 mb-4">
                  Self-directed learning covering neural networks, computer vision, and deep learning 
                  fundamentals. Implemented projects from scratch to understand core ML concepts.
                </p>
                <Badge variant="outline" className="text-green-600 border-green-200">
                  Self-Directed Learning
                </Badge>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Fun Facts */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Fun Facts</h2>
          <Card>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-blue-600 mb-2">Daily</div>
                  <div className="text-slate-600">AI & Web Dev News Reader</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-600 mb-2">15+</div>
                  <div className="text-slate-600">Projects Completed</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-600 mb-2">3+</div>
                  <div className="text-slate-600">Years of Learning</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default About;
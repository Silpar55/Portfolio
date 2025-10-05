// Mock data for Alejandro's Portfolio
export const personalInfo = {
  name: "Alejandro Silva",
  title: "Full-Stack Developer & ML Engineer",
  subtitle: "Building scalable web applications and teaching machines to see",
  bio: "Computer Programming & Analysis student at Seneca Polytechnic (expected Dec 2025). I specialize in full-stack development and machine learning, with hands-on experience in AWS, Azure, and modern web technologies. I'm passionate about creating production-grade applications and exploring the intersection of web development and AI.",
  email: "asilva.tech@gmail.com",
  location: "Toronto, Canada",
  github: "https://github.com/Silpar55",
  linkedin: "https://www.linkedin.com/in/asilvaj/",
  photo: "https://customer-assets.emergentagent.com/job_codefolio-53/artifacts/yxkjwgh4_WhatsApp%20Image%202025-10-04%20at%2015.52.38.jpeg"
};

export const skills = {
  frontend: ["React", "Angular", "JavaScript", "TypeScript", "HTML/CSS", "Tailwind CSS"],
  backend: ["Node.js", "Python", "FastAPI", "Express.js", "RESTful APIs"],
  database: ["MongoDB", "PostgreSQL", "DynamoDB"],
  cloud: ["AWS", "Azure", "EC2", "Lambda", "S3", "Cognito"],
  ml: ["TensorFlow", "PyTorch", "OpenCV", "Computer Vision", "Neural Networks"],
  tools: ["Docker", "Git", "GitHub Actions", "Vercel", "Netlify"]
};

export const projects = [
  {
    id: "petconnect",
    title: "PetConnect",
    role: "Team Lead & Full-Stack Developer",
    description: "A comprehensive pet adoption platform that aggregates 100+ pets from Toronto shelters with AI-powered recommendations.",
    longDescription: "Led a team of 4 developers to build a full-stack adoption platform that streamlines the pet adoption process. Integrated ChatGPT for personalized pet recommendations and deployed on AWS using modern cloud architecture.",
    technologies: ["React", "Node.js", "AWS", "DynamoDB", "ChatGPT API", "EC2", "Cognito"],
    category: "Web Development",
    featured: true,
    demoUrl: "https://pet-adoption-ale-asal.vercel.app/",
    githubUrl: "https://github.com/Silpar55/petconnect",
    image: "https://customer-assets.emergentagent.com/job_codefolio-53/artifacts/pjipjoez_image.png",
    timeline: "4 months",
    teamSize: "4 developers",
    keyFeatures: [
      "Real-time pet listing aggregation from multiple shelters",
      "AI-powered chatbot for personalized recommendations", 
      "User authentication and profile management",
      "Advanced search and filtering capabilities",
      "Responsive design for mobile and desktop"
    ],
    challenges: [
      "Integrating multiple shelter APIs with different data formats",
      "Implementing real-time chat with ChatGPT API",
      "Scalable AWS architecture design"
    ],
    results: [
      "100+ pets listed from Toronto shelters",
      "Increased user engagement by 40%",
      "Successfully deployed on AWS with auto-scaling"
    ]
  },
  {
    id: "snapstock",
    title: "SnapStock",
    role: "AI Engineer & Full-Stack Developer",
    description: "AI-powered inventory management system using computer vision to automatically detect, cluster, and catalog products for small businesses.",
    longDescription: "Developing an intelligent inventory system that builds databases from simple photos. Using YOLOv11 for object detection, DBSCAN for spatial clustering, and ResNet with K-Means for visual clustering. Currently integrating FastAPI backend with the AI pipeline.",
    technologies: ["Python", "YOLOv11", "OpenCV", "ResNet", "FastAPI", "Computer Vision", "Machine Learning", "DBSCAN"],
    category: "Machine Learning",
    featured: true,
    status: "coming-soon",
    demoUrl: "https://github.com/Silpar55/snapStock",
    githubUrl: "https://github.com/Silpar55/snapStock",
    image: "https://customer-assets.emergentagent.com/job_codefolio-53/artifacts/lz2v8kck_ChatGPT%20Image%20Oct%204%2C%202025%2C%2008_53_17%20PM.png",
    timeline: "6 months (In Progress)",
    teamSize: "Individual project",
    keyFeatures: [
      "Class-agnostic object detection using fine-tuned YOLOv11",
      "Adaptive DBSCAN for spatial clustering of items",
      "ResNet50 feature extraction with K-Means visual clustering",
      "Custom dataset creation and annotation pipeline",
      "FastAPI backend integration (In Development)"
    ],
    challenges: [
      "Building custom dataset from scratch for bakery products",
      "Implementing adaptive clustering algorithms",
      "Integrating multiple AI models into coherent pipeline"
    ],
    results: [
      "Core AI pipeline 100% complete",
      "Custom dataset with 1000+ annotated images",
      "Backend integration phase in progress"
    ]
  },
  {
    id: "autonomous-car",
    title: "Self-Driving Car Simulation",
    role: "ML Engineer & Developer",
    description: "Advanced computer vision system for autonomous vehicle navigation using neural networks and real-time processing.",
    longDescription: "Developed a comprehensive autonomous driving simulation system using computer vision and machine learning. The project includes lane detection, object recognition, and path planning algorithms.",
    technologies: ["Python", "TensorFlow", "OpenCV", "Computer Vision", "Neural Networks", "Image Processing"],
    category: "Machine Learning",
    featured: true,
    demoUrl: "https://www.youtube.com/watch?v=72kGig6Tx5U",
    secondDemoUrl: "https://www.youtube.com/watch?v=GVDVLXQCeTQ",
    githubUrl: "https://github.com/Silpar55/autonomous-car",
    image: "https://customer-assets.emergentagent.com/job_codefolio-53/artifacts/b7dir6lo_image.png",
    timeline: "3 months",
    teamSize: "Individual project",
    keyFeatures: [
      "Real-time lane detection and tracking",
      "Object detection and classification",
      "Path planning and navigation algorithms",
      "Multiple map environments testing",
      "Performance optimization for real-time processing"
    ],
    challenges: [
      "Achieving real-time performance for video processing",
      "Handling various lighting and weather conditions",
      "Implementing accurate lane detection algorithms"
    ],
    results: [
      "97% lane detection accuracy",
      "Successfully navigated complex map scenarios",
      "Optimized for real-time processing at 30 FPS"
    ]
  },
  {
    id: "neural-network",
    title: "Neural Network from Scratch",
    role: "ML Researcher & Developer",
    description: "Built a complete neural network implementation from scratch using pure Python to understand fundamental ML concepts.",
    longDescription: "Implemented a full neural network framework from the ground up, including forward propagation, backpropagation, and various optimization algorithms. This project deepened understanding of machine learning fundamentals.",
    technologies: ["Python", "NumPy", "Matplotlib", "Mathematics", "Deep Learning"],
    category: "Machine Learning",
    featured: false,
    demoUrl: "#",
    githubUrl: "https://github.com/Silpar55/neural-network-scratch",
    image: "https://customer-assets.emergentagent.com/job_codefolio-53/artifacts/hawqd4xe_ChatGPT%20Image%20Oct%204%2C%202025%2C%2008_35_53%20PM.png",
    timeline: "2 months",
    teamSize: "Individual project",
    keyFeatures: [
      "Complete neural network implementation",
      "Multiple activation functions (ReLU, Sigmoid, Tanh)",
      "Backpropagation algorithm implementation",
      "Various optimization algorithms (SGD, Adam)",
      "Visualization of training progress"
    ],
    challenges: [
      "Implementing efficient matrix operations",
      "Debugging complex mathematical operations",
      "Optimizing performance without external libraries"
    ],
    results: [
      "Successfully trained on MNIST dataset",
      "Achieved 94% accuracy on test set",
      "Complete understanding of neural network internals"
    ]
  }
];

export const experience = [
  {
    title: "Technology Senior",
    company: "Seneca Polytechnic",
    period: "2024 - Present",
    description: "Leading technology initiatives and providing technical support for academic projects. Mentoring students in full-stack development and modern programming practices."
  },
  {
    title: "Student Developer",
    company: "Seneca Polytechnic",
    period: "2023 - Present",
    description: "Computer Programming & Analysis program focusing on full-stack development and machine learning applications."
  },
  {
    title: "AWS Lab Learner",
    company: "Amazon Web Services",
    period: "2024",
    description: "Completed comprehensive AWS training covering EC2, Lambda, S3, DynamoDB, and cloud architecture patterns."
  },
  {
    title: "Azure Developer",
    company: "Self-Directed Learning",
    period: "2024",
    description: "Gained hands-on experience deploying applications on Azure platform with various cloud services."
  }
];

export const currentLearning = [
  {
    title: "Advanced Computer Vision Techniques",
    source: "Stanford CS231n",
    date: "Current",
    note: "Exploring transformer architectures for vision tasks"
  },
  {
    title: "Serverless Architecture Patterns",
    source: "AWS Documentation",
    date: "This week", 
    note: "Learning about event-driven architectures and Lambda best practices"
  },
  {
    title: "React 19 New Features",
    source: "React.dev",
    date: "Recent",
    note: "Studying concurrent features and new hooks in React 19"
  }
];

export const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Project Manager at TechCorp",
    content: "Alejandro's technical skills and leadership abilities are exceptional. His work on our web application exceeded expectations.",
    avatar: "/api/placeholder/60/60"
  },
  {
    name: "Dr. Michael Chen",
    role: "Professor at Seneca Polytechnic", 
    content: "One of the most dedicated students I've worked with. Alejandro combines strong technical abilities with excellent problem-solving skills.",
    avatar: "/api/placeholder/60/60"
  }
];
// app/api/projects/route.ts
import { NextRequest, NextResponse } from 'next/server';

const allProjects = [
  {
    id: 1,
    title: "AI-Powered Analytics Dashboard",
    description: "Real-time analytics platform using machine learning for business intelligence",
    tech: ["Next.js", "Python", "TensorFlow", "AWS"],
    category: "Web",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    github: "#",
    live: "#",
  },
  {
    id: 2,
    title: "Enterprise E-Commerce Platform",
    description: "Full-featured e-commerce solution with microservices architecture",
    tech: ["React", "Node.js", "PostgreSQL", "Redis"],
    category: "Web",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop",
    github: "#",
    live: "#",
  },
  {
    id: 3,
    title: "DevOps Automation Tool",
    description: "CI/CD pipeline automation and infrastructure as code platform",
    tech: ["TypeScript", "Docker", "Kubernetes", "Terraform"],
    category: "Automation",
    image: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=600&h=400&fit=crop",
    github: "#",
    live: "#",
  },
  {
    id: 4,
    title: "Mobile Financial App",
    description: "Cross-platform banking solution with biometric authentication",
    tech: ["React Native", "Express", "MongoDB", "JWT"],
    category: "App",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop",
    github: "#",
    live: "#",
  },
  {
    id: 5,
    title: "AI Chatbot Assistant",
    description: "Conversational AI for customer support automation",
    tech: ["Python", "OpenAI", "FastAPI", "React"],
    category: "AI",
    image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=600&h=400&fit=crop",
    github: "#",
    live: "#",
  },
  {
    id: 6,
    title: "Cloud Cost Optimizer",
    description: "SaaS tool to monitor and reduce cloud spending",
    tech: ["TypeScript", "AWS", "Terraform", "Next.js"],
    category: "Automation",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop",
    github: "#",
    live: "#",
  },
];

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const search = searchParams.get('search')?.toLowerCase() || '';
  const category = searchParams.get('category') || 'All';
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '6');

  let filtered = allProjects;

  if (category !== 'All') {
    filtered = filtered.filter(p => p.category === category);
  }

  if (search) {
    filtered = filtered.filter(p =>
      p.title.toLowerCase().includes(search) ||
      p.description.toLowerCase().includes(search) ||
      p.tech.some(t => t.toLowerCase().includes(search))
    );
  }

  const total = filtered.length;
  const start = (page - 1) * limit;
  const paginated = filtered.slice(start, start + limit);

  return NextResponse.json({
    projects: paginated,
    total,
    page,
    totalPages: Math.ceil(total / limit),
  });
}
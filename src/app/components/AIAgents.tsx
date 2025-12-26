import { Users, Code, Megaphone, Headphones, User } from "lucide-react";

const agents = [
  {
    icon: Users,
    title: "Team Leader",
    description: "Coordinate and manage your team effectively with AI-powered leadership assistance.",
  },
  {
    icon: Code,
    title: "Developer",
    description: "Build and ship faster with intelligent code suggestions and development support.",
  },
  {
    icon: Megaphone,
    title: "Marketing",
    description: "Grow your audience with data-driven marketing strategies and content creation.",
  },
  {
    icon: Headphones,
    title: "Support",
    description: "Provide exceptional customer service with AI-powered support automation.",
  },
  {
    icon: User,
    title: "Customer",
    description: "Understand and engage your customers better with intelligent insights.",
  },
];

export function AIAgents() {
  return (
    <section className="container mx-auto px-6 py-16">
      {/* Section Title */}
      <div className="mb-12 text-center">
        <h2 className="mb-2">Our AI Agents</h2>
        <p className="text-gray-600">
          Powerful AI assistants to help you build and grow your startup
        </p>
      </div>

      {/* Agents Grid */}
      <div className="mx-auto max-w-5xl">
        {/* First Row - 3 Columns */}
        <div className="mb-8 grid gap-8 md:grid-cols-3">
          {agents.slice(0, 3).map((agent, index) => (
            <div key={index} className="text-center">
              <div className="mb-4 flex justify-center">
                <agent.icon className="h-12 w-12 text-gray-700" strokeWidth={1.5} />
              </div>
              <h3 className="mb-2">{agent.title}</h3>
              <p className="text-gray-600">{agent.description}</p>
            </div>
          ))}
        </div>

        {/* Second Row - 2 Columns */}
        <div className="grid gap-8 md:grid-cols-2">
          {agents.slice(3).map((agent, index) => (
            <div key={index} className="text-center">
              <div className="mb-4 flex justify-center">
                <agent.icon className="h-12 w-12 text-gray-700" strokeWidth={1.5} />
              </div>
              <h3 className="mb-2">{agent.title}</h3>
              <p className="text-gray-600">{agent.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

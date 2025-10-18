import ProjectCard from "../../components/ProjectCard";

export default function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      description: "A personal portfolio built with Next.js and Tailwind CSS.",
      image: "/project1.jfif",
    },
    {
      title: "Data Dashboard",
      description: "An interactive analytics dashboard using React and Chart.js.",
      image: "/project2.jfif",
    },
    {
      title: "API Integration App",
      description: "A REST API-based application showcasing external data fetching.",
      image: "/project3.jfif",
    },
  ];

  return (
    <section className="py-10">
      <h2 className="text-3xl font-semibold text-blue-600 mb-6 text-center">My Projects</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            description={project.description}
            image={project.image}
          />
        ))}
      </div>
    </section>
  );
}

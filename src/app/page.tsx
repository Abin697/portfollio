import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Server,
  Database,
  Gamepad2,
  Box,
  Brush,
  GitMerge,
  Figma,
  TerminalSquare,
  Github,
  Linkedin,
  Twitter,
  Mail,
  Briefcase,
  Users,
  Trophy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ContactForm } from "@/components/contact-form";

const Header = () => {
  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#experience", label: "Experience" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="#home" className="font-headline text-xl font-bold">
          Abin A S
        </Link>
        <nav className="hidden space-x-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground/70 transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        {/* A mobile menu trigger could be added here for smaller screens */}
      </div>
    </header>
  );
};

const HeroSection = () => (
  <section id="home" className="container mx-auto flex max-w-7xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6 lg:px-8 sm:py-32">
    <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
      Abin A S
    </h1>
    <p className="mt-4 max-w-[700px] font-headline text-lg text-foreground/80 md:text-xl">
      Creative Developer & Electronics Enthusiast
    </p>
    <p className="mt-4 max-w-[700px] text-foreground/70">
      This is Abin A S, currently a B.Tech student in Electronics and Communication, passionate about building beautiful and functional applications for the web and beyond.
    </p>
    <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
      <Link href="#projects">
        View My Work <ArrowRight className="ml-2 h-5 w-5" />
      </Link>
    </Button>
  </section>
);

const AboutSection = () => (
  <section id="about" className="w-full bg-secondary py-16 md:py-24">
    <div className="container mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:px-8 md:grid-cols-2">
      <div className="flex justify-center">
        <Image
          src="https://placehold.co/300x300.png"
          alt="Abin A S Profile Picture"
          width={300}
          height={300}
          className="rounded-full object-cover shadow-lg"
          data-ai-hint="profile picture"
        />
      </div>
      <div className="space-y-4">
        <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">About Me</h2>
        <p className="text-foreground/80">
          I am a passionate and driven undergraduate student with a strong foundation in electronics and an ever-growing love for software development. I thrive on challenges and am constantly exploring new technologies to create innovative solutions.
        </p>
        <p className="text-foreground/80">
          My journey is about bridging the gap between hardware and software, creating seamless user experiences. Outside of academics, I enjoy game development, contributing to open-source projects, and exploring new ideas. My goal is to leverage my skills to build products that are not only powerful but also delightful to use.
        </p>
      </div>
    </div>
  </section>
);

const skillsData = {
  "Web Development": [
    { name: "React & Next.js", icon: <Code2 className="h-6 w-6" /> },
    { name: "Node.js & Express", icon: <Server className="h-6 w-6" /> },
    { name: "SQL & NoSQL DBs", icon: <Database className="h-6 w-6" /> },
  ],
  "Game Development": [
    { name: "Unity & C#", icon: <Gamepad2 className="h-6 w-6" /> },
    { name: "3D Modeling", icon: <Box className="h-6 w-6" /> },
    { name: "Shader Programming", icon: <Brush className="h-6 w-6" /> },
  ],
  "Tools & Platforms": [
    { name: "Git & GitHub", icon: <GitMerge className="h-6 w-6" /> },
    { name: "Figma", icon: <Figma className="h-6 w-6" /> },
    { name: "Vercel & Firebase", icon: <TerminalSquare className="h-6 w-6" /> },
  ],
};

const SkillsSection = () => (
  <section id="skills" className="w-full py-16 md:py-24">
    <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">My Skillset</h2>
        <p className="mx-auto mt-4 max-w-[600px] text-foreground/70">A glimpse into the technologies I work with.</p>
      </div>
      <div className="grid gap-8 md:grid-cols-3">
        {Object.entries(skillsData).map(([category, skills]) => (
          <Card key={category} className="flex flex-col p-2">
            <CardHeader>
              <CardTitle className="font-headline">{category}</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 space-y-4">
              {skills.map((skill) => (
                <div key={skill.name} className="flex items-center gap-4 rounded-md p-2 transition-all duration-300 hover:bg-secondary hover:scale-105">
                  <div className="text-primary">{skill.icon}</div>
                  <span className="font-medium">{skill.name}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

const projectsData = [
  {
    title: "Portfolio Website",
    description: "My personal portfolio to showcase my skills and projects. Built with Next.js and Tailwind CSS.",
    image: "https://placehold.co/600x400.png",
    tags: ["Next.js", "React", "Tailwind CSS"],
    live: "#",
    github: "#",
    aiHint: "website design",
  },
  {
    title: "E-commerce Platform",
    description: "A full-stack e-commerce site with user authentication, product catalog, and a checkout system.",
    image: "https://placehold.co/600x400.png",
    tags: ["React", "Node.js", "MongoDB"],
    live: "#",
    github: "#",
    aiHint: "online store",
  },
  {
    title: "Indie Game Project",
    description: "A 2D platformer game developed in Unity, featuring custom physics and artwork.",
    image: "https://placehold.co/600x400.png",
    tags: ["Unity", "C#", "GameDev"],
    live: "#",
    github: "#",
    aiHint: "gaming setup",
  },
  {
    title: "IoT Weather Station",
    description: "A hardware project using Raspberry Pi to collect and display real-time weather data on a web dashboard.",
    image: "https://placehold.co/600x400.png",
    tags: ["IoT", "Raspberry Pi", "Python"],
    live: "#",
    github: "#",
    aiHint: "circuit board",
  },
  {
    title: "Task Management App",
    description: "A responsive web app for managing daily tasks, featuring drag-and-drop functionality.",
    image: "https://placehold.co/600x400.png",
    tags: ["Vue.js", "Firebase"],
    live: "#",
    github: "#",
    aiHint: "mobile app",
  },
  {
    title: "AI Chatbot",
    description: "A chatbot built with Python and NLTK to handle customer support queries.",
    image: "https://placehold.co/600x400.png",
    tags: ["AI", "Python", "NLTK"],
    live: "#",
    github: "#",
    aiHint: "technology abstract",
  },
];

const ProjectsSection = () => (
  <section id="projects" className="w-full bg-secondary py-16 md:py-24">
    <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">Featured Projects</h2>
        <p className="mx-auto mt-4 max-w-[600px] text-foreground/70">Here are some of the projects I'm proud of.</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projectsData.map((project) => (
          <Card key={project.title} className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            <CardHeader>
              <Image
                src={project.image}
                alt={project.title}
                width={600}
                height={400}
                className="w-full object-cover"
                data-ai-hint={project.aiHint}
              />
            </CardHeader>
            <CardContent className="flex-1 p-6">
              <CardTitle className="font-headline mb-2">{project.title}</CardTitle>
              <CardDescription>{project.description}</CardDescription>
            </CardContent>
            <CardFooter className="flex flex-col items-start gap-4 p-6 pt-0">
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">{tag}</Badge>
                ))}
              </div>
              <div className="flex w-full space-x-4">
                <Button asChild variant="outline" className="w-full">
                  <Link href={project.github}>GitHub</Link>
                </Button>
                <Button asChild className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                  <Link href={project.live}>Live Demo</Link>
                </Button>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

const experienceData = [
  {
    icon: <Briefcase />,
    title: "Software Engineer Intern",
    subtitle: "Tech Startup Inc.",
    date: "Summer 2023",
    description: "Contributed to the front-end development of a major feature using React and TypeScript, improving user engagement by 15%.",
  },
  {
    icon: <Users />,
    title: "Event Organizer",
    subtitle: "University Tech Fest",
    date: "2022-2023",
    description: "Led a team to organize a university-wide hackathon with over 200 participants, managing logistics and sponsorships.",
  },
  {
    icon: <Trophy />,
    title: "Freelance Web Developer",
    subtitle: "Local Businesses",
    date: "2021-Present",
    description: "Designed and developed websites for several local businesses, improving their online presence and customer reach.",
  },
];

const ExperienceSection = () => (
  <section id="experience" className="w-full py-16 md:py-24">
    <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-16 text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">Experience & Activities</h2>
        <p className="mx-auto mt-4 max-w-[600px] text-foreground/70">My journey in tech and community involvement.</p>
      </div>
      <div className="relative mx-auto max-w-3xl">
        <div className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-border"></div>
        {experienceData.map((item, index) => (
          <div key={index} className={`relative mb-8 flex w-full items-center ${index % 2 === 0 ? 'justify-start md:flex-row-reverse' : 'justify-end md:flex-row'}`}>
            <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
              <Card className="transition-shadow duration-300 hover:shadow-lg">
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="rounded-full bg-primary/10 p-2 text-primary">{item.icon}</div>
                  <div>
                    <CardTitle className="font-headline text-lg">{item.title}</CardTitle>
                    <p className="text-sm text-foreground/70">{item.subtitle} &bull; {item.date}</p>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-foreground/80">{item.description}</p>
                </CardContent>
              </Card>
            </div>
            <div className="absolute left-1/2 top-9 z-10 h-4 w-4 -translate-x-1/2 rounded-full bg-primary ring-4 ring-background"></div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const socialLinks = [
  { icon: <Github />, href: "#", label: "GitHub" },
  { icon: <Linkedin />, href: "#", label: "LinkedIn" },
  { icon: <Twitter />, href: "#", label: "Twitter" },
  { icon: <Mail />, href: "mailto:abin.as@example.com", label: "Email" },
];

const ContactSection = () => (
  <section id="contact" className="w-full bg-secondary py-16 md:py-24">
    <div className="container mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:px-8 md:grid-cols-2">
      <div className="space-y-6">
        <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">Get In Touch</h2>
        <p className="text-foreground/80">
          I'm always open to discussing new projects, creative ideas, or opportunities to be part of an amazing team. Feel free to reach out!
        </p>
        <div className="flex space-x-4">
          {socialLinks.map((link) => (
            <Button key={link.label} asChild variant="outline" size="icon" className="h-12 w-12 rounded-full transition-all hover:bg-accent hover:text-accent-foreground">
              <Link href={link.href} aria-label={link.label}>
                {link.icon}
              </Link>
            </Button>
          ))}
        </div>
      </div>
      <div>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Send me a message</CardTitle>
          </CardHeader>
          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="w-full border-t bg-background">
    <div className="container mx-auto flex h-16 max-w-7xl items-center justify-center px-4 sm:px-6 lg:px-8">
      <p className="text-sm text-foreground/70">
        © {new Date().getFullYear()} Abin A S. All Rights Reserved.
      </p>
    </div>
  </footer>
);

export default function PortfolioPage() {
  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

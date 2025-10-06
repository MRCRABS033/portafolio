"use client";
import React, { useState } from 'react';
import { Code, Server, Database, GitBranch, Mail, Github, Linkedin, Terminal, Briefcase, GraduationCap, ExternalLink, Award, User, MapPin, Calendar, BookOpen } from 'lucide-react';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('about');

  const projects = [
    {
      title: "Sistema de Bingo Online",
      description: "Plataforma completa para jugar bingo en tiempo real. Gestiona partidas, genera números ganadores aleatorios y valida cartones automáticamente.",
      tech: ["C#", "ASP.NET Core", "Entity Framework", "SignalR", "PostgreSQL"],
      highlight: "Tiempo real",
      link: "https://github.com/MRMRMR033/Bingo"
    },
    {
      title: "Microservicio Stripe",
      description: "API de pagos con arquitectura limpia integrada con Stripe. Procesa transacciones, suscripciones y webhooks con separación clara de responsabilidades.",
      tech: ["C#", "Arquitectura limpia", "MassTransit", "Entity Framework", "PostgreSQL"],
      highlight: "Arquitectura limpia (Privado)"
    },
    {
      title: "Microservicio Empresarial",
      description: "Sistema backend con arquitectura limpia para gestión de operaciones empresariales. Diseño modular, independiente y escalable.",
      tech: ["C#", "Clean Architecture", "MassTransit", "Entity Framework", "PostgreSQL"],
      highlight: "Escalable (Privado)"
    }
  ];

  const skills = {
    "Lenguajes": ["C# (Intermedio)", "JavaScript (Intermedio)", "TypeScript (Intermedio)", "Rust (Básico)", "Python (Básico)", "SQL"],
    "Frameworks Backend": ["ASP.NET Core", "NestJS", "MassTransit", "SignalR"],
    "ORMs": ["Entity Framework", "Prisma"],
    "Arquitectura": ["Clean Architecture", "Microservicios", "REST APIs", "CQRS"],
    "Base de Datos": ["PostgreSQL"],
    "DevOps & Otros": ["Docker", "Git", "RabbitMQ", "Stripe API"],
    "Documentación": ["Swagger/OpenAPI", "Postman"],
    "Idiomas": ["Español (Nativo)", "Inglés B1 (Certificado)"]
  };

  return (
    <div className="min-h-screen bg-[#1a1a1a] text-[#e8e8e8]">
      {/* Header */}
      <header className="border-b border-[#2a2a2a] bg-[#1a1a1a]/95 backdrop-blur sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Terminal className="w-6 h-6 text-[#c4956f]" />
              <span className="text-xl font-semibold">Backend Dev</span>
            </div>
            <nav className="flex gap-6">
              {['Miguel Ramos'].map((section) => (
                <button
                  key={section}
                  onClick={() => setActiveSection(section)}
                  className={`capitalize transition-colors ${
                    activeSection === section 
                      ? 'text-[#c4956f]' 
                      : 'text-[#999] hover:text-[#e8e8e8]'
                  }`}
                >
                  {section}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2a2a2a] text-[#c4956f] text-sm mb-6">
            <div className="w-2 h-2 bg-[#c4956f] rounded-full animate-pulse"></div>
            Disponible para proyectos
          </div>
          <h1 className="text-5xl font-bold mb-4">
            Construyendo sistemas robustos
            <span className="text-[#c4956f]"> y escalables</span>
          </h1>
          <p className="text-xl text-[#999] mb-8">
            Especializado en arquitecturas backend, APIs y optimización de rendimiento. 
            Transformo ideas en soluciones técnicas sólidas y eficientes.
          </p>
          <div className="flex gap-4">
            <a 
              href="#contact"
              className="px-6 py-3 bg-[#c4956f] text-[#1a1a1a] rounded-lg font-medium hover:bg-[#d4a67f] transition-colors"
            >
              Contactar
            </a>
            <a 
              href="#projects"
              className="px-6 py-3 border border-[#3a3a3a] rounded-lg font-medium hover:border-[#c4956f] hover:text-[#c4956f] transition-colors"
            >
              Ver Proyectos
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container mx-auto px-6 py-20 border-t border-[#2a2a2a]">
        <div className="flex items-center gap-3 mb-12">
          <User className="w-6 h-6 text-[#c4956f]" />
          <h2 className="text-3xl font-bold">Sobre Mí</h2>
        </div>
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Información personal */}
            <div className="bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg p-6 hover:border-[#c4956f] transition-all hover:shadow-lg hover:shadow-[#c4956f]/10">
              <h3 className="text-xl font-semibold mb-6 text-[#c4956f]">Información Personal</h3>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-[#c4956f]" />
                  <div>
                    <p className="text-[#e8e8e8] font-medium">Ubicación</p>
                    <p className="text-[#999] text-sm">Chicago, Illinois (Originario de México)</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-[#c4956f]" />
                  <div>
                    <p className="text-[#e8e8e8] font-medium">Edad</p>
                    <p className="text-[#999] text-sm">28 años</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <BookOpen className="w-5 h-5 text-[#c4956f]" />
                  <div>
                    <p className="text-[#e8e8e8] font-medium">Aprendizaje</p>
                    <p className="text-[#999] text-sm">Autodidacta desde 2018 (6+ años de experiencia)</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Mi historia */}
            <div className="bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg p-6 hover:border-[#c4956f] transition-all hover:shadow-lg hover:shadow-[#c4956f]/10">
              <h3 className="text-xl font-semibold mb-6 text-[#c4956f]">Mi Historia</h3>
              
              <div className="space-y-4 text-[#999]">
                <p className="text-sm leading-relaxed">
                  Soy un desarrollador backend apasionado originario de México, actualmente 
                  radicando en Chicago, Illinois. Mi viaje en la programación comenzó en 2018 
                  cuando decidí aprender de manera autodidacta.
                </p>
                
                <p className="text-sm leading-relaxed">
                  Durante estos 6+ años, me he especializado en el desarrollo backend con 
                  tecnologías como C# y .NET, así como en el ecosistema de Node.js con NestJS. 
                  Mi enfoque siempre ha sido crear soluciones robustas y escalables.
                </p>
                
                <p className="text-sm leading-relaxed">
                  Me caracterizo por mi capacidad de aprendizaje continuo, la pasión por 
                  resolver problemas complejos y la dedicación para crear código limpio 
                  y mantenible.
                </p>
              </div>
            </div>
          </div>
          
          {/* Valores y principios */}
          <div className="mt-8 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg p-6 hover:border-[#c4956f] transition-all hover:shadow-lg hover:shadow-[#c4956f]/10">
            <h3 className="text-xl font-semibold mb-6 text-[#c4956f]">Mis Principios como Desarrollador</h3>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-[#1a1a1a] rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                  <Code className="w-6 h-6 text-[#c4956f]" />
                </div>
                <h4 className="font-semibold mb-2">Código Limpio</h4>
                <p className="text-[#999] text-sm">Escribo código legible, mantenible y bien documentado</p>
              </div>
              
              <div className="text-center">
                <div className="bg-[#1a1a1a] rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                  <Server className="w-6 h-6 text-[#c4956f]" />
                </div>
                <h4 className="font-semibold mb-2">Escalabilidad</h4>
                <p className="text-[#999] text-sm">Diseño sistemas pensando en el crecimiento futuro</p>
              </div>
              
              <div className="text-center">
                <div className="bg-[#1a1a1a] rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                  <BookOpen className="w-6 h-6 text-[#c4956f]" />
                </div>
                <h4 className="font-semibold mb-2">Aprendizaje Continuo</h4>
                <p className="text-[#999] text-sm">Siempre explorando nuevas tecnologías y mejores prácticas</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="container mx-auto px-6 py-20 border-t border-[#2a2a2a]">
        <div className="flex items-center gap-3 mb-12">
          <Briefcase className="w-6 h-6 text-[#c4956f]" />
          <h2 className="text-3xl font-bold">Proyectos Destacados</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <div 
              key={idx}
              className="bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg p-6 hover:border-[#c4956f] transition-all hover:shadow-lg hover:shadow-[#c4956f]/10"
            >
              <div className="flex items-start justify-between mb-4">
                <Server className="w-8 h-8 text-[#c4956f]" />
                <span className="text-xs px-2 py-1 bg-[#1a1a1a] text-[#c4956f] rounded">
                  {project.highlight}
                </span>
              </div>
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-[#999] mb-4 text-sm">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, i) => (
                  <span 
                    key={i}
                    className="text-xs px-2 py-1 bg-[#1a1a1a] text-[#999] rounded border border-[#3a3a3a]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1 text-sm text-[#c4956f] border border-[#c4956f] rounded hover:bg-[#c4956f] hover:text-[#1a1a1a] transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  Ver código
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="container mx-auto px-6 py-20 border-t border-[#2a2a2a]">
        <div className="flex items-center gap-3 mb-12">
          <Code className="w-6 h-6 text-[#c4956f]" />
          <h2 className="text-3xl font-bold">Habilidades Técnicas</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4 text-[#c4956f]">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map((skill, i) => (
                  <span 
                    key={i}
                    className="px-3 py-1 bg-[#1a1a1a] text-[#e8e8e8] rounded-md text-sm border border-[#3a3a3a] hover:border-[#c4956f] transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="container mx-auto px-6 py-20 border-t border-[#2a2a2a]">
        <div className="flex items-center gap-3 mb-12">
          <Award className="w-6 h-6 text-[#c4956f]" />
          <h2 className="text-3xl font-bold">Certificaciones</h2>
        </div>
        <div className="max-w-4xl">
          <div className="bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg p-6 hover:border-[#c4956f] transition-all hover:shadow-lg hover:shadow-[#c4956f]/10">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <Award className="w-8 h-8 text-[#c4956f]" />
                <div>
                  <h3 className="text-xl font-semibold">EF SET English Certificate</h3>
                  <p className="text-[#999] text-sm">EF Education First</p>
                </div>
              </div>
              <span className="text-xs px-3 py-1 bg-[#1a1a1a] text-[#c4956f] rounded font-medium">
                B1 Intermediate
              </span>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <h4 className="text-sm font-semibold text-[#c4956f] mb-2">Puntuación General</h4>
                <p className="text-[#e8e8e8] mb-1">41/100 - B1 Intermediate</p>
                <p className="text-[#999] text-sm">Según el Marco Común Europeo (CEFR)</p>
              </div>
              
              <div>
                <h4 className="text-sm font-semibold text-[#c4956f] mb-2">Fecha de Certificación</h4>
                <p className="text-[#e8e8e8]">28 Septiembre 2025</p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-[#1a1a1a] rounded p-4">
                <h4 className="text-sm font-semibold text-[#c4956f] mb-2">📖 Reading (Lectura)</h4>
                <p className="text-[#e8e8e8] mb-1">36/100 - A2 Elementary</p>
                <p className="text-[#999] text-xs">Comprensión de textos básicos, información específica en material cotidiano</p>
              </div>
              
              <div className="bg-[#1a1a1a] rounded p-4">
                <h4 className="text-sm font-semibold text-[#c4956f] mb-2">🎧 Listening (Escucha)</h4>
                <p className="text-[#e8e8e8] mb-1">46/100 - B1 Intermediate</p>
                <p className="text-[#999] text-xs">Comprensión de conversaciones sobre temas familiares, TV, radio</p>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="text-xs px-2 py-1 bg-[#1a1a1a] text-[#999] rounded border border-[#3a3a3a]">
                Common European Framework (CEFR)
              </span>
              <span className="text-xs px-2 py-1 bg-[#1a1a1a] text-[#999] rounded border border-[#3a3a3a]">
                EF Education First
              </span>
              <span className="text-xs px-2 py-1 bg-[#1a1a1a] text-[#999] rounded border border-[#3a3a3a]">
                Certificación Internacional
              </span>
            </div>
            
            <a
              href="https://cert.efset.org/en/xQZZgK"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm text-[#c4956f] border border-[#c4956f] rounded hover:bg-[#c4956f] hover:text-[#1a1a1a] transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Ver Certificado
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
<section id="contact" className="container mx-auto px-6 py-20 border-t border-[#2a2a2a]">
  <div className="flex items-center gap-3 mb-12">
    <Mail className="w-6 h-6 text-[#c4956f]" />
    <h2 className="text-3xl font-bold">Contacto</h2>
  </div>
  <div className="max-w-2xl">
    <p className="text-[#999] mb-8 text-lg">
      ¿Tienes un proyecto en mente o necesitas ayuda con tu arquitectura backend? 
      Me encantaría colaborar contigo.
    </p>
    <div className="flex flex-col gap-4">
      <a
        href="mailto:crabs.rust@gmail.com"
        className="flex items-center gap-3 p-4 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg hover:border-[#c4956f] transition-colors group"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enviar correo a crabs.rust@gmail.com"
      >
        <Mail className="w-5 h-5 text-[#c4956f]" />
        <span className="group-hover:text-[#c4956f] transition-colors">crabs.rust@gmail.com</span>
      </a>

      <a
        href="https://github.com/MRMRMR033"
        className="flex items-center gap-3 p-4 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg hover:border-[#c4956f] transition-colors group"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Ir a mi GitHub"
      >
        <Github className="w-5 h-5 text-[#c4956f]" />
        <span className="group-hover:text-[#c4956f] transition-colors">github.com/MRMRMR033</span>
      </a>
            <a
        href="https://github.com/MRCRABS033"
        className="flex items-center gap-3 p-4 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg hover:border-[#c4956f] transition-colors group"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Ir a mi GitHub"
      >
        <Github className="w-5 h-5 text-[#c4956f]" />
        <span className="group-hover:text-[#c4956f] transition-colors">MRCRABS033</span>
      </a>

      <a
        href="https://www.linkedin.com/in/miguel-ramos-99712a265"
        className="flex items-center gap-3 p-4 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg hover:border-[#c4956f] transition-colors group"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Ir a mi LinkedIn"
      >
        <Linkedin className="w-5 h-5 text-[#c4956f]" />
        <span className="group-hover:text-[#c4956f] transition-colors">linkedin.com/in/miguel-ramos-99712a265</span>
      </a>
    </div>
  </div>
</section>


      {/* Footer */}
      <footer className="border-t border-[#2a2a2a] py-8">
        <div className="container mx-auto px-6 text-center text-[#666]">
          <p>© 2025 Backend Developer. Construido con Next.js</p>
        </div>
      </footer>
    </div>
  );
}

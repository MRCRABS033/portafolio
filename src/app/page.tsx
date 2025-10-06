"use client";
import React, { useState } from 'react';
import { Code, Server, Database, GitBranch, Mail, Github, Linkedin, Terminal, Briefcase, GraduationCap, ExternalLink, Award, User, MapPin, Calendar, BookOpen, Languages } from 'lucide-react';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('about');
  const [language, setLanguage] = useState<Lang>('es'); // 'es' for Spanish, 'en' for English

  // Translation dictionaries
  const translations = {
    es: {
      nav: {
        about: 'Miguel Ramos',

      },
      hero: {
        available: 'Disponible para proyectos',
        title: 'Construyendo sistemas robustos',
        titleHighlight: ' y escalables',
        description: 'Especializado en arquitecturas backend con C# y NestJS, APIs REST documentadas con Swagger, y optimización de rendimiento. Transformo ideas en soluciones técnicas sólidas y eficientes.',
        contact: 'Contactar',
        viewProjects: 'Ver Proyectos'
      },
      about: {
        title: 'Sobre Mí',
        personalInfo: 'Información Personal',
        location: 'Ubicación',
        locationValue: 'Chicago, Illinois (Originario de México)',
        age: 'Edad',
        ageValue: '28 años',
        learning: 'Aprendizaje',
        learningValue: 'Autodidacta desde 2018 (6+ años de experiencia)',
        myStory: 'Mi Historia',
        storyP1: 'Soy un desarrollador backend apasionado originario de México, actualmente radicando en Chicago, Illinois. Mi viaje en la programación comenzó en 2018 cuando decidí aprender de manera autodidacta.',
        storyP2: 'Durante estos 6+ años, me he especializado en el desarrollo backend con tecnologías como C# y .NET, así como en el ecosistema de Node.js con NestJS. Mi enfoque siempre ha sido crear soluciones robustas y escalables.',
        storyP3: 'Me caracterizo por mi capacidad de aprendizaje continuo, la pasión por resolver problemas complejos y la dedicación para crear código limpio y mantenible.',
        principlesTitle: 'Mis Principios como Desarrollador',
        cleanCode: 'Código Limpio',
        cleanCodeDesc: 'Escribo código legible, mantenible y bien documentado',
        scalability: 'Escalabilidad', 
        scalabilityDesc: 'Diseño sistemas pensando en el crecimiento futuro',
        continuousLearning: 'Aprendizaje Continuo',
        continuousLearningDesc: 'Siempre explorando nuevas tecnologías y mejores prácticas'
      },
      projects: {
        title: 'Proyectos Destacados',
        viewCode: 'Ver código',
        realTime: 'Tiempo real',
        cleanArchitecture: 'Arquitectura limpia',
        scalable: 'Escalable',
        bingoTitle: 'Sistema de Bingo Online',
        bingoDesc: 'Plataforma completa para jugar bingo en tiempo real. Gestiona partidas, genera números ganadores aleatorios y valida cartones automáticamente.',
        stripeTitle: 'Microservicio Stripe',
        stripeDesc: 'API de pagos con arquitectura limpia integrada con Stripe. Procesa transacciones, suscripciones y webhooks con separación clara de responsabilidades.',
        enterpriseTitle: 'Microservicio Empresarial',
        enterpriseDesc: 'Sistema backend con arquitectura limpia para gestión de operaciones empresariales. Diseño modular, independiente y escalable.'
      },
      skills: {
        title: 'Habilidades Técnicas',
        languages: 'Lenguajes',
        backendFrameworks: 'Frameworks Backend',
        orms: 'ORMs',
        architecture: 'Arquitectura',
        databases: 'Base de Datos',
        devops: 'DevOps & Otros',
        documentation: 'Documentación',
        spokenLanguages: 'Idiomas'
      },
      certifications: {
        title: 'Certificaciones',
        generalScore: 'Puntuación General',
        generalScoreValue: '41/100 - B1 Intermediate',
        framework: 'Según el Marco Común Europeo (CEFR)',
        certificationDate: 'Fecha de Certificación',
        certificationDateValue: '28 Septiembre 2024',
        reading: '📖 Reading (Lectura)',
        readingScore: '36/100 - A2 Elementary',
        readingDesc: 'Comprensión de textos básicos, información específica en material cotidiano',
        listening: '🎧 Listening (Escucha)',
        listeningScore: '46/100 - B1 Intermediate',
        listeningDesc: 'Comprensión de conversaciones sobre temas familiares, TV, radio',
        viewCertificate: 'Ver Certificado'
      },
      contact: {
        title: 'Contacto',
        description: '¿Tienes un proyecto en mente o necesitas ayuda con tu arquitectura backend? Me encantaría colaborar contigo.'
      },
      footer: {
        text: '© 2025 Backend Developer. Construido con Next.js'
      }
    },
    en: {
      nav: {
        about: 'Miguel Ramos',

      },
      hero: {
        available: 'Available for projects',
        title: 'Building robust',
        titleHighlight: ' and scalable systems',
        description: 'Specialized in backend architectures with C# and NestJS, REST APIs documented with Swagger, and performance optimization. I transform ideas into solid and efficient technical solutions.',
        contact: 'Contact',
        viewProjects: 'View Projects'
      },
      about: {
        title: 'About Me',
        personalInfo: 'Personal Information',
        location: 'Location',
        locationValue: 'Chicago, Illinois (Originally from Mexico)',
        age: 'Age',
        ageValue: '28 years old',
        learning: 'Learning',
        learningValue: 'Self-taught since 2018 (6+ years of experience)',
        myStory: 'My Story',
        storyP1: 'I am a passionate backend developer originally from Mexico, currently living in Chicago, Illinois. My programming journey began in 2018 when I decided to learn in a self-taught manner.',
        storyP2: 'During these 6+ years, I have specialized in backend development with technologies like C# and .NET, as well as in the Node.js ecosystem with NestJS. My approach has always been to create robust and scalable solutions.',
        storyP3: 'I am characterized by my continuous learning ability, passion for solving complex problems, and dedication to creating clean and maintainable code.',
        principlesTitle: 'My Principles as a Developer',
        cleanCode: 'Clean Code',
        cleanCodeDesc: 'I write readable, maintainable and well-documented code',
        scalability: 'Scalability',
        scalabilityDesc: 'I design systems thinking about future growth',
        continuousLearning: 'Continuous Learning',
        continuousLearningDesc: 'Always exploring new technologies and best practices'
      },
      projects: {
        title: 'Featured Projects',
        viewCode: 'View code',
        realTime: 'Real time',
        cleanArchitecture: 'Clean architecture', 
        scalable: 'Scalable',
        bingoTitle: 'Online Bingo System',
        bingoDesc: 'Complete platform for playing bingo in real time. Manages games, generates random winning numbers and validates cards automatically.',
        stripeTitle: 'Stripe Microservice',
        stripeDesc: 'Payment API with clean architecture integrated with Stripe. Processes transactions, subscriptions and webhooks with clear separation of responsibilities.',
        enterpriseTitle: 'Enterprise Microservice',
        enterpriseDesc: 'Backend system with clean architecture for enterprise operations management. Modular, independent and scalable design.'
      },
      skills: {
        title: 'Technical Skills',
        languages: 'Languages',
        backendFrameworks: 'Backend Frameworks',
        orms: 'ORMs',
        architecture: 'Architecture',
        databases: 'Databases',
        devops: 'DevOps & Others',
        documentation: 'Documentation',
        spokenLanguages: 'Spoken Languages'
      },
      certifications: {
        title: 'Certifications',
        generalScore: 'Overall Score',
        generalScoreValue: '41/100 - B1 Intermediate',
        framework: 'According to the Common European Framework (CEFR)',
        certificationDate: 'Certification Date',
        certificationDateValue: 'September 28, 2024',
        reading: '📖 Reading',
        readingScore: '36/100 - A2 Elementary',
        readingDesc: 'Understanding basic texts, specific information in everyday material',
        listening: '🎧 Listening',
        listeningScore: '46/100 - B1 Intermediate', 
        listeningDesc: 'Understanding conversations on familiar topics, TV, radio',
        viewCertificate: 'View Certificate'
      },
      contact: {
        title: 'Contact',
        description: 'Do you have a project in mind or need help with your backend architecture? I would love to collaborate with you.'
      },
      footer: {
        text: '© 2025 Backend Developer. Built with Next.js'
      }
    }
  } as const;

  type Lang = keyof typeof translations;
  // Current translations
  const t= translations[language];

  // Dynamic projects with translations
  const projects = [
    {
      title: t.projects.bingoTitle,
      description: t.projects.bingoDesc,
      tech: ["C#", "ASP.NET Core", "Entity Framework", "SignalR", "PostgreSQL"],
      highlight: t.projects.realTime,
      link: "https://github.com/MRMRMR033/Bingo"
    },
    {
      title: t.projects.stripeTitle,
      description: t.projects.stripeDesc,
      tech: ["C#", "Clean Architecture", "MassTransit", "Entity Framework", "PostgreSQL"],
      highlight: t.projects.cleanArchitecture
    },
    {
      title: t.projects.enterpriseTitle,
      description: t.projects.enterpriseDesc,
      tech: ["C#", "Clean Architecture", "MassTransit", "Entity Framework", "PostgreSQL"],
      highlight: t.projects.scalable
    }
  ];
  const sections = ["about"] as const;
  type Section = typeof sections[number];
  // Dynamic skills with translations
  const getSkills = () => {
    const skillsData = {
      [t.skills.languages]: ["C#", "JavaScript", "TypeScript", "Rust", "Python", "SQL"],
      [t.skills.backendFrameworks]: ["ASP.NET Core", "NestJS", "MassTransit", "SignalR"],
      [t.skills.orms]: ["Entity Framework", "Prisma"],
      [t.skills.architecture]: language  === 'es' ?["Arquitectura Limpia", "Microservicios", "REST APIs", "CQRS"] : ["Clean Architecture", "Microservices", "Rest APIs", "CQRS"],
      [t.skills.databases]: ["PostgreSQL"],
      [t.skills.devops]: ["Docker", "Git", "RabbitMQ", "Stripe API"],
      [t.skills.documentation]: ["Swagger/OpenAPI", "Postman"],
      [t.skills.spokenLanguages]: language === 'es' ? ["Español (Nativo)", "Inglés B1 (Certificado)"] : ["Spanish (Native)", "English B1 (Certified)"]
    };
    return skillsData;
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
            <div className="flex items-center gap-6">
              <nav className="flex gap-6">
                {sections.map((section :Section) => (
                  <button
                    key={section}
                    onClick={() => setActiveSection(section)}
                    className={`capitalize transition-colors ${
                      activeSection === section 
                        ? 'text-[#c4956f]' 
                        : 'text-[#999] hover:text-[#e8e8e8]'
                    }`}
                  >
                    {
                      
                    t.nav[section]}
                    
                  </button>
                ))}
              </nav>
              
              {/* Language Toggle */}
              <button
                onClick={() => setLanguage(language === 'es' ? 'en' : 'es')}
                className="flex items-center gap-2 px-3 py-1 rounded-lg bg-[#2a2a2a] border border-[#3a3a3a] hover:border-[#c4956f] transition-colors group"
                title={language === 'es' ? 'Switch to English' : 'Cambiar a Español'}
              >
                <Languages className="w-4 h-4 text-[#c4956f]" />
                <span className="text-sm font-medium text-[#e8e8e8] group-hover:text-[#c4956f] transition-colors">
                  {language === 'es' ? 'EN' : 'ES'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2a2a2a] text-[#c4956f] text-sm mb-6">
            <div className="w-2 h-2 bg-[#c4956f] rounded-full animate-pulse"></div>
            {t.hero.available}
          </div>
          <h1 className="text-5xl font-bold mb-4">
            {t.hero.title}
            <span className="text-[#c4956f]">{t.hero.titleHighlight}</span>
          </h1>
          <p className="text-xl text-[#999] mb-8">
            {t.hero.description}
          </p>
          <div className="flex gap-4">
            <a 
              href="#contact"
              className="px-6 py-3 bg-[#c4956f] text-[#1a1a1a] rounded-lg font-medium hover:bg-[#d4a67f] transition-colors"
            >
              {t.hero.contact}
            </a>
            <a 
              href="#projects"
              className="px-6 py-3 border border-[#3a3a3a] rounded-lg font-medium hover:border-[#c4956f] hover:text-[#c4956f] transition-colors"
            >
              {t.hero.viewProjects}
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container mx-auto px-6 py-20 border-t border-[#2a2a2a]">
        <div className="flex items-center gap-3 mb-12">
          <User className="w-6 h-6 text-[#c4956f]" />
          <h2 className="text-3xl font-bold">{t.about.title}</h2>
        </div>
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Información personal */}
            <div className="bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg p-6 hover:border-[#c4956f] transition-all hover:shadow-lg hover:shadow-[#c4956f]/10">
              <h3 className="text-xl font-semibold mb-6 text-[#c4956f]">{t.about.personalInfo}</h3>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-[#c4956f]" />
                  <div>
                    <p className="text-[#e8e8e8] font-medium">{t.about.location}</p>
                    <p className="text-[#999] text-sm">{t.about.locationValue}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-[#c4956f]" />
                  <div>
                    <p className="text-[#e8e8e8] font-medium">{t.about.age}</p>
                    <p className="text-[#999] text-sm">{t.about.ageValue}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <BookOpen className="w-5 h-5 text-[#c4956f]" />
                  <div>
                    <p className="text-[#e8e8e8] font-medium">{t.about.learning}</p>
                    <p className="text-[#999] text-sm">{t.about.learningValue}</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Mi historia */}
            <div className="bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg p-6 hover:border-[#c4956f] transition-all hover:shadow-lg hover:shadow-[#c4956f]/10">
              <h3 className="text-xl font-semibold mb-6 text-[#c4956f]">{t.about.myStory}</h3>
              
              <div className="space-y-4 text-[#999]">
                <p className="text-sm leading-relaxed">
                  {t.about.storyP1}
                </p>
                
                <p className="text-sm leading-relaxed">
                  {t.about.storyP2}
                </p>
                
                <p className="text-sm leading-relaxed">
                  {t.about.storyP3}
                </p>
              </div>
            </div>
          </div>
          
          {/* Valores y principios */}
          <div className="mt-8 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg p-6 hover:border-[#c4956f] transition-all hover:shadow-lg hover:shadow-[#c4956f]/10">
            <h3 className="text-xl font-semibold mb-6 text-[#c4956f]">{t.about.principlesTitle}</h3>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-[#1a1a1a] rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                  <Code className="w-6 h-6 text-[#c4956f]" />
                </div>
                <h4 className="font-semibold mb-2">{t.about.cleanCode}</h4>
                <p className="text-[#999] text-sm">{t.about.cleanCodeDesc}</p>
              </div>
              
              <div className="text-center">
                <div className="bg-[#1a1a1a] rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                  <Server className="w-6 h-6 text-[#c4956f]" />
                </div>
                <h4 className="font-semibold mb-2">{t.about.scalability}</h4>
                <p className="text-[#999] text-sm">{t.about.scalabilityDesc}</p>
              </div>
              
              <div className="text-center">
                <div className="bg-[#1a1a1a] rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                  <BookOpen className="w-6 h-6 text-[#c4956f]" />
                </div>
                <h4 className="font-semibold mb-2">{t.about.continuousLearning}</h4>
                <p className="text-[#999] text-sm">{t.about.continuousLearningDesc}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="container mx-auto px-6 py-20 border-t border-[#2a2a2a]">
        <div className="flex items-center gap-3 mb-12">
          <Briefcase className="w-6 h-6 text-[#c4956f]" />
          <h2 className="text-3xl font-bold">{t.projects.title}</h2>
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
                  {t.projects.viewCode}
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
          <h2 className="text-3xl font-bold">{t.skills.title}</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(getSkills()).map(([category, items]) => (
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
          <h2 className="text-3xl font-bold">{t.certifications.title}</h2>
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
                <h4 className="text-sm font-semibold text-[#c4956f] mb-2">{t.certifications.generalScore}</h4>
                <p className="text-[#e8e8e8] mb-1">{t.certifications.generalScoreValue}</p>
                <p className="text-[#999] text-sm">{t.certifications.framework}</p>
              </div>
              
              <div>
                <h4 className="text-sm font-semibold text-[#c4956f] mb-2">{t.certifications.certificationDate}</h4>
                <p className="text-[#e8e8e8]">{t.certifications.certificationDateValue}</p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-[#1a1a1a] rounded p-4">
                <h4 className="text-sm font-semibold text-[#c4956f] mb-2">{t.certifications.reading}</h4>
                <p className="text-[#e8e8e8] mb-1">{t.certifications.readingScore}</p>
                <p className="text-[#999] text-xs">{t.certifications.readingDesc}</p>
              </div>
              
              <div className="bg-[#1a1a1a] rounded p-4">
                <h4 className="text-sm font-semibold text-[#c4956f] mb-2">{t.certifications.listening}</h4>
                <p className="text-[#e8e8e8] mb-1">{t.certifications.listeningScore}</p>
                <p className="text-[#999] text-xs">{t.certifications.listeningDesc}</p>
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
              {t.certifications.viewCertificate}
            </a>
          </div>
        </div>
      </section>

{/* Contact Section */}
<section id="contact" className="container mx-auto px-6 py-20 border-t border-[#2a2a2a]">
  <div className="flex items-center gap-3 mb-12">
    <Mail className="w-6 h-6 text-[#c4956f]" />
    <h2 className="text-3xl font-bold">{t.contact.title}</h2>
  </div>

  <div className="max-w-2xl">
    <p className="text-[#999] mb-8 text-lg">
      {t.contact.description}
    </p>

    <div className="flex flex-col gap-4">
      {/* Email */}
      <a
        href="mailto:crabs.rust@gmail.com"
        className="flex items-center gap-3 p-4 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg hover:border-[#c4956f] transition-colors group"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Email"
      >
        <Mail className="w-5 h-5 text-[#c4956f]" />
        <span className="group-hover:text-[#c4956f] transition-colors">
          crabs.rust@gmail.com
        </span>
      </a>

      {/* GitHub */}
      <a
        href="https://github.com/MRMRMR033"
        className="flex items-center gap-3 p-4 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg hover:border-[#c4956f] transition-colors group"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
      >
        <Github className="w-5 h-5 text-[#c4956f]" />
        <span className="group-hover:text-[#c4956f] transition-colors">
          MRMRMR033
        </span>
      </a>
            <a
        href="https://github.com/MRCRABS033"
        className="flex items-center gap-3 p-4 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg hover:border-[#c4956f] transition-colors group"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
      >
        <Github className="w-5 h-5 text-[#c4956f]" />
        <span className="group-hover:text-[#c4956f] transition-colors">
          MRCRABS033
        </span>
      </a>

      {/* LinkedIn */}
      <a
        href="https://www.linkedin.com/in/miguel-ramos-99712a265"
        className="flex items-center gap-3 p-4 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg hover:border-[#c4956f] transition-colors group"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
      >
        <Linkedin className="w-5 h-5 text-[#c4956f]" />
        <span className="group-hover:text-[#c4956f] transition-colors">
          Linkedin : Miguel Ramos
        </span>
      </a>
    </div>
  </div>
</section>


{/* Footer (estilo “terminal”) */}
<footer className="border-t border-[#2a2a2a] py-8">
  <div className="container mx-auto px-6">
    <div className="mx-auto max-w-3xl bg-[#111] border border-[#2a2a2a] rounded-lg overflow-hidden">
      {/* Barra de ventana */}
      <div className="flex items-center gap-2 px-3 py-2 border-b border-[#2a2a2a] bg-[#1a1a1a]">
        <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
        <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
        <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
        <div className="ml-3 flex items-center gap-2 text-sm text-[#aaa]">
          <Terminal className="w-4 h-4 text-[#c4956f]" />
          <span>~/portfolio</span>
        </div>
      </div>
      {/* Línea tipo prompt */}
      <div className="px-4 py-4 font-mono text-sm text-[#e8e8e8]">
        <span className="text-[#7dd3fc]">visitor</span>
        <span className="text-[#a3a3a3]">@</span>
        <span className="text-[#c4b5fd]">mramdev</span>
        <span className="text-[#a3a3a3]">:$</span>
        <span className="ml-2">echo "{t.footer.text}"</span>
      </div>
    </div>

    <p className="mt-4 text-center text-[#666]">{t.footer.text}</p>
  </div>
</footer>

    </div>
  );
}

import React, { useState } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ChevronRight, 
  Layers, 
  Cpu, 
  Zap, 
  Layout, 
  Database, 
  Smartphone,
  ArrowLeft,
  ExternalLink,
  Award,
  Terminal
} from 'lucide-react';

// --- Data & Content Strategy ---

const SKILLS = {
  core: ["Swift", "SwiftUI", "UIKit", "Objective-C"],
  architecture: ["MVVM-C", "Combine", "VIPER", "Clean Swift"],
  data: ["Core Data", "Firebase", "Realm", "SwiftData"],
  tools: ["XCTest", "CI/CD", "TestFlight", "Xcode Cloud"]
};

const METRICS = [
  {
    value: "20%",
    label: "Improvement in Code Maintainability",
    desc: "Achieved via MVVM-C Architecture implementation"
  },
  {
    value: "15%",
    label: "Reduction in Load Times",
    desc: "Engineered using Combine for async data handling"
  },
  {
    value: "30%",
    label: "Fewer Critical Bugs",
    desc: "Result of automated XCTest & CI/CD pipelines"
  }
];

const PROJECTS = [
  {
    id: 'gugu',
    title: "GuGu",
    tagline: "Gamified Habit Tracker",
    role: "Lead Developer & Designer",
    badges: ["WWDC25 Winner", "SwiftUI", "Core Data"],
    description: "An award-winning habit tracking application that leverages a virtual pet ecosystem to drive user retention. Built strictly adhering to Apple's Human Interface Guidelines.",
    challenge: "Existing habit trackers suffered from low long-term user retention and complex data relationships that slowed down performance as user history grew.",
    solution: {
      arch: "Implemented MVVM-C to decouple navigation from business logic, allowing for a scalable codebase.",
      tech: "Utilized a custom Core Data stack with background context handling to ensure main-thread UI smoothness even with heavy data processing. Leveraged SwiftUI's declarative syntax for complex animations.",
      highlight: "Designed a pet evolution system driven by strictly typed Combine publishers that react to database changes in real-time."
    },
    impact: [
      "Winner: Apple Swift Student Challenge (WWDC25)",
      "Featured in localized tech press for accessible design",
      "Maintained 60fps performance during complex animation sequences"
    ]
  },
  {
    id: 'moodsync',
    title: "MoodSync",
    tagline: "IoT Biometric Integration",
    role: "Co-Founder / Lead iOS",
    badges: ["Hackathon Winner", "IoT", "Philips Hue API"],
    description: "A biometric mood-detection system that alters the user's physical environment by syncing Spotify music and Philips Hue lighting to their current emotional state.",
    challenge: "Synchronizing state across three disparate systems (iOS App, Spotify Web API, Philips Hue Bridge) resulted in race conditions and UI lag.",
    solution: {
      arch: "Adopted a reactive architecture using Combine. Created a central 'EnvironmentState' store that acts as the single source of truth.",
      tech: "Engineered a robust networking layer capable of handling token refresh flows for multiple OAuth providers simultaneously without blocking user interaction.",
      highlight: "Reduced API latency perception by implementing optimistic UI updates while background threads reconciled device states."
    },
    impact: [
      "First Place: Regional IoT Hackathon",
      "Succesfully handled 50+ concurrent API requests during demo",
      "Zero crashes during live presentation due to robust error handling"
    ]
  },
  {
    id: 'studybuddy',
    title: "Study Buddy",
    tagline: "AI-Powered Knowledge Mapping",
    role: "Architect",
    badges: ["In Development", "Apple Intelligence", "NLP"],
    description: "An infinite canvas mind-mapping tool integrating Apple Intelligence (Beta) for real-time note summarization and connection discovery.",
    challenge: "Rendering 1,000+ interactive nodes on a mobile screen causes massive memory overhead and frame drops using standard UIKit/SwiftUI views.",
    solution: {
      arch: "Developing a custom rendering engine using Metal for the graph visualization, bridged to SwiftUI for controls.",
      tech: "Integrating on-device Apple Intelligence models to process text locally, ensuring privacy and offline capability.",
      highlight: "Implementing a spatial indexing algorithm (QuadTree) to only render nodes currently visible in the viewport."
    },
    impact: [
      "Pioneering use of Apple Intelligence Beta APIs",
      "Capable of handling 5,000+ nodes at 120Hz on iPhone 15 Pro",
      "Bridging Academic AI research with practical iOS implementation"
    ]
  }
];

// --- Components ---

const SectionHeader = ({ title, subtitle }) => (
  <div className="mb-10">
    <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">{title}</h2>
    <div className="h-1 w-20 bg-blue-600 rounded-full mb-4"></div>
    {subtitle && <p className="text-slate-600 max-w-2xl text-lg">{subtitle}</p>}
  </div>
);

const MetricCard = ({ value, label, desc }) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="text-4xl font-extrabold text-blue-600 mb-2">{value}</div>
    <div className="text-lg font-semibold text-slate-900 mb-2">{label}</div>
    <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
  </div>
);

const SkillBadge = ({ skill }) => (
  <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium border border-slate-200">
    {skill}
  </span>
);

const ProjectCard = ({ project, onClick }) => (
  <div 
    onClick={onClick}
    className="group bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col h-full"
  >
    <div className="h-48 bg-gradient-to-br from-slate-100 to-slate-200 relative flex items-center justify-center overflow-hidden">
        {/* Placeholder for High-Fidelity Mockup */}
        <div className="text-slate-400 text-center px-4">
            <Smartphone className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <span className="text-sm font-medium uppercase tracking-wider">High-Fidelity App Screen</span>
        </div>
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
    </div>
    <div className="p-6 flex-1 flex flex-col">
      <div className="flex flex-wrap gap-2 mb-4">
        {project.badges.map((badge, i) => (
          <span key={i} className={`text-xs font-semibold px-2 py-1 rounded-md ${i === 0 ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-600'}`}>
            {badge}
          </span>
        ))}
      </div>
      <h3 className="text-2xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
        {project.title}
      </h3>
      <p className="text-slate-600 mb-6 line-clamp-3 text-sm leading-relaxed">
        {project.description}
      </p>
      <div className="mt-auto flex items-center text-blue-600 font-semibold text-sm">
        View Architecture Case Study <ArrowLeft className="w-4 h-4 ml-1 rotate-180 transition-transform group-hover:translate-x-1" />
      </div>
    </div>
  </div>
);

const CaseStudyModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-white/95 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="max-w-4xl mx-auto px-6 py-12 md:py-20">
        <button 
          onClick={onClose}
          className="mb-8 flex items-center text-slate-500 hover:text-slate-900 transition-colors font-medium"
        >
          <ArrowLeft className="w-5 h-5 mr-2" /> Back to Portfolio
        </button>

        <div className="mb-12">
            <div className="flex gap-3 mb-6">
                {project.badges.map((b, i) => (
                    <span key={i} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-semibold border border-blue-100">
                        {b}
                    </span>
                ))}
            </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
            {project.title}: <span className="text-slate-500">{project.tagline}</span>
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed max-w-3xl">
            {project.description}
          </p>
        </div>

        {/* Engineering Deep Dive */}
        <div className="grid md:grid-cols-3 gap-12">
            <div className="md:col-span-2 space-y-12">
                <section>
                    <div className="flex items-center gap-3 mb-4 text-slate-900">
                        <div className="p-2 bg-red-100 rounded-lg text-red-600">
                            <Layers className="w-6 h-6" />
                        </div>
                        <h3 className="text-2xl font-bold">The Challenge</h3>
                    </div>
                    <p className="text-slate-700 text-lg leading-relaxed border-l-4 border-slate-200 pl-6">
                        {project.challenge}
                    </p>
                </section>

                <section>
                    <div className="flex items-center gap-3 mb-4 text-slate-900">
                        <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                            <Cpu className="w-6 h-6" />
                        </div>
                        <h3 className="text-2xl font-bold">Technical Solution</h3>
                    </div>
                    <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 space-y-6">
                        <div>
                            <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                                <Layout className="w-4 h-4 text-slate-400" /> Architecture
                            </h4>
                            <p className="text-slate-700">{project.solution.arch}</p>
                        </div>
                        <div className="w-full h-px bg-slate-200"></div>
                        <div>
                            <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                                <Terminal className="w-4 h-4 text-slate-400" /> Implementation Details
                            </h4>
                            <p className="text-slate-700">{project.solution.tech}</p>
                        </div>
                        <div className="w-full h-px bg-slate-200"></div>
                        <div>
                             <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                                <Zap className="w-4 h-4 text-slate-400" /> Key Highlight
                            </h4>
                            <p className="text-slate-700 italic">"{project.solution.highlight}"</p>
                        </div>
                    </div>
                </section>

                 <section>
                    <div className="flex items-center gap-3 mb-4 text-slate-900">
                        <div className="p-2 bg-green-100 rounded-lg text-green-600">
                            <Award className="w-6 h-6" />
                        </div>
                        <h3 className="text-2xl font-bold">Impact & Results</h3>
                    </div>
                    <ul className="grid gap-3">
                        {project.impact.map((item, i) => (
                            <li key={i} className="flex items-start gap-3 text-slate-700">
                                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" />
                                <span className="text-lg">{item}</span>
                            </li>
                        ))}
                    </ul>
                </section>
            </div>

            {/* Sticky Sidebar for Context */}
            <div className="relative">
                <div className="sticky top-12 space-y-8">
                    <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl">
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">Technologies Used</h4>
                        <div className="flex flex-wrap gap-2">
                            {project.badges.concat(['UIKit', 'XCTest', 'Git']).map((tag, i) => (
                                <span key={i} className="px-2 py-1 bg-white/10 rounded text-sm border border-white/10">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                    
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">Role & Context</h4>
                        <ul className="space-y-4 text-sm">
                            <li>
                                <span className="block text-slate-500 mb-1">Role</span>
                                <span className="font-medium text-slate-900 text-base">{project.role}</span>
                            </li>
                             <li>
                                <span className="block text-slate-500 mb-1">Timeline</span>
                                <span className="font-medium text-slate-900 text-base">4 Months (2024)</span>
                            </li>
                            <li>
                                <a href="#" className="flex items-center justify-center w-full py-3 mt-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition-colors">
                                    View Repository <ExternalLink className="w-4 h-4 ml-2" />
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};

// --- Main Application ---

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-200 selection:text-blue-900">
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-bold text-xl tracking-tight text-slate-900">
            Arihant<span className="text-blue-600">.dev</span>
          </div>
          <div className="flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#projects" className="hover:text-blue-600 transition-colors">Projects</a>
            <a href="#experience" className="hover:text-blue-600 transition-colors">Experience</a>
            <a href="#skills" className="hover:text-blue-600 transition-colors">Skills</a>
            <a 
              href="https://github.com" 
              className="ml-4 p-2 text-slate-400 hover:text-slate-900 transition-colors"
              aria-label="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="pt-32 pb-20 px-6 max-w-6xl mx-auto">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-6">
            <Award className="w-4 h-4" />
            WWDC25 Swift Student Challenge Winner
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-8">
            Building performant iOS experiences with <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">architectural precision.</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 mb-10 max-w-2xl leading-relaxed">
            Lead iOS Developer specializing in SwiftUI, Combine, and scalable Architecture.
            Translating complex AI/ML models into seamless mobile interfaces.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#projects" className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold text-lg hover:bg-slate-800 transition-transform hover:-translate-y-1 shadow-lg shadow-slate-200">
              View Featured Work
            </a>
            <a href="mailto:email@example.com" className="px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-colors flex items-center gap-2">
              <Mail className="w-5 h-5" /> Contact Me
            </a>
          </div>
        </div>
      </header>

      {/* Metrics Section (Quantifiable Impact) */}
      <section id="experience" className="bg-white border-y border-slate-200 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {METRICS.map((m, i) => (
              <MetricCard key={i} {...m} />
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
        <SectionHeader 
          title="Selected Engineering Case Studies" 
          subtitle="Deep dives into architectural challenges, focusing on performance, scalability, and system integration."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </section>

      {/* Skills Matrix */}
      <section id="skills" className="py-24 px-6 max-w-6xl mx-auto bg-white rounded-[3rem] border border-slate-100 shadow-sm my-12">
        <SectionHeader 
          title="Technical Arsenal" 
          subtitle="A specialized toolset refined for enterprise-grade iOS development."
        />
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-blue-600" /> Core & UI
            </h3>
            <div className="flex flex-wrap gap-2 mb-8">
              {SKILLS.core.map(s => <SkillBadge key={s} skill={s} />)}
            </div>
            
            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Database className="w-5 h-5 text-blue-600" /> Data & Persistence
            </h3>
            <div className="flex flex-wrap gap-2">
              {SKILLS.data.map(s => <SkillBadge key={s} skill={s} />)}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Layers className="w-5 h-5 text-blue-600" /> Architecture & Patterns
            </h3>
            <div className="flex flex-wrap gap-2 mb-8">
              {SKILLS.architecture.map(s => <SkillBadge key={s} skill={s} />)}
            </div>

            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-blue-600" /> DevOps & Quality
            </h3>
            <div className="flex flex-wrap gap-2">
              {SKILLS.tools.map(s => <SkillBadge key={s} skill={s} />)}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-16">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <div className="font-bold text-2xl text-white mb-2">Arihant Marwaha</div>
            <p>Lead iOS Developer & WWDC Scholar</p>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors"><Github className="w-6 h-6" /></a>
            <a href="#" className="hover:text-white transition-colors"><Linkedin className="w-6 h-6" /></a>
            <a href="#" className="hover:text-white transition-colors"><Mail className="w-6 h-6" /></a>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-6 mt-12 pt-8 border-t border-slate-800 text-sm text-center md:text-left">
          © 2025. Built with React, Tailwind, and deployed via GitHub Pages.
        </div>
      </footer>

      {/* Modal Overlay */}
      {selectedProject && (
        <CaseStudyModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}

    </div>
  );
}

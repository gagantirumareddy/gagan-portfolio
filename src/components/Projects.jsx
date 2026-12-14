import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Cpu,
  Eye,
  Github,
  Layers,
  Terminal,
  X,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { PROJECT_FILTERS, PROJECTS } from '../data/projects';

function HardwareVisualPreview({ project }) {
  return (
    <div className="bg-circuit-grid relative flex h-48 flex-col justify-between overflow-hidden rounded-2xl border border-[#B7FF4A]/25 bg-[#080A09] p-4 transition-transform duration-500 group-hover:scale-[1.02]">
      <div className="flex items-center justify-between font-mono text-[10px] text-[#B7FF4A]">
        <span>{project.visualPlaceholder.blueprintCode}</span>
        <span className="rounded border border-[#B7FF4A]/30 bg-[#B7FF4A]/10 px-2 py-0.5">
          HARDWARE
        </span>
      </div>

      {/* Engineering Schematic Placeholder Graphic */}
      <div className="my-auto flex flex-col items-center justify-center text-center">
        <div className="relative mb-2 flex h-12 w-12 items-center justify-center rounded-xl border border-[#B7FF4A]/40 bg-[#101410] text-[#B7FF4A]">
          <Cpu className="h-6 w-6" />
          <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-[#B7FF4A]" />
        </div>
        <p className="max-w-[260px] font-mono text-[10px] leading-relaxed text-[#858B83]">
          {project.visualPlaceholder.label}
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[10px] text-[#858B83]">
        <span>PCB // PROTOTYPE</span>
        <span>REV 1.0</span>
      </div>
    </div>
  );
}

function SoftwareVisualPreview({ project }) {
  return (
    <div className="relative flex h-48 flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-[#0b0f0c] transition-transform duration-500 group-hover:scale-[1.02]">
      {/* Browser Mockup Top Bar */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#101410] px-3.5 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#B7FF4A]/70" />
        </div>
        <span className="font-mono text-[10px] text-[#858B83]">
          {project.visualPlaceholder.blueprintCode}
        </span>
      </div>

      {/* Software UI Preview Placeholder */}
      <div className="flex flex-1 flex-col items-center justify-center p-4 text-center">
        <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#101410] text-[#B7FF4A]">
          <Terminal className="h-5 w-5" />
        </div>
        <p className="max-w-[260px] font-mono text-[10px] leading-relaxed text-[#858B83]">
          {project.visualPlaceholder.label}
        </p>
      </div>

      <div className="border-t border-white/10 bg-[#101410]/70 px-3.5 py-1.5 font-mono text-[10px] text-[#B7FF4A]">
        UI // SOFTWARE PREVIEW
      </div>
    </div>
  );
}

function ProjectVisual({ project, tall = false }) {
  const [imgError, setImgError] = useState(false);

  if (project.image && !imgError) {
    return (
      <div
        className={`relative overflow-hidden rounded-2xl border bg-[#080A09] ${
          tall ? 'h-56 sm:h-64' : 'h-48'
        } ${
          project.variant === 'hardware'
            ? 'border-[#B7FF4A]/25'
            : 'border-white/15'
        }`}
      >
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080A09]/85 via-transparent to-[#080A09]/35" />
        <div className="pointer-events-none absolute top-3 right-3 rounded border border-[#B7FF4A]/35 bg-[#080A09]/80 px-2 py-0.5 font-mono text-[10px] text-[#B7FF4A] backdrop-blur-sm">
          {project.variant === 'hardware' ? 'HARDWARE' : 'SOFTWARE'}
        </div>
        <div className="pointer-events-none absolute bottom-3 left-3 font-mono text-[10px] text-[#F5F5F0]/80">
          {project.visualPlaceholder.blueprintCode}
        </div>
      </div>
    );
  }

  return project.variant === 'hardware' ? (
    <HardwareVisualPreview project={project} />
  ) : (
    <SoftwareVisualPreview project={project} />
  );
}

function LiveWebsiteButton({ url, title, size = 'sm' }) {
  if (!url) return null;

  const sizeClasses =
    size === 'md'
      ? 'px-4 py-2 text-xs gap-2'
      : 'px-3 py-1.5 text-[11px] gap-1.5';

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${title} live website in a new tab`}
      className={`group/live inline-flex items-center rounded-full bg-[#B7FF4A] font-display font-bold tracking-wide text-[#080A09] shadow-neon transition-all duration-200 hover:-translate-y-0.5 hover:shadow-neon-strong ${sizeClasses}`}
    >
      <span>LIVE WEBSITE</span>
      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5" />
    </a>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All Projects');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeFilter === 'All Projects'
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterCategories.includes(activeFilter));

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          label="Project Showcase"
          title="Things I've Built"
          subtitle="From electronic circuits to software applications — ideas brought to life."
        />

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Project category filters"
          className="mb-10 flex flex-wrap gap-2"
        >
          {PROJECT_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-xl px-4 py-2 font-mono text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-[#B7FF4A] text-[#080A09] shadow-neon'
                    : 'border border-white/10 bg-[#101410]/80 text-[#858B83] hover:border-[#B7FF4A]/40 hover:text-[#F5F5F0]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className={`group flex flex-col justify-between rounded-3xl p-5 transition-all duration-300 hover:-translate-y-1.5 ${
                  project.variant === 'hardware'
                    ? 'glass-panel-neon hover:shadow-neon'
                    : 'glass-panel hover:border-[#B7FF4A]/40 hover:shadow-neon'
                }`}
              >
                <div>
                  <ProjectVisual project={project} />

                  <div className="mt-5 flex items-center justify-between font-mono text-[11px]">
                    <span className="text-[#B7FF4A]">PROJECT {project.number}</span>
                    <span className="text-[#858B83]">{project.category}</span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold text-[#F5F5F0] transition-colors group-hover:text-[#B7FF4A]">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#858B83]">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-[#080A09]/80 px-2.5 py-1 font-mono text-[10px] text-[#F5F5F0]/85"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="rounded-lg border border-white/10 bg-[#080A09]/80 px-2.5 py-1 font-mono text-[10px] text-[#B7FF4A]">
                        +{project.technologies.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-2 font-display text-xs font-semibold text-[#B7FF4A] transition-colors hover:underline"
                  >
                    <Eye className="h-4 w-4" />
                    <span>View Details</span>
                  </button>

                  <div className="flex flex-wrap items-center justify-end gap-2">
                    <LiveWebsiteButton url={project.liveUrl} title={project.title} />
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#080A09] text-[#858B83] transition-colors hover:border-[#B7FF4A]/40 hover:text-[#B7FF4A]"
                      >
                        <Github className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              className="glass-panel-neon max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs text-[#B7FF4A]">
                    PROJECT {selectedProject.number} // {selectedProject.category}
                  </span>
                  <h3
                    id="modal-project-title"
                    className="mt-1 font-display text-2xl font-bold text-[#F5F5F0]"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close project details"
                  onClick={() => setSelectedProject(null)}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#080A09] text-[#858B83] hover:border-[#B7FF4A]/40 hover:text-[#F5F5F0]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5">
                <ProjectVisual project={selectedProject} tall />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#F5F5F0]/90 sm:text-base">
                {selectedProject.description}
              </p>

              {/* Technologies / Components */}
              <div className="mt-6">
                <h4 className="mb-2.5 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#B7FF4A]">
                  <Layers className="h-3.5 w-3.5" />
                  <span>
                    {selectedProject.variant === 'hardware'
                      ? 'Components & Hardware Stack'
                      : 'Technology Stack'}
                  </span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-xl border border-white/10 bg-[#080A09] px-3 py-1.5 font-mono text-xs text-[#F5F5F0]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Implemented Features */}
              {selectedProject.implementedFeatures.length > 0 && (
                <div className="mt-6">
                  <h4 className="mb-2.5 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#B7FF4A]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Implemented Scope</span>
                  </h4>
                  <ul className="space-y-2 text-sm text-[#858B83]">
                    {selectedProject.implementedFeatures.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B7FF4A]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Planned Features */}
              {selectedProject.plannedFeatures.length > 0 && (
                <div className="mt-5">
                  <h4 className="mb-2.5 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#858B83]">
                    <Clock className="h-3.5 w-3.5" />
                    <span>Planned / Future Enhancements</span>
                  </h4>
                  <ul className="space-y-2 text-sm text-[#858B83]">
                    {selectedProject.plannedFeatures.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white/30" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#B7FF4A]/40 bg-[#B7FF4A]/10 px-4 py-2 font-mono text-xs font-medium text-[#B7FF4A] transition-colors hover:bg-[#B7FF4A] hover:text-[#080A09]"
                  >
                    <Github className="h-4 w-4" />
                    <span>View GitHub Profile</span>
                  </a>
                )}
                <LiveWebsiteButton
                  url={selectedProject.liveUrl}
                  title={selectedProject.title}
                  size="md"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

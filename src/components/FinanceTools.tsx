import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import type { ProjectItem } from '../data/portfolioData';

const Panel: React.FC<{
  project: ProjectItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
}> = ({ project, index, total, progress }) => {
  const reduce = useReducedMotion();
  const last = index === total - 1;
  // The stack is measured on its container: each step is one panel sliding over the previous one.
  const step = 1 / (total - 1);
  const covered = [index * step, (index + 1) * step];
  const scale = useTransform(progress, covered, [1, reduce || last ? 1 : 0.93]);
  const shade = useTransform(progress, covered, [0, reduce || last ? 0 : 0.55]);
  const shotScale = useTransform(progress, [(index - 1) * step, index * step], [reduce || index === 0 ? 1 : 1.18, 1]);

  const [name, descriptor] = project.title.split(' - ');

  return (
    <article className="k-panel-slot">
      <motion.div className="k-panel" style={{ scale }}>
        <div className="k-panel-copy">
          <h3>{name}</h3>
          <p className="k-panel-kind">{descriptor ?? project.headline}</p>
          <p className="k-panel-desc">{project.description}</p>
          {project.pipeline && (
            <p className="k-panel-flow">
              <span>{project.pipeline.input}</span>
              <ArrowRight aria-label="becomes" />
              <span>{project.pipeline.output}</span>
            </p>
          )}
          <p className="k-panel-stack">Built with {project.tags.join(', ')}.</p>
          <div className="k-actions">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="k-btn k-btn-amber">
                <span>Open {name.length < 16 ? name : 'the app'}</span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            )}
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="k-btn k-btn-line">
              <Github aria-hidden="true" />
              <span>GitHub</span>
            </a>
          </div>
          {project.disclaimer && <p className="k-note">{project.disclaimer}</p>}
        </div>
        <div className="k-panel-side">
          <div className="k-panel-shot">
            <motion.img
              src={project.imagePreview}
              alt={`${name} interface`}
              width={1917}
              height={930}
              loading="lazy"
              style={{ scale: shotScale }}
            />
          </div>
          <ul className="k-panel-features">
            {project.features.map((feature) => {
              const [title, text] = feature.split(': ');
              return (
                <li key={feature}>
                  <strong>{title}</strong>
                  <span>{text}</span>
                </li>
              );
            })}
          </ul>
        </div>
        <motion.div className="k-panel-shade" aria-hidden="true" style={{ opacity: shade }} />
      </motion.div>
    </article>
  );
};

export const FinanceTools: React.FC = () => {
  const { projects } = PORTFOLIO_DATA;
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ['start 80px', 'end end'] });
  return (
    <section id="projects" className="k-site k-green k-section">
      <div className="k-wrap">
        <header className="k-split-head">
          <h2 className="k-h2 k-h2-xl">Research tools I built with AI</h2>
          <p className="k-lede">
            Four tools for the slow parts of equity research: reading earnings calls, checking 400-page IPO
            filings, working out option payoffs, and sorting the morning news.
          </p>
        </header>
        <div ref={stackRef} className="k-panels">
          {projects.map((project, i) => (
            <Panel key={project.id} project={project} index={i} total={projects.length} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
};

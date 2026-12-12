'use client';

import type { Project } from '@/lib/portfolio-data';
import { cn } from '@/lib/utils';

type ProjectCardProps = {
  project: Project;
  onClick: (project: Project) => void;
  size?: 'featured' | 'compact';
};

export function ProjectCard({ project, onClick, size = 'featured' }: ProjectCardProps) {
  const outcomes = project.outcomes ?? [];
  return (
    <article className={cn('card', size === 'compact' && 'card-compact')}>
      <button
        className={cn('media project-media', project.variant)}
        onClick={() => onClick(project)}
        type="button"
      >
        {project.image ? (
          <img src={project.image} alt={`${project.title} preview`} loading="lazy" />
        ) : null}

        <span className="pill">
          <b>{project.title}</b>
          <em> • {project.category}</em>
        </span>
      </button>

      {outcomes.length > 0 ? (
        <div className="outcome-chips" aria-label="Outcomes">
          {outcomes.map((outcome) => (
            <span className="outcome-chip" key={outcome}>{outcome}</span>
          ))}
        </div>
      ) : null}

      <p className="caption">{project.description}</p>
    </article>
  );
}

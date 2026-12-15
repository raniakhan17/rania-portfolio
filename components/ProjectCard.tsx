'use client';

import type { Project } from '@/lib/portfolio-data';
import { cn } from '@/lib/utils';
import { hoverLabel } from '@/lib/hover-labels';

type ProjectCardProps = {
  project: Project;
  onClick: (project: Project) => void;
  size?: 'featured' | 'compact';
};

export function ProjectCard({ project, onClick, size = 'featured' }: ProjectCardProps) {
  return (
    <article className={cn('card', size === 'compact' && 'card-compact')} data-hover-label={hoverLabel(project.title)}>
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

      <p className="caption">{project.description}</p>
    </article>
  );
}

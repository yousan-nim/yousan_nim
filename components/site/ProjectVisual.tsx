type ProjectVisualProps = {
  title: string;
  visual: string;
  className?: string;
};

export function ProjectVisual({ title, visual, className = "" }: ProjectVisualProps) {
  return (
    <div className={`project-visual visual-${visual} ${className}`.trim()} role="img" aria-label={`${title} abstract project preview`}>
      <div className="visual-dots" aria-hidden="true"><i /><i /><i /></div>
      <div className="visual-shapes" aria-hidden="true"><i /><i /><i /></div>
    </div>
  );
}

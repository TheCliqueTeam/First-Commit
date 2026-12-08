type ProjectPreviewProps = { name: string; url: string };

export default function ProjectPreview({ name, url }: ProjectPreviewProps) {
  return (
    <div className="project-preview" aria-hidden="true">
      <iframe
        src={url}
        title={'Live preview of ' + name}
        loading="lazy"
        tabIndex={-1}
        referrerPolicy="no-referrer"
        sandbox="allow-scripts allow-same-origin"
      />
    </div>
  );
}

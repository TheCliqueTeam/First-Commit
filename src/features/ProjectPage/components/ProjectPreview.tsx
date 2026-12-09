type ProjectPreviewProps = {
  name: string;
  image: string | null;
};

export default function ProjectPreview({ name, image }: ProjectPreviewProps) {
  return (
    <div className="project-preview" aria-label={`Preview for ${name}`}>
      {image ? (
        <img src={image} alt={`${name} project preview`} loading="lazy" className="project-preview-img"/>
      ) : (
        <div className="project-preview-no-image" aria-label="No project preview available">
          <span>No Preview Available</span>
        </div>
      )}
    </div>
  );
}

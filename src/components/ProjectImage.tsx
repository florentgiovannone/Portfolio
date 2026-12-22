import { ProjectImage as ProjectImageType } from "../data/site";

type Props = {
  image: ProjectImageType;
  eager?: boolean;
};

function ProjectImage({ image, eager = false }: Props) {
  return (
    <picture>
      <source
        type="image/webp"
        srcSet={`${image.webp800} 800w, ${image.webp1400} 1400w`}
        sizes="(min-width: 1024px) 520px, calc(100vw - 40px)"
      />
      <img
        src={image.fallback}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
    </picture>
  );
}

export default ProjectImage;

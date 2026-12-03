"use client";
import Image from "next/image";
import { useState } from "react";
import type { ProjectImage } from "@/app/data/project";
export function ProjectScreenshot({ image }: { image: ProjectImage }) {
  const [failedSource, setFailedSource] = useState<string>();
  const visible = image.src && failedSource !== image.src;
  return <figure className={image.height > image.width ? "project-shot portrait" : "project-shot"}>
    <div className="screenshot-frame" style={{ aspectRatio: `${image.width} / ${image.height}` }}>
      {visible ? <Image src={image.src!} alt={image.alt} width={image.width} height={image.height} sizes="(max-width: 768px) 90vw, 80vw" onError={() => setFailedSource(image.src)} /> :
        <div className="screenshot-placeholder" role="img" aria-label={`${image.alt} - preview ${image.src ? "unavailable" : "pending"}`}><span className="meta">{image.src ? "Preview unavailable" : "Project screenshot"}</span><span>{image.src ? "Image could not be loaded." : "Preview coming soon."}</span><span className="meta">{image.height > image.width ? "Mobile" : "Desktop"} / Original proportions</span></div>}
    </div><figcaption className="meta">{image.caption}</figcaption>
  </figure>;
}
export default function ProjectGallery({ images }: { images: ProjectImage[] }) {
  return <div className="project-gallery">{images.map(image => <ProjectScreenshot key={image.file} image={image} />)}</div>;
}

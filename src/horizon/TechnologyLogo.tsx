type TechnologyLogoProps = {
  src: string;
  alt: string;
  size?: number;
};

export function TechnologyLogo({ src, alt, size = 18 }: TechnologyLogoProps) {
  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      loading="lazy"
      aria-hidden="true"
    />
  );
}

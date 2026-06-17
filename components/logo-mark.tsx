import Image from "next/image";

type LogoMarkProps = {
  className?: string;
  size?: number;
  priority?: boolean;
};

/** Биврёст mark — three interlocking golden triangles on transparent background. */
export function LogoMark({
  className,
  size = 32,
  priority = false,
}: LogoMarkProps) {
  return (
    <Image
      src="/logo-mark.png"
      alt=""
      width={size}
      height={size}
      priority={priority}
      aria-hidden
      className={className}
    />
  );
}

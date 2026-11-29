import Image from "next/image";
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

type AssetKind = "star" | "backpack" | "book" | "pencil" | "paper-plane" | "bus";

const assetPaths: Record<AssetKind, string> = {
  star: "/images/decorations/star.png",
  backpack: "/images/decorations/backpack.png",
  book: "/images/decorations/book.png",
  pencil: "/images/decorations/pencil.png",
  "paper-plane": "/images/decorations/paper-plane.png",
  bus: "/images/services/school-bus.png",
};

interface DecorativeAssetProps {
  kind: AssetKind;
  className?: string;
  size?: number;
  rotation?: number;
  delay?: number;
}

export function DecorativeAsset({
  kind,
  className,
  size = 90,
  rotation = 0,
  delay = 0,
}: DecorativeAssetProps) {
  const style = {
    "--decor-size": `${size}px`,
    "--decor-rotation": `${rotation}deg`,
    "--decor-delay": `${delay}s`,
  } as CSSProperties;

  return (
    <span className={cn("decorative-asset [position:absolute] [display:block] [width:var(--decor-size)] [height:var(--decor-size)] [transform:rotate(var(--decor-rotation))] [animation:gentle-float_5s_ease-in-out_var(--decor-delay)_infinite] [z-index:4] [&_img]:[object-fit:contain] motion-reduce:[animation:none]", className)} style={style} aria-hidden="true">
      <Image src={assetPaths[kind]} alt="" fill sizes={`${size}px`} />
    </span>
  );
}

export function DoodleRays({ className, color = "orange" }: { className?: string; color?: "orange" | "lime" }) {
  return <span className={cn("doodle-rays [position:absolute] [width:58px] [height:52px] [color:var(--color-brand-orange)] [&_i]:[position:absolute] [&_i]:[width:7px] [&_i]:[height:30px] [&_i]:[border-radius:20px] [&_i]:[background:currentColor] [&_i]:[transform:rotate(-34deg)] [&_i:nth-child(2)]:[left:22px] [&_i:nth-child(2)]:[top:15px] [&_i:nth-child(2)]:[transform:rotate(-5deg)] [&_i:nth-child(3)]:[left:42px] [&_i:nth-child(3)]:[top:27px] [&_i:nth-child(3)]:[height:26px] [&_i:nth-child(3)]:[transform:rotate(28deg)]", color === "lime" && "text-[#a8ca16]", className)} aria-hidden="true"><i /><i /><i /></span>;
}

export function Sparkles({ className }: { className?: string }) {
  return <span className={cn("decor-sparkles [position:absolute] [color:var(--color-brand-orange)] [font:800_24px_var(--font-fredoka)] [letter-spacing:8px] [z-index:4] [&_i]:[color:#a9cc1c] [&_i]:[font-style:normal]", className)} aria-hidden="true">✦ <i>★</i> ✦</span>;
}

export function Confetti({ className }: { className?: string }) {
  return <span className={cn("decor-confetti [position:absolute] [color:var(--color-brand-orange)] [font:800_24px_var(--font-fredoka)] [letter-spacing:8px] [z-index:4] [color:#6a9fbd] [font-size:15px]", className)} aria-hidden="true">● ▲ ✦ ● ▲</span>;
}

export function DecorativeCloud({ className }: { className?: string }) {
  return <span className={cn("decorative-cloud [position:absolute] [width:92px] [height:30px] [border-radius:60px] [background:#fff] [box-shadow:28px_5px_0_5px_#fff] [opacity:.82]", className)} aria-hidden="true" />;
}

export function OrganicBlob({ className }: { className?: string }) {
  return <span className={cn("organic-blob [position:absolute] [display:block] [border-radius:58%_42%_61%_39%_/_43%_62%_38%_57%]", className)} aria-hidden="true" />;
}

export function HandDrawnArrow({ className }: { className?: string }) {
  return (
    <svg className={cn("hand-arrow [position:absolute] [color:var(--color-brand-orange)] [width:145px]", className)} viewBox="0 0 150 70" aria-hidden="true">
      <path d="M5 50c38 10 79 5 124-28m-21-4 22 4-10 19" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function DottedPath({ className }: { className?: string }) {
  return (
    <svg className={cn("dotted-path [position:absolute] [color:#f39a4a]", className)} viewBox="0 0 900 190" preserveAspectRatio="none" aria-hidden="true">
      <path d="M20 120C150 10 235 180 360 88s205-43 290 27 147 26 230-52" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeDasharray="3 15" />
    </svg>
  );
}

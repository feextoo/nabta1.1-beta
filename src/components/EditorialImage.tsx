import { useState } from 'react';
import { Sprout } from 'lucide-react';

interface EditorialImageProps {
  src?: string;
  alt: string;
  className?: string;
  aspectClass?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center gap-3 overflow-hidden bg-gradient-to-br from-[#ECE9DF] via-[#E4E7DE] to-[#D9E0D6] text-[#2F4736] ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sprout className="h-9 w-9 opacity-70" strokeWidth={1.5} />
        <span className="max-w-[75%] text-center text-xs font-medium text-[#3C4B40]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#ECE9DF] ${aspectClass} ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
      />
    </div>
  );
}

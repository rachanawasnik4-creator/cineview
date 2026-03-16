import { X } from "lucide-react";
import { useEffect } from "react";

interface TrailerModalProps {
  videoKey: string;
  onClose: () => void;
}

const TrailerModal = ({ videoKey, onClose }: TrailerModalProps) => {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEsc);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="modal-backdrop animate-fade-in" onClick={onClose}>
      <div
        className="relative w-[90vw] max-w-4xl aspect-video animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 text-foreground hover:text-primary transition-colors"
        >
          <X size={28} />
        </button>
        <iframe
          src={`https://www.youtube.com/embed/${videoKey}?autoplay=1&rel=0`}
          title="Trailer"
          allow="autoplay; encrypted-media"
          allowFullScreen
          className="w-full h-full rounded-sm"
        />
      </div>
    </div>
  );
};

export default TrailerModal;

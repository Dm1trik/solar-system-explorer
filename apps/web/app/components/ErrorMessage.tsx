import { CircleAlert, X } from "lucide-react";

type Props = {
  message: string;
  onClose: () => void;
};

export default function ErrorMessage({ message, onClose }: Props) {
  return (
    <div
      className="bg-red-950/90 border border-red-800 rounded-lg p-4 flex items-center gap-3"
      role="alert"
    >
      <CircleAlert className="text-red-200" />
      <p className="text-red-200">{message}</p>
      <button
        type="button"
        className="cursor-pointer shrink-0 text-red-200 hover:text-white transition-colors"
        aria-label="Dismiss error"
        onClick={onClose}
      >
        <X className="size-5" />
      </button>
    </div>
  );
}

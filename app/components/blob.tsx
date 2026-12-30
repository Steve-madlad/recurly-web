import { cn } from "@/utils";

type BlobProps = {
  className?: string;
};

export function Blob({ className = "" }: BlobProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute -z-10 size-75 bg-blob-default rounded-[40%_60%_70%_30%/40%_50%_50%_60%]",
        className,
      )}
    />
  );
}

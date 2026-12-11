import { Construction } from "lucide-react";

interface PlaceholderPageProps {
  title: string;
  description: string;
}

export default function PlaceholderPage({
  title,
  description,
}: PlaceholderPageProps) {
  return (
    <div className="flex min-h-full items-center justify-center p-6">
      <div className="max-w-md text-center">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-sky-400/20 bg-sky-400/10">
          <Construction className="text-sky-400" size={28} />
        </div>

        <p className="mb-2 text-xs tracking-[0.25em] text-sky-400">
          MODULE INITIALIZING
        </p>

        <h1 className="text-2xl font-semibold text-white">{title}</h1>

        <p className="mt-3 text-sm leading-6 text-slate-400">
          {description}
        </p>
      </div>
    </div>
  );
}
import { Wordmark } from "@/components/wordmark";

export function PublicFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-muted/30">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <Wordmark showSubtitle={false} />
        <p className="text-sm text-muted-foreground">
          Sistem Informasi Pariwisata Kabupaten Garut · Dinas Pariwisata Garut
        </p>
      </div>
    </footer>
  );
}

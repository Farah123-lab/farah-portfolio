import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-amber">Error 404</p>
        <h1 className="mt-6 text-5xl font-semibold tracking-tight sm:text-7xl">
          This field is <span className="font-serif font-normal italic text-amber-soft">empty</span>.
        </h1>
        <p className="mx-auto mt-6 max-w-md text-muted">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <div className="mt-10 flex justify-center">
          <Button href="/">Back to home</Button>
        </div>
      </div>
    </main>
  );
}

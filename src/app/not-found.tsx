import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-ink px-6 text-center text-white">
      <div>
        <p className="h-display text-[9rem] leading-none text-brand sm:text-[12rem]">404</p>
        <h1 className="h-display text-4xl">Page not found</h1>
        <p className="mx-auto mt-4 max-w-md text-white/60">The page you are looking for doesn’t exist or has been moved.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">Back to Home</Link>
          <Link href="/contact" className="btn-outline text-white">Contact Us</Link>
        </div>
      </div>
    </main>
  );
}

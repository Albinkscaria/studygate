import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-bg flex flex-col items-center justify-center text-center px-6">
      <p className="font-satoshi text-xs tracking-[0.25em] uppercase text-dusty-taupe mb-4">404</p>
      <h1 className="font-clash font-bold text-6xl text-dust-grey mb-4">
        Lost in Transit.
      </h1>
      <p className="font-satoshi text-stone-brown mb-8 max-w-sm">
        This page doesn&apos;t exist — but your future in Germany does.
      </p>
      <Link
        href="/"
        className="font-satoshi text-sm px-6 py-3 bg-dusty-taupe text-bg rounded-sm hover:bg-dust-grey transition-colors"
      >
        Back to Home →
      </Link>
    </div>
  );
}

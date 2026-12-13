import Link from "next/link";

export default function NotFound() {
  return (
    <section className="tech-grid grid min-h-[70vh] place-items-center bg-offwhite px-5 pt-24 text-center">
      <div>
        <p className="font-mono text-sm text-terra">404 · LAYER NOT FOUND</p>
        <h1 className="mt-3 text-4xl font-extrabold text-navy">This page isn&apos;t part of the build-up.</h1>
        <Link href="/" className="mt-8 inline-block rounded-full bg-navy px-6 py-3 font-semibold text-white">Back to home</Link>
      </div>
    </section>
  );
}

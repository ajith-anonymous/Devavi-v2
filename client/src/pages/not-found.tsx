import { Link } from 'wouter';
import Nav from '@/v2/nav';

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main-content" className="min-h-[100svh] flex flex-col justify-end wrap pb-16 bg-ink text-paper">
        <p className="label text-paper/60">Error 404</p>
        <h1 className="display-xxl font-display mt-4">
          Lost <span className="serif-i text-blue-soft">traffic.</span>
        </h1>
        <p className="mt-6 max-w-md text-lg text-paper/70">This page doesn’t exist. Unlike wasted ad spend, this one costs you nothing.</p>
        <Link href="/" className="mt-10 inline-flex w-fit items-center gap-3 rounded-full bg-blue px-7 py-4 font-medium text-white">
          Back to home ↗
        </Link>
      </main>
    </>
  );
}

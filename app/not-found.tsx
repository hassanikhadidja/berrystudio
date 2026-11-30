import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[640px] px-[18px] py-20 text-center">
      <p className="mb-3 text-xs font-bold tracking-[0.14em] text-berry-text uppercase">404</p>
      <h1 className="mb-4 text-[clamp(32px,6vw,48px)]">
        Page <span className="text-berry-text">not found</span>
      </h1>
      <p className="mb-6 text-mut">This page is not on the map.</p>
      <Link href="/" className="btn">
        Back to home
      </Link>
    </div>
  );
}

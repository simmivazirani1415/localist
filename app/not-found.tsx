import Link from "next/link";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[52vh] max-w-prose flex-col justify-center py-20">
      <p className="eyebrow">404</p>
      <h1 className="mt-6 text-display-md">That page isn&rsquo;t part of the loop.</h1>
      <p className="mt-5 text-[15px] leading-relaxed text-ink-70">
        The link is wrong or the page has moved. The six products and the rest of the site are still where you left
        them.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Link href="/" className="btn-primary">
          Back to the homepage
        </Link>
        <Link href="/products" className="btn-secondary">
          See the products
        </Link>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";

const exploreLinks = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "/shop" },
  { name: "About us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const supportLinks = [
  { name: "Shopping & delivery", href: "/contact" },
  { name: "Returns & refunds", href: "/contact" },
  { name: "FAQs", href: "/contact" },
];

function Footer() {
  return (
    <footer className="mx-auto w-full max-w-360 px-4 pb-6 sm:px-6 lg:px-8">
      <section className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-[0_4px_24px_rgba(15,23,42,0.07)]">
        <section className="grid gap-10 px-6 py-9 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.2fr_1fr] lg:gap-8 lg:px-10 lg:py-11">
          <section className="max-w-xs">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image src="/assets/pictures/shop-mark.svg" alt="SHOP logo" width={48} height={48} />
              <span className="text-xl font-extrabold tracking-[0.16em] text-slate-900">SHOP</span>
            </Link>
            <p className="mt-4 text-sm leading-6 text-gray-500">
              Discover products you love, enjoy a simple shopping experience, and find something special every day.
            </p>
          </section>

          <nav>
            <h2 className="mb-4 text-sm font-bold text-slate-900">Explore</h2>
            <ul className="space-y-3">
              {exploreLinks.map((item) => (
                <li key={item.href + item.name}>
                  <Link href={item.href} className="text-sm text-gray-500 transition hover:text-blue-600">{item.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav>
            <h2 className="mb-4 text-sm font-bold text-slate-900">Customer support</h2>
            <ul className="space-y-3">
              {supportLinks.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-sm text-gray-500 transition hover:text-blue-600">{item.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <section>
            <h2 className="mb-4 text-sm font-bold text-slate-900">Need help?</h2>
            <p className="text-sm leading-6 text-gray-500">Our team is here to help with your order or any questions.</p>
            <Link href="/contact" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-blue-800">
              Get in touch <span>→</span>
            </Link>
          </section>
        </section>

        <section className="mx-6 border-t border-gray-100 sm:mx-8 lg:mx-10" />
        <section className="flex flex-col gap-2 px-6 py-5 text-xs text-gray-400 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <p>© {new Date().getFullYear()} SHOP. All rights reserved.</p>
        </section>
      </section>
    </footer>
  );
}

export default Footer;

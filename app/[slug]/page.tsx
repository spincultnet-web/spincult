import { notFound } from "next/navigation";
import Link from "next/link";
const email = process.env.CONTACT_EMAIL;
const pages = [
  {
    slug: "about",
    title: "About",
    description:
      "SPINCULT is a free collection of spinning wheels for everyday decisions and games.",
    content: (
      <>
        <h2>Everything is a wheel.</h2>
        <p>
          We turned coins, dice and even dinner ideas into wheels. Each section
          has the same chance of landing under the pointer. Repeated choices get
          a chance for each appearance.
        </p>
        <h2>Make it yours</h2>
        <p>
          Star a wheel to find it faster, or{" "}
          <Link href="/app/custom-wheel">create one from your own list</Link>.
          You can play without signing up.
        </p>
      </>
    ),
  },
  {
    slug: "contact",
    title: "Contact",
    description: "Send feedback, report a problem or suggest a new wheel.",
    content: (
      <>
        <h2>Get in touch</h2>
        {email ? (
          <a href={"mailto:" + email}>{email}</a>
        ) : (
          <p>Our contact address is being set up.</p>
        )}
        <h2>Reporting a problem</h2>
        <p>
          Include the wheel name, your browser and what happened. Leave out
          personal details, private choices and shared links.
        </p>
      </>
    ),
  },
  {
    slug: "privacy",
    title: "Privacy",
    description:
      "How SPINCULT handles your choices, saved wheels and usage preferences.",
    content: (
      <>
        <h2>On this device</h2>
        <p>
          Your favorites, saved wheels, sound and analytics preferences use
          browser storage. Clear site data to erase them. Anyone using the same
          browser profile may see them.
        </p>
        <h2>Sharing</h2>
        <p>
          Shared links contain your wheel in the part after the # sign. Anyone
          with a copy can read it, even after you delete a saved wheel. Avoid
          sensitive information.
        </p>
        <h2>Visits and measurement</h2>
        <p>
          Our hosting provider Vercel processes ordinary requests such as your
          IP address and page path to deliver the site. Where enabled, optional
          Vercel Analytics and Google Analytics measure visits and wheel use
          after you agree. Google may store cookies. You can turn measurement
          off in the footer and clear existing cookies in your browser.
        </p>
        <p>
          <Link href="/contact">Contact us</Link> with questions.
        </p>
      </>
    ),
  },
  {
    slug: "terms",
    title: "Terms",
    description:
      "SPINCULT provides free random choices for casual use and entertainment.",
    content: (
      <>
        <h2>Use your judgment</h2>
        <p>
          You are responsible for your choices. Avoid relying on these tools for
          high-stakes decisions, betting or draws that require independently
          audited results.
        </p>
        <h2>Shared wheels</h2>
        <p>
          Only share material you have permission to distribute. Keep a separate
          copy of anything important. Browser storage can be lost when you
          change devices or clear data.
        </p>
      </>
    ),
  },
];
export const dynamicParams = false;
export function generateStaticParams() {
  return pages.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
async function resolve({ params }: Props) {
  const { slug } = await params;
  return pages.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const { title, description, slug } = await resolve(props);
  return { title, description, alternates: { canonical: "/" + slug } };
}
export default async function Page(props: Props) {
  const p = await resolve(props);
  return (
    <main className="guide">
      <Link href="/">← SPINCULT</Link>
      <h1>{p.title}</h1>
      <p>{p.description}</p>
      {p.content}
    </main>
  );
}

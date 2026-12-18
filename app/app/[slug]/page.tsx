import { notFound } from "next/navigation";
import { tools } from "../../catalog";
import Play from "../Play";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return tools.map(({ slug }) => ({ slug }));
}
async function resolve({ params }: Props) {
  const { slug } = await params;
  return tools.find((t) => t.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const tool = await resolve(props);
  return {
    title: tool.pageTitle,
    description: tool.description,
    alternates: { canonical: "/app/" + tool.slug },
  };
}
export default async function Page(props: Props) {
  const tool = await resolve(props);
  const fullWidth = ["roulette-wheel", "country-wheel"].includes(tool.slug);
  return (
    <>
      <section className={fullWidth ? "stage" : "stage with-rail"}>
        <h1>
          <span aria-hidden>{tool.icon}</span> {tool.name}{" "}
          <span aria-hidden>{tool.icon}</span>
        </h1>
        <Play key={tool.slug} tool={tool} />
      </section>
      <article className="guide">
        <p>{tool.description}</p>
        <h2>{tool.guideHeading}</h2>
        <p>
          {tool.how} You can also press Space when the focus is outside the
          controls.
        </p>
        <h2>When to use it</h2>
        <p>{tool.use}</p>
        <h2>Frequently asked questions</h2>
        <details>
          <summary>{tool.question}</summary>
          <p>{tool.answer}</p>
          {tool.slug === "country-wheel" && (
            <p>
              Adapted from{" "}
              <a href="https://github.com/mledoze/countries">World Countries</a>
              . <a href="/countries.json">Download the data</a> under the{" "}
              <a href="https://opendatacommons.org/licenses/odbl/1-0/">ODbL</a>.
              Flags by <a href="/flag-license.txt">flag-icons</a>.
            </p>
          )}
        </details>
        {tool.extraFaq?.map(({ question, answer }) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
        <details>
          <summary>Is there a spin limit?</summary>
          <p>Spin as often as you like. No account is needed.</p>
        </details>
      </article>
    </>
  );
}

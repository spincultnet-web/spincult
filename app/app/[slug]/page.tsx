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
    title: tool.name,
    description: tool.description,
    alternates: { canonical: "/app/" + tool.slug },
  };
}
export default async function Page(props: Props) {
  const tool = await resolve(props);
  return (
    <>
      <section className="stage">
        <h1>
          <span aria-hidden>{tool.icon}</span> {tool.name}{" "}
          <span aria-hidden>{tool.icon}</span>
        </h1>
        <Play key={tool.slug} tool={tool} />
      </section>
      <article className="guide">
        <p>{tool.description}</p>
        <h2>How to play</h2>
        <p>
          {tool.how} Tap the wheel or its button. With focus outside the
          controls, press Space to spin.
        </p>
        <h2>When to use it</h2>
        <p>{tool.use}</p>
        <h2>Frequently asked questions</h2>
        <details>
          <summary>{tool.question}</summary>
          <p>{tool.answer}</p>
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

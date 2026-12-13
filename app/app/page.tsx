export const metadata = {
  title: "Choose a wheel",
  alternates: { canonical: "/app" },
};
export default function Welcome() {
  return (
    <section className="welcome">
      <h1>SPINCULT</h1>
      <p>Everything is a wheel.</p>
      <div className="mark" aria-hidden />
      <h2>
        <span>←</span> Select a wheel to get started.
      </h2>
    </section>
  );
}

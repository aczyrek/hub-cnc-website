import { Container } from './Container';
export function PageIntro({ title, lead }: { title: string; lead: string }) {
  return (
    <section className="bg-surface-alt py-16 sm:py-24">
      <Container>
        <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-balance sm:text-5xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted">{lead}</p>
      </Container>
    </section>
  );
}

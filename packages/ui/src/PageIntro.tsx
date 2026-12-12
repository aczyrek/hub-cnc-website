import { Container } from './Container';
export function PageIntro({
  title,
  lead,
  variant = 'service',
}: {
  title: string;
  lead: string;
  variant?: 'service' | 'home';
}) {
  return (
    <section className="bg-surface-subtle py-8 sm:py-20">
      <Container>
        <h1
          className={`max-w-3xl text-title-mobile font-bold leading-mobile tracking-title text-balance ${variant === 'home' ? 'sm:text-display' : 'sm:text-title'} sm:leading-title`}
        >
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lead text-text-secondary">{lead}</p>
      </Container>
    </section>
  );
}

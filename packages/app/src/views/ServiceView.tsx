import type { Service } from '@hub-cnc/content';
import { PageIntro, Section } from '@hub-cnc/ui';
export function ServiceView({ service }: { service: Service }) {
  return (
    <>
      <PageIntro title={service.title} lead={service.lead} />
      {service.sections.map(({ id, title, text }) => (
        <Section key={id} id={id} title={title}>
          <p>{text}</p>
        </Section>
      ))}
    </>
  );
}

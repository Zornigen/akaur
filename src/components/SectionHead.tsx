import { useT, type L } from "@/i18n";

export function SectionHead({ n, title }: { n: string; title: L }) {
  const t = useT();

  return (
    <div className="secno" data-reveal>
      <span className="secno__n">{n}</span>
      <span className="secno__t">{t(title)}</span>
    </div>
  );
}

import { Button } from '@/components/Button';
import { notFound as copy } from '@/content/meta';

export default function NotFound() {
  return (
    <div className="frame page-top section">
      <h1 className="t-page-title" style={{ marginBottom: 32 }}>
        {copy.title}
      </h1>
      <Button href={copy.cta.href}>{copy.cta.label}</Button>
    </div>
  );
}

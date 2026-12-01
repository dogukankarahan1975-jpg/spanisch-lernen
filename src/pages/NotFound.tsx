import { paths } from '../router';
import { Button, Page, TopBar } from '../ui/kit';

export function NotFound() {
  return (
    <>
      <TopBar title="Seite nicht gefunden" back={paths.home()} backLabel="Startseite" home={false} />
      <Page>
        <h1 className="mb-3 text-2xl font-bold">Diese Seite gibt es nicht</h1>
        <p className="mb-6 text-ink-soft">Die Seite gibt es nicht oder nicht mehr. Auf der Startseite geht es weiter.</p>
        <Button to={paths.home()} icon="home">
          Zur Startseite
        </Button>
      </Page>
    </>
  );
}

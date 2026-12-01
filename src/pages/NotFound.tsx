import { paths } from '../router';
import { Button, Page, TopBar } from '../ui/kit';

export function NotFound() {
  return (
    <>
      <TopBar title="Sayfa bulunamadı" back={paths.home()} backLabel="Ana sayfa" home={false} />
      <Page>
        <h1 className="mb-3 text-2xl font-bold">Bu sayfa bulunamadı</h1>
        <p className="mb-6 text-ink-soft">Aradığın sayfa yok veya taşınmış. Ana sayfadan devam edebilirsin.</p>
        <Button to={paths.home()} icon="home">
          Ana sayfaya dön
        </Button>
      </Page>
    </>
  );
}

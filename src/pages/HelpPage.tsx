// Yardım: Bedienung, Installation auf dem iPhone, Bedeutung der Status.
import type { ReactNode } from 'react';
import { paths } from '../router';
import { Card, InfoBox, Page, RoleLegend, StatusPill, TopBar } from '../ui/kit';
import { ROLES } from '../engine/text';
import { Icon } from '../ui/Icon';

function Q({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Card className="mb-3">
      <h2 className="mb-2 text-lg font-bold">{title}</h2>
      <div className="space-y-2 leading-relaxed text-ink-soft">{children}</div>
    </Card>
  );
}

export function HelpPage() {
  return (
    <>
      <TopBar title="Yardım" back={paths.home()} backLabel="Ana sayfa" home={false} />
      <Page>
        <h1 className="mb-4 text-2xl font-bold">Yardım</h1>
        <Q title="Bu uygulama nasıl çalışır?">
          <p>Kurs sıfırdan başlar. Her ders aynı adımlardan oluşur:</p>
          <ol className="list-decimal space-y-1 pl-5">
            <li><strong>Giriş:</strong> Bugün ne öğreneceğini görürsün.</li>
            <li><strong>Yeni kelimeler:</strong> Kelimeler tek tek, Türkçe anlamıyla gösterilir.</li>
            <li><strong>Açıklama:</strong> Konu, basit Türkçe ve örneklerle anlatılır.</li>
            <li><strong>Alıştırmalar:</strong> Küçük bölümler halinde, her bölümde 5 soru.</li>
            <li><strong>Tekrar:</strong> Aynı konu yeni örneklerle ve önceki derslerle karışık.</li>
            <li><strong>Son kontrol:</strong> Dersi tamamlamak için soruların çoğunu doğru yapmalısın.</li>
            <li><strong>Özet:</strong> Ne öğrendin, neyi tekrar etmelisin?</li>
          </ol>
          <p>Yanlış cevap sorun değil: aynı soru biraz sonra tekrar gelir.</p>
        </Q>
        <Q title="Konu anlatımı nedir?">
          <p>
            Ana sayfadaki <strong>“Konu anlatımı”</strong> bölümünde bütün dilbilgisi konuları gruplar hâlinde listelenir: cümle yapısı, zamanlar, sorular, fiiller, hâller, edatlar
            ve daha fazlası. Bir konuya dokununca ayrıntılı açıklama açılır: nasıl kurulur, ne zaman kullanılır, Türkçeden farkı, sık yapılan hatalar ve karıştırılan konular.
          </p>
          <p>
            Konuları üç şekilde sıralayabilirsin: <strong>Önerilen</strong> (konular birbirinin üzerine kurulur, 1. konudan başlayıp sırayla okursun),{' '}
            <strong>Zorluk</strong> (en kolaydan en zora: Başlangıç, A1 … B2) ve <strong>Gruplar</strong> (cümle yapısı, zamanlar, fiiller …). Seçimin
            kaydedilir; konu sayfasındaki “Sonraki konu” da bu sırayı izler.
          </p>
          <p>
            Arama kutusuna bir kelime yazarsan (örneğin <span lang="de" className="font-semibold">Perfekt</span> ya da “soru”) konu hemen bulunur. Derslerde de konuya giden
            kısayollar var; okuduktan sonra <strong>“Derse dön”</strong> ile kaldığın yere dönersin.
          </p>
          <p>Örneklerdeki renkler kelimenin cümledeki görevini gösterir:</p>
          <RoleLegend roles={ROLES} />
        </Q>
        <Q title="Kaldığım yer kaybolur mu?">
          <p>Hayır. Her cevap hemen kaydedilir. Uygulamayı kapatsan da ana sayfadaki <strong>“Dersime devam et”</strong> düğmesi seni kaldığın yere götürür.</p>
        </Q>
        <Q title="Köşeli parantezdeki yazı ne?">
          <p>
            Bu, Almanca kelimenin Türkçe harflerle <strong>yaklaşık okunuşu</strong>dur. Örnek: <span lang="de" className="font-semibold">Wasser</span> [vasır]. İstersen Ayarlar’dan kapatabilirsin.
          </p>
        </Q>
        <Q title="Renkli küçük kelimeler (der, die, das)">
          <p>
            Almancada isimlerin önünde <span className="font-bold text-der">der</span>, <span className="font-bold text-die">die</span> veya <span className="font-bold text-das">das</span> olur. Renkler hatırlamana yardım eder: der = mavi, die = kırmızı, das = yeşil.
          </p>
        </Q>
        <Q title="Durumlar ne demek?">
          <div className="flex flex-col gap-2">
            <p><StatusPill status="new" /> Henüz alıştırma yapılmadı.</p>
            <p><StatusPill status="learning" /> Öğrenmeye başladın.</p>
            <p><StatusPill status="review" /> Tekrar zamanı geldi ya da hata yaptın.</p>
            <p><StatusPill status="learned" /> En az 3 farklı günde doğru cevapladın.</p>
            <p><StatusPill status="mastered" /> Uzun aradan sonra da doğru cevapladın.</p>
          </div>
          <p>Bir kelime tek bir doğru cevapla “öğrenildi” olmaz. Farklı günlerde tekrar etmek gerekir. Böylece bilgi kalıcı olur.</p>
        </Q>
        <Q title="iPhone’da uygulama gibi açmak">
          <ol className="list-decimal space-y-1 pl-5">
            <li>Bu sayfayı <strong>Safari</strong>’de aç.</li>
            <li>Alttaki <strong>Paylaş</strong> düğmesine dokun (yukarı oklu kare).</li>
            <li>Aşağı kaydır ve <strong>“Ana Ekrana Ekle”</strong>ye dokun.</li>
            <li>Sağ üstte <strong>“Ekle”</strong>ye dokun.</li>
          </ol>
          <p>Artık ana ekranda <strong>“Almanca”</strong> simgesi var. Uygulamayı hep bu simgeden aç. Böylece ilerlemen güvenle kalır.</p>
        </Q>
        <Q title="İnternet olmadan çalışır mı?">
          <p>Evet. Uygulama bir kez açıldıktan sonra internet olmadan da çalışır.</p>
        </Q>
        <Q title="Telefonumu değiştirirsem?">
          <p>Ayarlar’da <strong>“Yedek al”</strong> düğmesiyle ilerlemeni bir dosyaya kaydet. Yeni telefonda Ayarlar’dan <strong>“Yedeği geri yükle”</strong>yi seç.</p>
        </Q>
        <Q title="Kelimelerin okunuşunu dinleyebilir miyim?">
          <p>
            Evet. Yeni kelimelerin yanında <Icon name="speaker" size={18} className="inline align-text-bottom text-petrol" /> <strong>Dinle</strong> düğmesi var. Dokununca kelime Almanca okunur.
          </p>
          <p>Ses, telefonun kendi Almanca sesidir: ücretsizdir ve iPhone’da internet gerekmez. Ses gelmiyorsa telefonun sesini aç ve sessiz modu kapat.</p>
          <p>Mikrofon yok: Uygulama seni dinlemez, konuşman da gerekmez. Dinlemek isteğe bağlıdır; Ayarlar’dan hızını değiştirebilir veya kapatabilirsin.</p>
        </Q>
        <InfoBox tone="petrol" icon="star">
          Her gün biraz çalışmak, bir günde çok çalışmaktan daha iyidir. Günde 10–15 dakika yeter!
        </InfoBox>
      </Page>
    </>
  );
}

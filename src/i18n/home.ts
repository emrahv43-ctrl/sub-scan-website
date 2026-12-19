import type { Lang } from './types';

// Yeni ana sayfanın metinleri. Ürün, fiyat ve özellik metinleri tr.ts / en.ts / ar.ts dosyalarından gelir.
export interface HomeCopy {
  live: string; h1: string; lead: string; watch: string; close: string; tip: string; cart: string;
  targets: [string, string, string]; metre: string;
  how: string; screen: string; steps: { title: string; text: string }[];
  samples: string; samplesText: string; sampleNames: string[];
  end: string; note: string;
}

export const homeCopy: Record<Lang, HomeCopy> = {
  tr: {
    live: 'Canlı çekim',
    h1: 'Anteni sürükleyin, yerin altı görünsün',
    lead: 'SubScan, yer altı radarınızın verisini çekim sırasında radargrama dönüştürür, kaydeder ve analiz eder.',
    watch: 'Sesli anlatımı izle', close: 'Kapat',
    tip: 'Anteni sağa sola sürükleyin', cart: 'Anten konumu',
    targets: ['Metal boru', 'Tünel boşluğu', 'Gömülü duvar'], metre: 'm',
    how: 'Çekim sürerken ekranda ne olur?', screen: 'SubScan Realtime ekranı',
    steps: [
      { title: 'Başlat’a basın, izler aksın', text: '75 ya da 150 ns seçin. Her yeni iz sağa eklenir, radargram siz yürürken oluşur.' },
      { title: 'Derindeki sinyali osiloskoptan açın', text: 'Beş yeşil tutaç, beş ayrı derinliğin kazancıdır. Sarı h tutacı kontrastı ayarlar.' },
      { title: 'Tek dokunuşla arka planı silin', text: 'BGR sürekli tekrar eden yatay çizgileri azaltır. Değişen yerler, yani bakmanız gereken yerler kalır.' },
      { title: 'Kaydedin, hemen inceleyin', text: 'Çekim SGY dosyası olarak saklanır. Durdurduğunuz anda analiz için açılır.' },
    ],
    samples: 'Toprağın altından gelenler', samplesText: 'SubScan ile işlenmiş saha kayıtları. Yana kaydırarak gezin.',
    sampleNames: ['Prizma yansıması', 'Yüzeye yakın hedef', 'Oda yapısı', 'Boşluk olasılığı', 'Hiperbol analizi', 'Migration sonucu', 'Derinlik profili'],
    end: 'Kaydınızı açın, altında ne var birlikte bakalım',
    note: 'Üstteki toprak kesiti temsilidir, radargramı hesapla üretilir. Program ekranlarında kayıtlı bir çekim canlı akış olarak oynatılmıştır.',
  },
  en: {
    live: 'Live capture',
    h1: 'Drag the antenna and see underground',
    lead: 'SubScan turns your ground penetrating radar data into a radargram while you scan, then records and analyzes it.',
    watch: 'Watch the walkthrough (in Turkish)', close: 'Close',
    tip: 'Drag the antenna left and right', cart: 'Antenna position',
    targets: ['Metal pipe', 'Tunnel void', 'Buried wall'], metre: 'm',
    how: 'What happens on screen while you scan?', screen: 'SubScan Realtime screen',
    steps: [
      { title: 'Press Start and the traces flow', text: 'Choose 75 or 150 ns. Each new trace is added on the right, so the radargram builds as you walk.' },
      { title: 'Bring up deep signals on the oscilloscope', text: 'Five green handles set the gain at five depths. The yellow h handle adjusts contrast.' },
      { title: 'Remove the background with one tap', text: 'BGR reduces horizontal lines that keep repeating. What remains are the changes you need to look at.' },
      { title: 'Record it, then review right away', text: 'The scan is saved as an SGY file and opens for analysis as soon as you stop.' },
    ],
    samples: 'What came out of the ground', samplesText: 'Field recordings processed with SubScan. Swipe sideways to browse.',
    sampleNames: ['Prism reflection', 'Near-surface target', 'Chamber structure', 'Void probability', 'Hyperbola analysis', 'Migration result', 'Depth profile'],
    end: 'Open your recording and let’s see what is down there',
    note: 'The soil section at the top is illustrative and its radargram is computed. The program screens show a recorded scan played back as a live stream.',
  },
  ar: {
    live: 'المسح المباشر',
    h1: 'اسحب الهوائي لترى ما تحت الأرض',
    lead: 'يحوّل SubScan بيانات رادار اختراق الأرض إلى راديوغرام أثناء المسح، ثم يسجلها ويحللها.',
    watch: 'شاهد الشرح الصوتي (بالتركية)', close: 'إغلاق',
    tip: 'اسحب الهوائي يمينًا ويسارًا', cart: 'موضع الهوائي',
    targets: ['أنبوب معدني', 'فراغ نفق', 'جدار مدفون'], metre: 'م',
    how: 'ماذا يظهر على الشاشة أثناء المسح؟', screen: 'شاشة SubScan Realtime',
    steps: [
      { title: 'اضغط «ابدأ» لتتدفق المسارات', text: 'اختر 75 أو 150 نانوثانية. يُضاف كل مسار جديد إلى اليمين، فيتكوّن الراديوغرام أثناء سيرك.' },
      { title: 'أظهر الإشارات العميقة من راسم الإشارة', text: 'خمسة مقابض خضراء تضبط الكسب عند خمسة أعماق، ومقبض h الأصفر يضبط التباين.' },
      { title: 'أزل الخلفية بلمسة واحدة', text: 'يقلل BGR الخطوط الأفقية المتكررة، فتبقى المواضع المتغيرة التي تستحق الفحص.' },
      { title: 'سجّل ثم راجع فورًا', text: 'يُحفظ المسح كملف SGY ويُفتح للتحليل بمجرد الإيقاف.' },
    ],
    samples: 'ما كشفته الأرض', samplesText: 'تسجيلات ميدانية عولجت ببرنامج SubScan. مرّر جانبيًا للتصفح.',
    sampleNames: ['انعكاس المنشور', 'هدف قريب من السطح', 'بنية غرفة', 'احتمال الفراغ', 'تحليل القطع الزائد', 'نتيجة Migration', 'مقطع العمق'],
    end: 'افتح تسجيلك لنرَ معًا ما في الأسفل',
    note: 'مقطع التربة في الأعلى توضيحي وراديوغرامه محسوب. تعرض شاشات البرنامج مسحًا مسجلًا أُعيد تشغيله كبث مباشر.',
  },
};

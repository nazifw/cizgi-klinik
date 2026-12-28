export type Dil = 'tr' | 'en';
const kok = import.meta.env.BASE_URL.replace(/\/$/, '');
export const yol = (p: string) => kok + p;

type Durak = { ad: string; dk: number; oda: string; kisa: string; uzun: string };
export type Cizgi = { id: string; slug: Record<Dil, string>; renk: 'sari' | 'yesil' | 'mavi' | 'kirmizi'; ad: Record<Dil, string>; ozet: Record<Dil, string>; giris: Record<Dil, string>; duraklar: Record<Dil, Durak[]> };
const d = (ad: string, dk: number, oda: string, kisa: string, uzun: string): Durak => ({ ad, dk, oda, kisa, uzun });

export const cizgiler: Cizgi[] = [
  { id: 'cocuk', slug: { tr: 'cocuk-goz', en: 'childrens-eyes' }, renk: 'sari',
    ad: { tr: 'Çocuk göz', en: 'Children’s eyes' },
    ozet: { tr: 'Harf bilmeyen çocuklar için resimli ölçüm ve hekim muayenesi.', en: 'Picture-based measurements and a doctor’s exam, no reading needed.' },
    giris: { tr: 'Resimli ölçüm ve hekim muayenesi, çocuğunuz yanınızdan ayrılmadan. Üç durak, yaklaşık 30 dakika.', en: 'Picture-based measurements and a doctor’s exam, with you in the room. Three stops, about 30 minutes.' },
    duraklar: {
      tr: [d('Karşılama', 5, 'Giriş', 'Kodunuzu okutun, çizginiz açılsın.', 'Telefonunuzdaki kodu okutun. Çizginiz açılır, ilk odanız ekranda görünür.'), d('Görme oyunu', 10, 'Oda 3', 'Harf yerine resimlerle ölçüm.', 'Çocuğunuz gördüğü resmi gösterir. Harf bilmesi gerekmez, siz yanında oturursunuz.'), d('Hekim muayenesi', 15, 'Oda 3', 'Muayene ve sorularınız.', 'Hekim gözleri muayene eder, gözlük gerekip gerekmediğini size anlatır.')],
      en: [d('Welcome', 5, 'Entrance', 'Scan your code to open your line.', 'Scan the code on your phone. Your line opens and shows your first room.'), d('Seeing game', 10, 'Room 3', 'Pictures instead of letters.', 'Your child points at the picture they see. No reading needed, and you sit beside them.'), d('Doctor’s exam', 15, 'Room 3', 'The exam and your questions.', 'The doctor examines both eyes and explains whether glasses are needed.')] } },
  { id: 'muayene', slug: { tr: 'goz-muayenesi', en: 'eye-exam' }, renk: 'yesil',
    ad: { tr: 'Göz muayenesi', en: 'Eye exam' },
    ozet: { tr: 'Ölçüm, damla ve hekim muayenesi tek ziyarette, sırayla.', en: 'Measurements, eye drops and a doctor’s exam in one visit, in order.' },
    giris: { tr: 'Ölçüm, damla ve hekim muayenesi tek ziyarette. Beş durak, yaklaşık 60 dakika.', en: 'Measurements, eye drops and a doctor’s exam in one visit. Five stops, about 60 minutes.' },
    duraklar: {
      tr: [d('Karşılama', 5, 'Giriş', 'Kodunuzu okutun, çizginiz açılsın.', 'Telefonunuzdaki kodu okutun. Çizginiz açılır, ilk odanız ekranda görünür.'), d('Ölçümler', 10, 'Oda 1', 'Göz numarası ve göz tansiyonu.', 'Göz numaranız ve göz tansiyonunuz ölçülür. Değerler dosyanıza yazılır, tekrar sorulmaz.'), d('Damla ve bekleme', 20, 'Oda 2', 'Göz bebeğiniz büyürken dinlenin.', 'Hekim gerekli görürse damla damlatılır. Göz bebeğiniz büyürken telefonunuz kalan süreyi gösterir.'), d('Hekim muayenesi', 20, 'Oda 4', 'Göz dibi muayenesi ve sorularınız.', 'Hekim göz dibinize bakar, gördüğünü sade bir dille anlatır ve sorularınızı yanıtlar.'), d('Planınız', 5, 'Oda 4', 'Sonraki adımlar telefonunuzda.', 'Reçeteniz ve kontrol tarihiniz birlikte yazılır, telefonunuza gönderilir.')],
      en: [d('Welcome', 5, 'Entrance', 'Scan your code to open your line.', 'Scan the code on your phone. Your line opens and shows your first room.'), d('Measurements', 10, 'Room 1', 'Prescription and eye pressure.', 'Your prescription and eye pressure are measured and go straight into your file. Nobody asks twice.'), d('Drops and rest', 20, 'Room 2', 'Rest while your pupils widen.', 'If the doctor needs them, you get eye drops. Your phone counts down while your pupils widen.'), d('Doctor’s exam', 20, 'Room 4', 'Back of the eye, and your questions.', 'The doctor looks at the back of your eyes, explains it in plain language and takes your questions.'), d('Your plan', 5, 'Room 4', 'Next steps, on your phone.', 'Your prescription and follow-up date are written together and sent to your phone.')] } },
  { id: 'lens', slug: { tr: 'kontakt-lens', en: 'contact-lenses' }, renk: 'mavi',
    ad: { tr: 'Kontakt lens', en: 'Contact lenses' },
    ozet: { tr: 'Gözünüze uyan lensi deneyin, takıp çıkarmayı görevliyle öğrenin.', en: 'Try the lens that fits, and learn to put it in and take it out.' },
    giris: { tr: 'Muayenenizi olduysanız doğrudan denemeye geçersiniz. Üç durak, yaklaşık 20 dakika.', en: 'If you have had your exam, you go straight to the fitting. Three stops, about 20 minutes.' },
    duraklar: {
      tr: [d('Karşılama', 3, 'Giriş', 'Reçeteniz kontrol edilir.', 'Reçeteniz ve kimliğiniz kontrol edilir, deneme lensiniz hazırlanır.'), d('Ölçüm', 5, 'Oda 1', 'Lensin gözünüze uyumu.', 'Gözünüzün eğriliği ölçülür ve uygun lens seçilir.'), d('Deneme', 12, 'Oda 2', 'Takın, çıkarın, sorun.', 'Lensi görevliyle birlikte takar ve çıkarırsınız. Temizlik adımları telefonunuza gönderilir.')],
      en: [d('Welcome', 3, 'Entrance', 'Your prescription is checked.', 'Your prescription and ID are checked, and your trial lenses are prepared.'), d('Measurement', 5, 'Room 1', 'How the lens fits your eye.', 'The curve of your eye is measured and a matching lens is chosen.'), d('Fitting', 12, 'Room 2', 'Put in, take out, ask.', 'You put the lens in and take it out with a member of staff. Cleaning steps are sent to your phone.')] } },
  { id: 'lazer', slug: { tr: 'lazer-on-muayene', en: 'laser-assessment' }, renk: 'kirmizi',
    ad: { tr: 'Lazer ön muayene', en: 'Laser assessment' },
    ozet: { tr: 'Kornea ölçümü ve hekim görüşmesi. Karar vermeden önceki çizgi.', en: 'Corneal scans and a consultation. The line before the decision.' },
    giris: { tr: 'Lazerin size uygun olup olmadığını öğrenin. Dört durak, yaklaşık 45 dakika.', en: 'Find out whether laser treatment suits you. Four stops, about 45 minutes.' },
    duraklar: {
      tr: [d('Karşılama', 5, 'Giriş', 'Kodunuzu okutun, çizginiz açılsın.', 'Telefonunuzdaki kodu okutun. Çizginiz açılır, ilk odanız ekranda görünür.'), d('Kornea haritası', 10, 'Oda 5', 'Temassız, kısa bir çekim.', 'Çenenizi dayarsınız, cihaz göz yüzeyinizin haritasını ve kalınlığını temas etmeden ölçer.'), d('Hekim görüşmesi', 25, 'Oda 6', 'Uygunluk, riskler, sorularınız.', 'Hekim ölçümleri sizinle açar, uygunluğu ve riskleri sade bir dille anlatır.'), d('Kararınız', 5, 'Oda 6', 'Aynı gün karar vermezsiniz.', 'Notlar telefonunuza gönderilir. Evde düşünür, kararı sonra verirsiniz.')],
      en: [d('Welcome', 5, 'Entrance', 'Scan your code to open your line.', 'Scan the code on your phone. Your line opens and shows your first room.'), d('Corneal map', 10, 'Room 5', 'A short scan, no contact.', 'You rest your chin while a device maps the surface and thickness of your cornea without touching it.'), d('Consultation', 25, 'Room 6', 'Suitability, risks, questions.', 'The doctor opens the scans with you and explains suitability and risks in plain language.'), d('Your decision', 5, 'Room 6', 'You do not decide today.', 'The notes are sent to your phone. You think it over at home and decide later.')] } },
];
export const sure = (c: Cizgi) => c.duraklar.tr.reduce((t, x) => t + x.dk, 0);
export const saatler = ['09.20', '10.40', '11.30', '13.10', '14.20', '16.00'];
export const saatYaz = (s: string, l: Dil) => l === 'tr' ? s : s.replace('.', ':');
export const bitis = (s: string, dk: number, l: Dil) => { const [a, b] = s.split('.').map(Number); const t = a * 60 + b + dk; return saatYaz(`${String(Math.floor(t / 60)).padStart(2, '0')}.${String(t % 60).padStart(2, '0')}`, l); };

export const yollar = {
  ana: { tr: '/', en: '/en/' }, online: { tr: '/online-muayene/', en: '/en/online-check/' }, nasil: { tr: '/nasil-isler/', en: '/en/how-it-works/' }, iletisim: { tr: '/iletisim/', en: '/en/contact/' }, randevularim: { tr: '/randevularim/', en: '/en/my-visits/' },
  cizgi: (c: Cizgi) => ({ tr: `/cizgiler/${c.slug.tr}/`, en: `/en/lines/${c.slug.en}/` }),
};

// Klinik kurgusaldir; konum ornektir, telefon ve e-posta proje sahibine aittir.
export const klinikBilgi = { eposta: 'nazifhanay@gmail.com', tel: '+905514686955', telYazi: '0551 468 69 55', harita: 'https://www.openstreetmap.org/search?query=Muratpa%C5%9Fa%2C%20Antalya' };

export const m = {
  tr: {
    atla: 'İçeriğe geç', menu: 'Menü', menuAc: 'Menüyü aç', menuKapat: 'Menüyü kapat', ana: 'Ana sayfa', cizgiler: 'Çizgiler', online: 'Online muayene', nasil: 'Nasıl işler', iletisim: 'İletişim', randevularim: 'Randevularım', randevu: 'Randevu al', dil: 'Dil', koyuTema: 'Koyu tema', dk: 'dk', dakika: 'dakika', durak: 'durak',
    saatlerimiz: ['Hafta içi 08.00-19.00', 'Cumartesi 09.00-14.00'], adres: 'Çizgi Sok. 1, Muratpaşa, Antalya', haritaAc: 'Haritada Muratpaşa’yı aç', sayfalar: 'Sayfalar', klinik: 'Klinik',
    not: 'Çizgi Klinik kurgusal bir öğrenci projesidir. Gerçek bir sağlık kuruluşu değildir.', gorseller: 'Fotoğraflar: W.carter (CC0), Tony Webster (CC BY 2.0) ve Ken Teegardin (CC BY-SA 2.0), Wikimedia Commons.',
    h1: ['Çizgiyi takip edin,', 'sıranızı bilin.'], ziyaretKisa: { 'Planınız': 'Sonraki adımlar yazılı olarak telefonunuzda.' } as Record<string, string>, ornekKisa: 'örnek takvim', heroKisa: 'Hangi oda, kaç dakika, sırada ne var: göz muayeneniz siz gelmeden belli.', hero: 'Göz muayeneniz siz gelmeden bellidir: hangi oda, kaç dakika, sırada ne var. Saatinizi çizgiden seçin.',
    hizmetSec: 'Hizmet seçin', saatSec: 'Saat seçin', ornek: 'Bugün, örnek takvim', bugun: 'bugün', bitis: 'bitiş', yaklasik: 'yaklaşık',
    ziyaret: ['Bir göz muayenesi,', 'beş durak.'], koridorAlt: 'Duvarı boyunca kırmızı yönlendirme çizgisi uzanan boş hastane koridoru',
    sec: 'Çizginizi seçin.', secMetin: 'Çizginin boyu ziyaretin süresini gösterir.',
    tel: ['Beklerken', 'neyi beklediğinizi bilin.'], telMetin: 'Klinikteyken telefonunuz durağınızı gösterir. Sıra size gelince haber verir, gecikme olursa yeni saati yazar.', simdi: 'Şu an: Damla ve bekleme', simdiMetin: 'Göz bebeğiniz büyüyor, yaklaşık 12 dakika kaldı. (örnek)', muayeneAlt: 'Beyaz duvarın önünde asılı duran foropter, göz numarası ölçüm cihazı',
    kapanis: 'Sıradaki durak sizin.', durakBaslik: 'Durak durak ziyaretiniz', once: 'Gelmeden önce', gozlukAlt: 'Elde tutulan gözlüğün camından net görünen göz tablosu, turuncu zemin',
    onceListe: [['Araba kullanmadan gelin', 'Damla damlatılırsa görmeniz birkaç saat bulanıklaşabilir.'], ['Gözlük ve lensinizi getirin', 'Lensi ne zaman çıkaracağınız randevu onayınızda yazar.'], ['Güneş gözlüğü alın', 'Damladan sonra ışık sizi rahatsız edebilir.']],
    nasilMetin: 'Randevudan sonuca kadar her adımda sıradaki durağı bilirsiniz.',
    adimlar: [['Gelmeden', 'Çizginizi seçin', 'Hizmeti ve saati seçin. Duraklarınız ve süreleri hemen görünür.', 'Kısa formu doldurun', 'Şikayet, ilaç ve geçmiş bilgisi klinikte tekrar sorulmaz.'], ['Klinikte', 'Kodunuzu okutun', 'Karşılamada sıra numarası yoktur, çizginiz telefonunuzda açılır.', 'Durakları izleyin', 'Oda, bekleme süresi ve gecikme varsa yeni saat ekranda yazar.'], ['Eve dönünce', 'Sonucu okuyun', 'Her değerin yanında hekiminizin kısa ve sade notu bulunur.', 'Sonraki durağı görün', 'Kontrol tarihi ve yapılacaklar tek listede kalır.']],
    veri: ['Verileriniz', 'sizin çizginizde.'],
    sorular: [['Sonuçlarımı kim görür?', 'Siz ve sizi gören hekim. Başka biriyle paylaşmak isterseniz izni siz verir, istediğinizde geri alırsınız.'], ['Telefonum yoksa ne olur?', 'Karşılamada duraklarınızın yazılı olduğu bir kart alırsınız. Koridordaki renkli çizgiler aynı sırayı gösterir.'], ['Randevumu değiştirebilir miyim?', 'Evet. Randevularım sayfasında “Saati değiştir”e basar, boş saatlerden yenisini seçersiniz.'], ['Yakınım adıma takip edebilir mi?', 'İzin verdiğiniz kişi durağınızı görür. Sonuçlarınızı görmesi için ayrıca onay vermeniz gerekir.']],
    ilMetin: 'Çizginizi ve saatinizi yazın, duraklarınızı birlikte planlayalım.', ad: 'Ad soyad', telefon: 'Telefon', eposta: 'E-posta', hizmet: 'Çizgi', tarih: 'Tarih', saat: 'Saat', mesaj: 'Eklemek istedikleriniz', istege: '(isteğe bağlı)', onay: 'Bunun bir öğrenci projesi olduğunu ve bilgilerimin hiçbir yere gönderilmeyeceğini biliyorum.', gonder: 'Randevuyu oluştur',
    hata: { tarih: 'Bu tarihte boş saat yok. Pazar kapalıyız; bugünden 60 gün sonrasına kadar bir gün seçin.', ad: 'Adınızı ve soyadınızı yazın.', telefon: 'Telefonu 10 veya 11 haneyle yazın, örneğin 0500 000 00 00.', eposta: 'E-postayı ornek@site.com biçiminde yazın.', onay: 'Devam etmek için bu kutuyu işaretleyin.', ozet: 'Form gönderilmedi. İşaretli alanları düzeltin.' },
    tamam: 'Randevunuz çizgide.', kodunuz: 'Randevu kodu', takipEt: 'Randevumu takip et', tamamMetin: 'Çizgi, tarih ve saat yalnızca bu tarayıcıya kaydedildi. Adınız, telefonunuz ve e-postanız saklanmadı, hiçbir yere gönderilmedi.', kayitYok: 'Tarayıcınız kayda izin vermediği için randevu takip listesine eklenemedi.', yeni: 'Yeni randevu al', ulas: 'Kliniğe ulaşın', calisma: 'Çalışma saatleri', adresB: 'Adres', acil: 'Ani görme kaybı ya da göz yaralanmasında randevu beklemeyin, acil servise gidin veya 112’yi arayın.',
    kayip: 'Çizgi burada bitiyor.', kayipMetin: 'Aradığınız sayfa taşınmış ya da hiç var olmamış. Bir önceki durağa dönelim.', eveDon: 'Ana sayfaya dön',
  },
  en: {
    atla: 'Skip to content', menu: 'Menu', menuAc: 'Open menu', menuKapat: 'Close menu', ana: 'Home', cizgiler: 'Lines', online: 'Online check', nasil: 'How it works', iletisim: 'Contact', randevularim: 'My visits', randevu: 'Book a visit', dil: 'Language', koyuTema: 'Dark theme', dk: 'min', dakika: 'minutes', durak: 'stops',
    saatlerimiz: ['Weekdays 08:00-19:00', 'Saturday 09:00-14:00'], adres: 'Çizgi Sok. 1, Muratpaşa, Antalya', haritaAc: 'Open Muratpaşa on the map', sayfalar: 'Pages', klinik: 'Clinic',
    not: 'Çizgi Klinik is a fictional student project. It is not a real healthcare provider.', gorseller: 'Photos: W.carter (CC0), Tony Webster (CC BY 2.0) and Ken Teegardin (CC BY-SA 2.0), Wikimedia Commons.',
    h1: ['Follow the line,', 'know your turn.'], ziyaretKisa: { 'Your plan': 'Next steps, written down on your phone.' } as Record<string, string>, ornekKisa: 'sample schedule', heroKisa: 'Which room, how many minutes, what comes next: your eye exam, known before you arrive.', hero: 'Your eye exam is mapped before you arrive: which room, how many minutes, what comes next. Pick your time on the line.',
    hizmetSec: 'Choose a service', saatSec: 'Choose a time', ornek: 'Today, sample schedule', bugun: 'today', bitis: 'ends', yaklasik: 'about',
    ziyaret: ['One eye exam,', 'five stops.'], koridorAlt: 'Empty hospital corridor with a red guide line running along the wall',
    sec: 'Choose your line.', secMetin: 'The longer the line, the longer the visit.',
    tel: ['While you wait,', 'know what for.'], telMetin: 'Inside the clinic, your phone shows your current stop. It tells you when it is your turn, and gives you the new time if there is a delay.', simdi: 'Now: Drops and rest', simdiMetin: 'Your pupils are widening, about 12 minutes left. (sample)', muayeneAlt: 'Phoropter, the lens device used in eye exams, hanging in front of a white wall',
    kapanis: 'The next stop is yours.', durakBaslik: 'Your visit, stop by stop', once: 'Before you come', gozlukAlt: 'Eye chart seen sharply through a pair of glasses held in one hand, orange background',
    onceListe: [['Do not drive here', 'If you are given drops, your sight may stay blurry for a few hours.'], ['Bring your glasses and lenses', 'Your booking confirmation says when to take your lenses out.'], ['Pack sunglasses', 'Light may feel too bright after the drops.']],
    nasilMetin: 'From booking to results, you always know the next stop.',
    adimlar: [['Before', 'Choose your line', 'Pick a service and a time. Your stops and their durations appear at once.', 'Fill in a short form', 'Symptoms, medication and history are not asked again at the clinic.'], ['At the clinic', 'Scan your code', 'There are no queue tickets. Your line opens on your phone.', 'Watch your stops', 'Room, waiting time and any new time after a delay are on screen.'], ['Back home', 'Read your result', 'Each value has a short, plain note from your doctor.', 'See the next stop', 'Your follow-up date and to-dos stay in one list.']],
    veri: ['Your data stays', 'on your line.'],
    sorular: [['Who can see my results?', 'You and the doctor who sees you. To share them with someone else, you give permission and can take it back at any time.'], ['What if I have no phone?', 'You get a card with your stops at the welcome desk. The coloured lines in the corridor show the same order.'], ['Can I change my booking?', 'Yes. On the My visits page, press “Change time” and pick another open time.'], ['Can a relative follow my visit?', 'Someone you allow can see your current stop. Seeing your results needs a separate approval.']],
    ilMetin: 'Tell us your line and your time, and we will plan the stops together.', ad: 'Full name', telefon: 'Phone', eposta: 'Email', hizmet: 'Line', tarih: 'Date', saat: 'Time', mesaj: 'Anything to add', istege: '(optional)', onay: 'I understand this is a student project and my details will not be sent anywhere.', gonder: 'Create the visit',
    hata: { tarih: 'No open times on this date. We are closed on Sundays; choose a day within the next 60 days.', ad: 'Enter your first and last name.', telefon: 'Enter 10 or 11 digits, for example 0500 000 00 00.', eposta: 'Enter an email like name@site.com.', onay: 'Tick this box to continue.', ozet: 'The form was not sent. Fix the marked fields.' },
    tamam: 'Your visit is on the line.', kodunuz: 'Visit code', takipEt: 'Track my visit', tamamMetin: 'The line, date and time are saved in this browser only. Your name, phone and email were not stored or sent anywhere.', kayitYok: 'Your browser does not allow saving, so the visit could not be added to your list.', yeni: 'Book another visit', ulas: 'Reach the clinic', calisma: 'Opening hours', adresB: 'Address', acil: 'Sudden loss of sight or an eye injury cannot wait for a booking: go to an emergency department or call 112 in Türkiye.',
    kayip: 'The line ends here.', kayipMetin: 'This page has moved or never existed. Let’s go back one stop.', eveDon: 'Back to home',
  },
};

export const rt = {
  tr: { aciklama: 'Çizgi Klinik randevularınızı durak durak izleyin, saatini değiştirin ya da iptal edin. Kayıtlar yalnızca tarayıcınızda durur.', metin: 'Sıradaki ziyaretiniz, durakları ve saatleriyle burada. Kayıtlar yalnızca bu tarayıcıda durur.',
    bos: 'Henüz randevunuz yok.', bosMetin: 'Randevu aldığınızda durakları ve saatleri burada görünür.', ornek: 'Örnek randevu ekle', js: 'Randevu takibi için tarayıcınızda JavaScript açık olmalı.', liste: 'Randevu listesi',
    durum: { bekliyor: 'Planlandı', klinikte: 'Kliniktesiniz', bitti: 'Tamamlandı', iptal: 'İptal edildi', gecti: 'Saati geçti' }, geldim: 'Kliniğe geldim', sonraki: 'Sonraki durağa geç', bitir: 'Ziyareti bitir', degistir: 'Saati değiştir', kaydet: 'Yeni saati kaydet', vazgec: 'Vazgeç', iptal: 'Randevuyu iptal et', eminim: 'Evet, iptal et', takvim: 'Takvime ekle', sil: 'Listeden kaldır',
    simdi: 'Şu an', kalan: 'Kalan süre: yaklaşık', canlandirma: 'Bu bir canlandırmadır: gerçek klinikte duraklar kendiliğinden ilerler, burada düğmeyle siz ilerletirsiniz.', bugun: 'Bugün', yarin: 'Yarın', gunKaldi: 'gün kaldı', degisti: 'Yeni saat kaydedildi.', iptalOldu: 'Randevu iptal edildi.' },
  en: { aciklama: 'Track your Çizgi Klinik visits stop by stop, change the time or cancel. Records stay in your browser only.', metin: 'Your next visit, with its stops and times. Records stay in this browser only.',
    bos: 'You have no visits yet.', bosMetin: 'When you book a visit, its stops and times appear here.', ornek: 'Add a sample visit', js: 'Visit tracking needs JavaScript to be turned on in your browser.', liste: 'Visit list',
    durum: { bekliyor: 'Planned', klinikte: 'At the clinic', bitti: 'Completed', iptal: 'Cancelled', gecti: 'Time passed' }, geldim: 'I have arrived', sonraki: 'Go to the next stop', bitir: 'Finish the visit', degistir: 'Change time', kaydet: 'Save the new time', vazgec: 'Never mind', iptal: 'Cancel the visit', eminim: 'Yes, cancel it', takvim: 'Add to calendar', sil: 'Remove from list',
    simdi: 'Now', kalan: 'Time left: about', canlandirma: 'This is a simulation: in a real clinic the stops move on by themselves, here you move them with the button.', bugun: 'Today', yarin: 'Tomorrow', gunKaldi: 'days to go', degisti: 'The new time is saved.', iptalOldu: 'The visit is cancelled.' },
};

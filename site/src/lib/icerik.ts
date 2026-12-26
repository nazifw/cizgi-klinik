export type Dil = 'tr' | 'en';
const kok = import.meta.env.BASE_URL.replace(/\/$/, '');
export const yol = (p: string) => kok + p;

type Durak = { ad: string; dk: number; oda: string; kisa: string; uzun: string };
export type Cizgi = { id: string; slug: Record<Dil, string>; renk: 'sari' | 'yesil' | 'mavi' | 'kirmizi'; ad: Record<Dil, string>; ozet: Record<Dil, string>; giris: Record<Dil, string>; duraklar: Record<Dil, Durak[]> };
const d = (ad: string, dk: number, oda: string, kisa: string, uzun: string): Durak => ({ ad, dk, oda, kisa, uzun });

export const cizgiler: Cizgi[] = [
  { id: 'genel', slug: { tr: 'genel-muayene', en: 'general-visit' }, renk: 'sari',
    ad: { tr: 'Genel muayene', en: 'General visit' },
    ozet: { tr: 'Şikayetinizi dinleyen, gerekirse sizi doğru çizgiye aktaran ilk görüşme.', en: 'A first conversation about your complaint, and a transfer to the right line if you need one.' },
    giris: { tr: 'Nereden başlayacağınızı bilmiyorsanız buradan başlayın. Üç durak, yaklaşık 25 dakika.', en: 'Not sure where to start? Start here. Three stops, about 25 minutes.' },
    duraklar: {
      tr: [d('Karşılama', 5, 'Giriş', 'Kodunuzu okutun, çizginiz açılsın.', 'Telefonunuzdaki kodu okutun. Çizginiz açılır, ilk odanız ekranda görünür.'), d('Muayene', 15, 'Oda 3', 'Şikayetinizi anlatın, muayene olun.', 'Hekim, formda yazdıklarınızı önceden okur. Görüşme doğrudan şikayetinizle başlar.'), d('Planınız', 5, 'Oda 3', 'Sonraki adımlar telefonunuzda.', 'Gerekirse başka bir çizgiye aktarılırsınız. Aktarma aynı ekranda görünür.')],
      en: [d('Welcome', 5, 'Entrance', 'Scan your code to open your line.', 'Scan the code on your phone. Your line opens and shows your first room.'), d('Examination', 15, 'Room 3', 'Describe the problem, get examined.', 'The doctor reads your form beforehand, so the conversation starts with your complaint.'), d('Your plan', 5, 'Room 3', 'Next steps, on your phone.', 'If you need another line, you are transferred. The transfer appears on the same screen.')] } },
  { id: 'checkup', slug: { tr: 'check-up', en: 'check-up' }, renk: 'yesil',
    ad: { tr: 'Check-up', en: 'Check-up' },
    ozet: { tr: 'Ölçüm, kan alma ve hekim görüşmesi tek ziyarette, sırayla.', en: 'Measurements, blood draw and a doctor’s consultation in one visit, in order.' },
    giris: { tr: 'Ölçüm, kan alma ve hekim görüşmesi tek ziyarette. Beş durak, yaklaşık 70 dakika.', en: 'Measurements, blood draw and a doctor’s consultation in one visit. Five stops, about 70 minutes.' },
    duraklar: {
      tr: [d('Karşılama', 5, 'Giriş', 'Kodunuzu okutun, çizginiz açılsın.', 'Telefonunuzdaki kodu okutun. Çizginiz açılır, ilk odanız ekranda görünür.'), d('Ölçümler', 10, 'Oda 1', 'Boy, kilo, tansiyon ve nabız.', 'Boy, kilo, tansiyon ve nabız ölçülür. Değerler dosyanıza yazılır, tekrar sorulmaz.'), d('Kan alma', 10, 'Oda 2', 'Tek numune, tek oda.', 'Hekiminizin istediği tüm testler için tek seferde numune alınır.'), d('Hekim görüşmesi', 30, 'Oda 4', 'Süre sizin sorularınıza ayrılır.', 'Ölçümleriniz ve geçmişiniz hekimin önündedir. Süre sizin sorularınıza ayrılır.'), d('Planınız', 15, 'Oda 4', 'Sonraki adımlar telefonunuzda.', 'Sonraki adımlar birlikte yazılır ve telefonunuza gönderilir.')],
      en: [d('Welcome', 5, 'Entrance', 'Scan your code to open your line.', 'Scan the code on your phone. Your line opens and shows your first room.'), d('Measurements', 10, 'Room 1', 'Height, weight, blood pressure, pulse.', 'Height, weight, blood pressure and pulse go straight into your file. Nobody asks twice.'), d('Blood draw', 10, 'Room 2', 'One sample, one room.', 'One sample covers every test your doctor has requested.'), d('Consultation', 30, 'Room 4', 'Time set aside for your questions.', 'Your measurements and history are in front of the doctor. The time is for your questions.'), d('Your plan', 15, 'Room 4', 'Next steps, on your phone.', 'You write the next steps together, and they are sent to your phone.')] } },
  { id: 'lab', slug: { tr: 'laboratuvar', en: 'laboratory' }, renk: 'mavi',
    ad: { tr: 'Laboratuvar', en: 'Laboratory' },
    ozet: { tr: 'Hekim isteminizle gelin, numunenizi verin, sonucu telefonunuzda açın.', en: 'Bring your doctor’s request, give your sample, open the result on your phone.' },
    giris: { tr: 'Hekim isteminiz hazırsa doğrudan numuneye geçersiniz. Üç durak, yaklaşık 15 dakika.', en: 'With a doctor’s request you go straight to the sample. Three stops, about 15 minutes.' },
    duraklar: {
      tr: [d('Karşılama', 3, 'Giriş', 'İsteminiz kontrol edilir.', 'Hekim isteminiz ve kimliğiniz kontrol edilir, tüpleriniz adınıza etiketlenir.'), d('Numune', 10, 'Oda 2', 'Tek seferde numune alınır.', 'Numune tek seferde alınır. Etiketi birlikte okur, adınızı doğrularsınız.'), d('Çıkış', 2, 'Giriş', 'Sonuç saati telefonunuzda.', 'Sonucun ne zaman hazır olacağı telefonunuza yazılır.')],
      en: [d('Welcome', 3, 'Entrance', 'Your request is checked.', 'Your doctor’s request and ID are checked, and the tubes are labelled with your name.'), d('Sample', 10, 'Room 2', 'Taken in one go.', 'The sample is taken in one go. You read the label together and confirm your name.'), d('Exit', 2, 'Entrance', 'Result time, on your phone.', 'Your phone tells you when the result will be ready.')] } },
  { id: 'kalp', slug: { tr: 'kalp', en: 'heart' }, renk: 'kirmizi',
    ad: { tr: 'Kalp', en: 'Heart' },
    ozet: { tr: 'Tansiyon, EKG ve kardiyoloji görüşmesi aynı koridorda.', en: 'Blood pressure, ECG and a cardiology consultation along one corridor.' },
    giris: { tr: 'Tansiyon, EKG ve kardiyoloji görüşmesi aynı koridorda. Dört durak, yaklaşık 45 dakika.', en: 'Blood pressure, ECG and a cardiology consultation along one corridor. Four stops, about 45 minutes.' },
    duraklar: {
      tr: [d('Karşılama', 5, 'Giriş', 'Kodunuzu okutun, çizginiz açılsın.', 'Telefonunuzdaki kodu okutun. Çizginiz açılır, ilk odanız ekranda görünür.'), d('Tansiyon', 5, 'Oda 5', 'Dinlenmiş halde ölçüm.', 'Birkaç dakika oturduktan sonra tansiyonunuz ve nabzınız ölçülür.'), d('EKG', 10, 'Oda 5', 'Uzanarak kısa kayıt.', 'Uzanırsınız ve kalbinizin elektriksel kaydı alınır.'), d('Kardiyoloji', 25, 'Oda 6', 'Kaydı hekimle birlikte okuyun.', 'Hekim kaydı sizinle birlikte açar, ne gördüğünü sade bir dille anlatır.')],
      en: [d('Welcome', 5, 'Entrance', 'Scan your code to open your line.', 'Scan the code on your phone. Your line opens and shows your first room.'), d('Blood pressure', 5, 'Room 5', 'Measured at rest.', 'After you sit for a few minutes, your blood pressure and pulse are measured.'), d('ECG', 10, 'Room 5', 'A short recording, lying down.', 'You lie down while your heart’s electrical activity is recorded.'), d('Cardiology', 25, 'Room 6', 'Read the recording together.', 'The doctor opens the recording with you and explains it in plain language.')] } },
];
export const sure = (c: Cizgi) => c.duraklar.tr.reduce((t, x) => t + x.dk, 0);
export const saatler = ['09.20', '10.40', '11.30', '13.10', '14.20', '16.00'];
export const saatYaz = (s: string, l: Dil) => l === 'tr' ? s : s.replace('.', ':');
export const bitis = (s: string, dk: number, l: Dil) => { const [a, b] = s.split('.').map(Number); const t = a * 60 + b + dk; return saatYaz(`${String(Math.floor(t / 60)).padStart(2, '0')}.${String(t % 60).padStart(2, '0')}`, l); };

export const yollar = {
  ana: { tr: '/', en: '/en/' }, nasil: { tr: '/nasil-isler/', en: '/en/how-it-works/' }, iletisim: { tr: '/iletisim/', en: '/en/contact/' },
  cizgi: (c: Cizgi) => ({ tr: `/cizgiler/${c.slug.tr}/`, en: `/en/lines/${c.slug.en}/` }),
};

export const m = {
  tr: {
    atla: 'İçeriğe geç', menu: 'Menü', menuAc: 'Menüyü aç', menuKapat: 'Menüyü kapat', ana: 'Ana sayfa', cizgiler: 'Çizgiler', nasil: 'Nasıl işler', iletisim: 'İletişim', randevu: 'Randevu al', dil: 'Dil', dk: 'dk', dakika: 'dakika', durak: 'durak',
    saatlerimiz: ['Hafta içi 08.00-19.00', 'Cumartesi 09.00-14.00'], adres: 'Örnek Mah. Çizgi Sok. 1', sayfalar: 'Sayfalar', klinik: 'Klinik',
    not: 'Çizgi Klinik kurgusal bir öğrenci projesidir. Gerçek bir sağlık kuruluşu değildir.', gorseller: 'Fotoğraflar: W.carter (CC0) ve Shixart1985 (CC BY 2.0), Wikimedia Commons.',
    h1: ['Çizgiyi takip edin,', 'sıranızı bilin.'], ziyaretKisa: { 'Hekim görüşmesi': 'Otuz dakika, acele etmeden.', 'Planınız': 'Sonraki adımlar yazılı olarak telefonunuzda.' } as Record<string, string>, ornekKisa: 'örnek takvim', heroKisa: 'Hangi oda, kaç dakika, sırada ne var: ziyaretiniz siz gelmeden belli.', hero: 'Ziyaretiniz siz gelmeden bellidir: hangi oda, kaç dakika, sırada ne var. Saatinizi çizgiden seçin.',
    hizmetSec: 'Hizmet seçin', saatSec: 'Saat seçin', ornek: 'Bugün, örnek takvim', bugun: 'bugün', bitis: 'bitiş', yaklasik: 'yaklaşık',
    ziyaret: ['Bir check-up,', 'beş durak.'], koridorAlt: 'Duvarı boyunca kırmızı yönlendirme çizgisi uzanan boş hastane koridoru',
    sec: 'Çizginizi seçin.', secMetin: 'Çizginin boyu ziyaretin süresini gösterir.',
    tel: ['Beklerken', 'neyi beklediğinizi bilin.'], telMetin: 'Klinikteyken telefonunuz durağınızı gösterir. Sıra size gelince haber verir, gecikme olursa yeni saati yazar.', simdi: 'Şu an: Ölçümler', simdiMetin: 'Önünüzde 1 kişi var, yaklaşık 6 dakika. (örnek)', tansiyonAlt: 'Mavi önlüklü sağlık çalışanı dijital bilek tansiyon aleti takıyor',
    kapanis: 'Sıradaki durak sizin.', durakBaslik: 'Durak durak ziyaretiniz', once: 'Gelmeden önce', tupAlt: 'Açık avuçta duran kırmızı kapaklı numune tüpü, arkada mikroskop',
    onceListe: [['Aç gelip gelmeyeceğinizi sorun', 'Bazı testler açlık ister. Randevu onayınızda yazar.'], ['İlaç listenizi hazırlayın', 'Kullandığınız ilaçları hekiminize danışmadan bırakmayın.'], ['Eski sonuçlarınızı getirin', 'Kağıt ya da dosya fark etmez, karşılamada eklenir.']],
    nasilMetin: 'Randevudan sonuca kadar her adımda sıradaki durağı bilirsiniz.',
    adimlar: [['Gelmeden', 'Çizginizi seçin', 'Hizmeti ve saati seçin. Duraklarınız ve süreleri hemen görünür.', 'Kısa formu doldurun', 'Şikayet, ilaç ve geçmiş bilgisi klinikte tekrar sorulmaz.'], ['Klinikte', 'Kodunuzu okutun', 'Karşılamada sıra numarası yoktur, çizginiz telefonunuzda açılır.', 'Durakları izleyin', 'Oda, bekleme süresi ve gecikme varsa yeni saat ekranda yazar.'], ['Eve dönünce', 'Sonucu okuyun', 'Her değerin yanında hekiminizin kısa ve sade notu bulunur.', 'Sonraki durağı görün', 'Kontrol tarihi ve yapılacaklar tek listede kalır.']],
    veri: ['Verileriniz', 'sizin çizginizde.'],
    sorular: [['Sonuçlarımı kim görür?', 'Siz ve sizi gören hekim. Başka biriyle paylaşmak isterseniz izni siz verir, istediğinizde geri alırsınız.'], ['Telefonum yoksa ne olur?', 'Karşılamada duraklarınızın yazılı olduğu bir kart alırsınız. Koridordaki renkli çizgiler aynı sırayı gösterir.'], ['Randevumu değiştirebilir miyim?', 'Evet. Çizginizdeki saate dokunur, boş duraklardan yenisini seçersiniz.'], ['Yakınım adıma takip edebilir mi?', 'İzin verdiğiniz kişi durağınızı görür. Sonuçlarınızı görmesi için ayrıca onay vermeniz gerekir.']],
    ilMetin: 'Çizginizi ve saatinizi yazın, duraklarınızı birlikte planlayalım.', ad: 'Ad soyad', telefon: 'Telefon', eposta: 'E-posta', hizmet: 'Çizgi', saat: 'Saat', mesaj: 'Eklemek istedikleriniz', istege: '(isteğe bağlı)', onay: 'Bunun bir öğrenci projesi olduğunu ve bilgilerimin hiçbir yere gönderilmeyeceğini biliyorum.', gonder: 'İsteği gönder',
    hata: { ad: 'Adınızı ve soyadınızı yazın.', telefon: 'Telefonu 10 veya 11 haneyle yazın, örneğin 0500 000 00 00.', eposta: 'E-postayı ornek@site.com biçiminde yazın.', onay: 'Devam etmek için bu kutuyu işaretleyin.', ozet: 'Form gönderilmedi. İşaretli alanları düzeltin.' },
    tamam: 'İsteğiniz hazır.', tamamMetin: 'Form doğrulandı. Bu bir öğrenci projesi olduğu için bilgileriniz hiçbir yere gönderilmedi ve saklanmadı.', yeni: 'Yeni istek yaz', ulas: 'Kliniğe ulaşın', calisma: 'Çalışma saatleri', adresB: 'Adres', acil: 'Acil durumda 112’yi arayın.',
    kayip: 'Çizgi burada bitiyor.', kayipMetin: 'Aradığınız sayfa taşınmış ya da hiç var olmamış. Bir önceki durağa dönelim.', eveDon: 'Ana sayfaya dön',
  },
  en: {
    atla: 'Skip to content', menu: 'Menu', menuAc: 'Open menu', menuKapat: 'Close menu', ana: 'Home', cizgiler: 'Lines', nasil: 'How it works', iletisim: 'Contact', randevu: 'Book a visit', dil: 'Language', dk: 'min', dakika: 'minutes', durak: 'stops',
    saatlerimiz: ['Weekdays 08:00-19:00', 'Saturday 09:00-14:00'], adres: 'Örnek Mah. Çizgi Sok. 1', sayfalar: 'Pages', klinik: 'Clinic',
    not: 'Çizgi Klinik is a fictional student project. It is not a real healthcare provider.', gorseller: 'Photos: W.carter (CC0) and Shixart1985 (CC BY 2.0), Wikimedia Commons.',
    h1: ['Follow the line,', 'know your turn.'], ziyaretKisa: { 'Consultation': 'Thirty minutes, no rush.', 'Your plan': 'Next steps, written down on your phone.' } as Record<string, string>, ornekKisa: 'sample schedule', heroKisa: 'Which room, how many minutes, what comes next: known before you arrive.', hero: 'Your visit is mapped before you arrive: which room, how many minutes, what comes next. Pick your time on the line.',
    hizmetSec: 'Choose a service', saatSec: 'Choose a time', ornek: 'Today, sample schedule', bugun: 'today', bitis: 'ends', yaklasik: 'about',
    ziyaret: ['One check-up,', 'five stops.'], koridorAlt: 'Empty hospital corridor with a red guide line running along the wall',
    sec: 'Choose your line.', secMetin: 'The longer the line, the longer the visit.',
    tel: ['While you wait,', 'know what for.'], telMetin: 'Inside the clinic, your phone shows your current stop. It tells you when it is your turn, and gives you the new time if there is a delay.', simdi: 'Now: Measurements', simdiMetin: '1 person ahead of you, about 6 minutes. (sample)', tansiyonAlt: 'Healthcare worker in blue scrubs fastening a digital wrist blood pressure monitor',
    kapanis: 'The next stop is yours.', durakBaslik: 'Your visit, stop by stop', once: 'Before you come', tupAlt: 'Sample tube with a red cap resting on an open palm, microscope behind',
    onceListe: [['Ask whether to fast', 'Some tests need it. Your booking confirmation will say.'], ['List your medication', 'Do not stop any medicine without asking your doctor.'], ['Bring earlier results', 'Paper or file, both are added at the welcome desk.']],
    nasilMetin: 'From booking to results, you always know the next stop.',
    adimlar: [['Before', 'Choose your line', 'Pick a service and a time. Your stops and their durations appear at once.', 'Fill in a short form', 'Symptoms, medication and history are not asked again at the clinic.'], ['At the clinic', 'Scan your code', 'There are no queue tickets. Your line opens on your phone.', 'Watch your stops', 'Room, waiting time and any new time after a delay are on screen.'], ['Back home', 'Read your result', 'Each value has a short, plain note from your doctor.', 'See the next stop', 'Your follow-up date and to-dos stay in one list.']],
    veri: ['Your data stays', 'on your line.'],
    sorular: [['Who can see my results?', 'You and the doctor who sees you. To share them with someone else, you give permission and can take it back at any time.'], ['What if I have no phone?', 'You get a card with your stops at the welcome desk. The coloured lines in the corridor show the same order.'], ['Can I change my booking?', 'Yes. Tap the time on your line and pick another open stop.'], ['Can a relative follow my visit?', 'Someone you allow can see your current stop. Seeing your results needs a separate approval.']],
    ilMetin: 'Tell us your line and your time, and we will plan the stops together.', ad: 'Full name', telefon: 'Phone', eposta: 'Email', hizmet: 'Line', saat: 'Time', mesaj: 'Anything to add', istege: '(optional)', onay: 'I understand this is a student project and my details will not be sent anywhere.', gonder: 'Send request',
    hata: { ad: 'Enter your first and last name.', telefon: 'Enter 10 or 11 digits, for example 0500 000 00 00.', eposta: 'Enter an email like name@site.com.', onay: 'Tick this box to continue.', ozet: 'The form was not sent. Fix the marked fields.' },
    tamam: 'Your request is ready.', tamamMetin: 'The form is valid. Because this is a student project, your details were not sent or stored anywhere.', yeni: 'Write a new request', ulas: 'Reach the clinic', calisma: 'Opening hours', adresB: 'Address', acil: 'In an emergency in Türkiye, call 112.',
    kayip: 'The line ends here.', kayipMetin: 'This page has moved or never existed. Let’s go back one stop.', eveDon: 'Back to home',
  },
};

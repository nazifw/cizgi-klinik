import type { Dil } from './icerik';
// Online on muayene simulasyonunun metinleri. Tani dili kullanilmaz; sonuc yalnizca ne goruldugunu soyler.
export const o = {
  tr: {
    baslik: 'Online ön muayene simülasyonu | Çizgi Klinik', aciklama: 'Evde deneyebileceğiniz beş duraklı göz ön muayenesi simülasyonu: harf yönü, renk ve çizgi testi. Tanı koymaz, hiçbir bilgi kaydedilmez.',
    h1: ['Online', 'ön muayene'], giris: 'Beş durak, yaklaşık 3 dakika. Bu bir simülasyondur, tanı koymaz ve göz muayenesinin yerini tutmaz.',
    tanitim: ['Evden başlayın.', 'Harfin yönünü bulun, renkleri ayırın, çizgilere bakın. Üç dakikalık online ön muayene simülasyonu, tanı koymaz.', 'Simülasyonu başlat'],
    duraklar: ['Hazırlık', 'Harf yönü', 'Renkler', 'Çizgiler', 'Özet'], durak: 'Durak', js: 'Bu simülasyon için tarayıcınızda JavaScript açık olmalı.',
    hazir: 'Ekranınızı ayarlayın', hazirMetin: 'Banka kartı büyüklüğünde bir kartı ekrana tutun. Çizilen kartın eni aynı olana kadar ayarı kaydırın.', kart: 'Kart', kartAyar: 'Kart genişliği',
    maddeler: ['Ekrandan yaklaşık 50 cm uzakta oturun.', 'Uzak ya da yakın gözlüğünüz varsa takın.', 'Odanın ışığını açın, ekran parlaklığını artırın.'], basla: 'Başla',
    harf: 'E’nin kolları hangi yöne bakıyor?', harfMetin: 'Butonları ya da klavyenin ok tuşlarını kullanın.', sag: 'Sağ göz', sol: 'Sol göz', kapatSol: 'Sol gözünüzü avucunuzla kapatın, bastırmayın.', kapatSag: 'Şimdi sağ gözünüzü kapatın.', yon: ['Sağ', 'Aşağı', 'Sol', 'Yukarı'], secemedim: 'Seçemiyorum', eAlt: 'Yönünü bulacağınız E harfi',
    renk: 'Noktaların içinde hangi sayı var?', renkMetin: 'İki gözünüz açık bakın. Birkaç saniye yeter.', renkAlt: 'Renkli noktalardan oluşan levha', levha: 'Levha', sayiYok: 'Sayı göremiyorum',
    cizgi: 'Ortadaki noktaya bakın. Çizgiler nasıl görünüyor?', cizgiMetin: 'Gözünüzü noktadan ayırmadan çevresindeki çizgileri fark etmeye çalışın.', cizgiAlt: 'Ortasında nokta olan kare ızgara', duz: 'Hepsi düz ve tam', bozuk: 'Bazıları dalgalı, bulanık ya da eksik',
    ozet: 'Simülasyon özetiniz', satir: (a: number, b: number) => `${b} harften ${a} doğru`, levhaSon: (a: number, b: number) => `${b} levhadan ${a} doğru`, sonuc: ['Zorlandığınız bir durak görünmüyor.', 'Bazı duraklarda zorlandınız.', 'Çizgilerde bozulma işaretlediniz.'],
    sonucMetin: ['Bu, gözlerinizin sağlıklı olduğunu göstermez. Göz tansiyonu ve göz dibi yalnızca muayenede ölçülür.', 'Bunun nedeni ekran, ışık ya da mesafe de olabilir. Emin olmak için göz muayenesi olun.', 'Bu görüntü yeniyse ya da arttıysa beklemeyin, en kısa sürede bir göz hekimine görünün.'],
    not: 'Yanıtlarınız kaydedilmez ve gönderilmez, sayfayı kapatınca silinir.', randevu: 'Göz muayenesi randevusu al', bastan: 'Baştan başla',
    acil: 'Ani görme kaybı, şiddetli göz ağrısı, ışık çakmaları ya da göz yaralanmasında bu testi yapmayın; hemen acil servise gidin.',
  },
  en: {
    baslik: 'Online eye check simulation | Çizgi Klinik', aciklama: 'A five-stop eye check simulation to try at home: letter direction, colour and line tests. It does not diagnose and nothing is stored.',
    h1: ['Online', 'eye check'], giris: 'Five stops, about 3 minutes. This is a simulation. It does not diagnose and does not replace an eye exam.',
    tanitim: ['Start at home.', 'Find the letter’s direction, tell colours apart, look at the lines. A three-minute simulation that does not diagnose.', 'Start the simulation'],
    duraklar: ['Set-up', 'Direction', 'Colours', 'Lines', 'Summary'], durak: 'Stop', js: 'This simulation needs JavaScript to be turned on in your browser.',
    hazir: 'Set up your screen', hazirMetin: 'Hold a bank card against the screen. Move the slider until the drawn card is just as wide.', kart: 'Card', kartAyar: 'Card width',
    maddeler: ['Sit about 50 cm from the screen.', 'Wear your glasses if you have them.', 'Turn the room light on and the screen brightness up.'], basla: 'Start',
    harf: 'Which way do the arms of the E point?', harfMetin: 'Use the buttons or your arrow keys.', sag: 'Right eye', sol: 'Left eye', kapatSol: 'Cover your left eye with your palm, without pressing.', kapatSag: 'Now cover your right eye.', yon: ['Right', 'Down', 'Left', 'Up'], secemedim: 'I can’t tell', eAlt: 'The letter E whose direction you are looking for',
    renk: 'Which number is inside the dots?', renkMetin: 'Keep both eyes open. A few seconds is enough.', renkAlt: 'A plate made of coloured dots', levha: 'Plate', sayiYok: 'I see no number',
    cizgi: 'Look at the dot in the middle. How do the lines look?', cizgiMetin: 'Keep your eye on the dot and notice the lines around it.', cizgiAlt: 'A square grid with a dot in the centre', duz: 'All straight and complete', bozuk: 'Some are wavy, blurred or missing',
    ozet: 'Your simulation summary', satir: (a: number, b: number) => `${a} of ${b} letters correct`, levhaSon: (a: number, b: number) => `${a} of ${b} plates correct`, sonuc: ['No stop looked difficult.', 'Some stops were difficult.', 'You marked distorted lines.'],
    sonucMetin: ['This does not mean your eyes are healthy. Eye pressure and the back of the eye can only be checked in an exam.', 'Your screen, light or distance may be the reason. Have an eye exam to be sure.', 'If this is new or getting worse, do not wait: see an eye doctor as soon as you can.'],
    not: 'Your answers are not stored or sent. They disappear when you close the page.', randevu: 'Book an eye exam', bastan: 'Start again',
    acil: 'With sudden loss of sight, severe eye pain, flashes of light or an eye injury, do not take this test. Go to an emergency department now.',
  },
} satisfies Record<Dil, unknown>;
export const E_YOLU = 'M0 0H5V1H1V2H5V3H1V4H5V5H0Z';

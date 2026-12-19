import type { BlogArticle } from "@/lib/blog/types";

// Turkish: all 12 guides. Links to other guides use "/blog/@<id>" (see lib/blog/index.ts).
const posts: BlogArticle[] = [
  {
    id: "dissertation-structure",
    slug: "tez-nasil-yapilandirilir",
    title: "Tez nasıl yapılandırılır: bölüm bölüm rehber",
    description:
      "Standart tez yapısının bölüm bölüm açıklaması; her bölümün tipik kelime sayısı ve jürinin her bölümde neye baktığı.",
    body: `
Lisans bitirme projesi, yüksek lisans tezi ya da doktora tezi yazıyor olun, çoğu tez aynı temel yapıyı izler. Her bölüme neyin girdiğini ve yaklaşık ne uzunlukta olması gerektiğini bilmek, tüm projeyi planlamayı kolaylaştırır. Her zaman önce bölümünüzün tez yazım kılavuzuna bakın: bu rehberle çeliştiği yerlerde kılavuz geçerlidir.

## Standart tez yapısı

Tipik bir ampirik tez, şu sırayla şu bölümlerden oluşur:

1. Kapak sayfası
2. Özet
3. Teşekkür (isteğe bağlı)
4. İçindekiler, şekil ve tablo listeleri
5. Giriş
6. Literatür taraması
7. Yöntem
8. Bulgular
9. Tartışma
10. Sonuç
11. Kaynakça
12. Ekler

Beşerî bilimlerde yöntem, bulgular ve tartışma bölümlerinin yerini genellikle her biri argümanın bir kısmını geliştiren tematik bölümler alır. Giriş, sonuç ve kaynakça aynı kalır.

## Özet

Özet, tezin tamamının 150 ila 300 kelimelik bir özetidir. Araştırma sorusunu, onu nasıl incelediğinizi, temel bulguları ve ne anlama geldiklerini belirtir. Özeti en son, ne bulduğunuzu tam olarak bildiğinizde yazın.

## Giriş (kelime sayısının yaklaşık %10'u)

Giriş, okuyucuya neyi incelediğinizi ve bunun neden önemli olduğunu anlatır. Genellikle şunları içerir:

- konunun arka planı ve bağlamı
- araştırma problemi veya boşluk
- amacınız ve araştırma soruları veya hipotezler
- çalışmanın önemi
- sonraki bölümlerin kısa bir özeti

> **İpucu:** girişi her bölüm için bir cümleyle bitirin. Jüri, tezin vaat ettiğini yerine getirip getirmediğini kontrol etmek için bu yol haritasını kullanır.

## Literatür taraması (yaklaşık %20–30)

Literatür taraması, neyin zaten bilindiğini ve çalışmanızın nereye oturduğunu gösterir. Güçlü bir tarama, özetlerin listesi olarak değil, tema veya tartışmaya göre düzenlenir ve araştırmanızın dolduracağı boşluğu belirleyerek biter. [Literatür taraması nasıl yazılır](/blog/@literature-review) rehberimiz bunu adım adım açıklar.

## Yöntem (yaklaşık %10–15)

Yöntem bölümü, araştırma sorunuzu nasıl yanıtladığınızı ve bu yaklaşımın neden uygun olduğunu açıklar. Araştırma desenini (nitel, nicel veya karma), katılımcıları ya da kaynakları ve nasıl seçtiğinizi, veri toplamayı, veri analizini ve etik hususları ele alın. Jürinin sonuçlarınızın ne kadar güvenilir olduğunu değerlendirebilmesi için her seçimi gerekçelendirin ve sınırlılıklarını kabul edin.

## Bulgular (yaklaşık %15–20)

Bulduklarınızı henüz yorumlamadan sunun. Verileri daha anlaşılır kıldığı yerlerde tablo ve şekil kullanın ve her birine metinde atıfta bulunun. Nitel araştırmalarda bu bölüm genellikle temalara göre düzenlenir ve kanıt olarak alıntılar kullanılır.

## Tartışma (yaklaşık %15–20)

Tartışma bulgularınızı yorumlar. Ne anlama geldiklerini, literatür taramanızdaki çalışmalarla nasıl karşılaştırıldıklarını, sizi neyin şaşırttığını ve nedenini, çalışmanızın sınırlılıklarını açıklayın. En yüksek notlar genellikle burada kazanılır ya da kaybedilir, çünkü bu bölüm kendi çalışmanız hakkında eleştirel düşünüp düşünemediğinizi gösterir.

## Sonuç (yaklaşık %5–10)

Sonuç, araştırma sorunuzu doğrudan yanıtlar ve temel bulguları özetler. Ardından çalışmanızın katkısını açıklayın ve uygulamaya yönelik öneriler veya gelecek araştırmalar için tavsiyeler sunun. Burada yeni veri vermeyin.

## Kaynakça ve ekler

Atıf yaptığınız her kaynağı, bölümünüzün istediği kaynak gösterme stilinde listeleyin ([APA, Harvard, MLA ve Chicago](/blog/@citation-styles) rehberimize bakın). Ekler, çalışmanızı destekleyen ama ana metni bölecek materyalleri içerir: anketler, görüşme formları, onam formları, ham veriler veya ek tablolar.

## Her bölüm ne uzunlukta olmalı?

10.000 kelimelik bir yüksek lisans tezi için yaygın bir dağılım şöyledir:

- Giriş: 1.000 kelime
- Literatür taraması: 2.500 kelime
- Yöntem: 1.500 kelime
- Bulgular: 2.000 kelime
- Tartışma: 2.000 kelime
- Sonuç: 1.000 kelime

Özet, kaynakça ve ekler genellikle kelime sınırına dahil edilmez, ancak kılavuzunuzu kontrol edin.

## Kaçınılması gereken yaygın hatalar

- Çalışmaları karşılaştırmak yerine tek tek anlatan bir literatür taraması.
- Bulguları ve yorumu aynı bölümde karıştırmak (bölümünüz birleşik bir bölüm istemedikçe).
- Araştırma sorusunu hiçbir zaman gerçekten yanıtlamayan bir sonuç.
- Özeti ve girişi son geceye bırakmak: jürinin ilk okuduğu kısımlar bunlardır.

Tek bir bölümde ya da tezin tamamında desteğe ihtiyacınız varsa, yazarlarımız alanınızda yüksek lisans ve doktora derecesine sahiptir. [Doktora tezi yazım hizmetimizin](/services/dissertation) nasıl çalıştığını görün.
`,
  },
  {
    id: "literature-review",
    slug: "literatur-taramasi-nasil-yazilir",
    title: "6 adımda literatür taraması nasıl yazılır",
    description:
      "Literatür taraması yazmak için adım adım rehber: kaynak bulma, temalara göre düzenleme, eleştirel yazma ve araştırma boşluğunu gösterme.",
    body: `
Literatür taraması, konunuzla ilgili mevcut araştırmaların eleştirel bir özetidir. Bağımsız bir ödev ya da bir tezin bölümü olabilir. Görevi okuduğunuz her şeyi listelemek değil, okuyucuya neyin bilindiğini, neyin tartışmalı olduğunu ve neyin hâlâ eksik olduğunu göstermektir; böylece kendi araştırmanız net bir yere oturur.

## İyi bir literatür taraması ne yapar

Güçlü bir literatür taraması:

- konudaki temel kuramları, bulguları ve tartışmaları haritalar
- çalışmaları tek tek özetlemek yerine karşılaştırır ve değerlendirir
- araştırmalardaki bir boşluğu, çelişkiyi veya zayıflığı belirler
- çalışmanızın bu boşluğu nasıl ele alacağını açıklar

## Adım 1: Kapsamı belirleyin

Araştırma sorunuzdan başlayın ve taramanın neyi kapsaması gerektiğine karar verin. Net sınırlar koyun: hangi yıllar, hangi ülkeler veya gruplar, hangi çalışma türleri. Dar ve iyi tanımlanmış bir kapsam, her şeyi kapsamaya çalışmaktan daha keskin bir tarama ortaya çıkarır.

## Adım 2: Kaynakları sistematik olarak arayın

Genel arama motorları yerine akademik veri tabanlarını kullanın. İyi başlangıç noktaları: Google Scholar, kütüphane kataloğunuz ve PubMed (sağlık), PsycINFO (psikoloji), ERIC (eğitim), Scopus veya Web of Science gibi alan veri tabanları; Türkçe çalışmalar için YÖK Ulusal Tez Merkezi ve DergiPark. Arama terimlerinizi not edin ve AND, OR ve NOT ile birleştirin. Daha fazla kaynak bulmak için en ilgili makalelerin kaynakçalarına bakın.

> **İpucu:** her kaynak için yazar, yıl, amaç, yöntem, temel bulgular ve sınırlılıkları içeren basit bir tablo tutun. Yazmaya başladığınızda size saatler kazandırır.

## Adım 3: Bulduklarınızı değerlendirin

Her kaynak aynı ağırlığı hak etmez. Hakemli dergi makalelerini ve akademik kitapları tercih edin, her çalışmanın ne kadar güncel olduğunu kontrol edin, örneklem büyüklüğüne ve yöntemlere bakın. Sınırlılıkları not edin: araştırma boşluğu çoğu zaman orada ortaya çıkar.

## Adım 4: Temaları, tartışmaları ve boşlukları belirleyin

Notlarınızı okuyun ve çalışmaları gruplayın. Şunları arayın:

- birçok çalışmada görünen **temalar**
- araştırmacıların anlaşamadığı **tartışmalar**
- konunun zaman içinde nasıl çalışıldığına dair **eğilimler**
- **boşluklar**: yeterince çalışılmamış gruplar, bağlamlar veya sorular

## Adım 5: Bir yapı seçin

Literatür taramasını düzenlemenin üç yaygın yolu vardır:

- **Tematik:** her tema veya tartışma için bir bölüm. En yaygın ve genellikle en iyi seçenektir.
- **Kronolojik:** konudaki araştırmaların zaman içinde nasıl geliştiği.
- **Yöntemsel:** çalışmaları kullandıkları yöntemlere göre gruplamak.

Hangisini seçerseniz seçin, taramanın kapsamını belirten kısa bir giriş ve boşluğu özetleyen bir sonuç ekleyin.

## Adım 6: Betimleyici değil eleştirel yazın

Geçer not ile yüksek not arasındaki fark eleştirel yazımdır. Şu betimleyici cümleyi:

*Smith (2019), uzaktan çalışmanın verimliliği artırdığını buldu.*

eleştirel olanla karşılaştırın:

*Smith (2019) uzaktan çalışanlarda daha yüksek verimlilik bildirmiş olsa da çalışma tek bir şirketten alınan öz bildirim verilerine dayanıyordu ve nesnel ölçütler kullanan sonraki araştırmalar karışık sonuçlar buldu (Lee ve Park, 2022).*

İkinci cümle kanıtı değerlendirir, iki çalışmayı birbirine bağlar ve bir boşluğa işaret eder. Paragraflarınızın çoğunun böyle çalışmasını hedefleyin.

## Sistematik mi anlatı derleme mi?

**Anlatı derleme**, araştırmaların geniş ve tematik bir özetini sunar; ödevler ve tez bölümleri için olağan seçimdir. **Sistematik derleme** önceden belirlenmiş bir arama stratejisi ve dahil etme ölçütleri izler, genellikle bir PRISMA akış şemasıyla raporlanır ve sağlık bilimlerinde yaygındır. Ödevinizin hangisini istediğini kontrol edin. [Literatür taraması ile sistematik derleme arasındaki fark](/blog/@systematic-review) rehberimiz bunu ayrıntılı anlatır.

## Literatür taraması ne uzunlukta olmalı?

Bir tezde literatür taraması genellikle toplam kelime sayısının %20 ila %30'udur: 10.000 kelimelik bir yüksek lisans tezi için yaklaşık 2.000 ila 3.000 kelime. Bağımsız taramaların uzunluğu çok değişir; ödev talimatınıza uyun.

## Teslim etmeden önce kontrol listesi

- Her bölüm araştırma sorunuza bağlanıyor mu?
- Çalışmaları yalnızca özetlemekle kalmayıp karşılaştırdınız ve değerlendirdiniz mi?
- Araştırma boşluğu sonda açıkça belirtilmiş mi?
- Tüm kaynaklar istenen stilde doğru gösterilmiş mi?

Taramanızı bir uzmanın yazmasını veya geliştirmesini isterseniz, [literatür taraması yazım hizmetimiz](/services/literature-review) yüksek lisans ve doktora sahibi yazarlarca yürütülür. Taramanın genel resimdeki yeri için [tez nasıl yapılandırılır](/blog/@dissertation-structure) yazımıza bakın.
`,
  },
  {
    id: "citation-styles",
    slug: "apa-harvard-mla-chicago-kaynak-gosterme",
    title: "APA, Harvard, MLA mı Chicago mu? Kaynak gösterme stilleri",
    description:
      "Başlıca kaynak gösterme stillerinin karşılaştırması; APA 7, Harvard, MLA 9 ve Chicago için metin içi atıf ve kaynakça örnekleri ve hangi alanların hangisini kullandığı.",
    body: `
Kaynak gösterme stili, bilginizin nereden geldiğini göstermek için bir kurallar bütünüdür: bir kaynağa metin içinde nasıl atıf yapacağınız ve onu kaynakçada nasıl listeleyeceğiniz. Doğru stili tutarlı biçimde kullanmak puan kazanmanın kolay bir yoludur; yanlış kullanmak ise puan kaybetmenin kolay bir yolu. Hangi stili kullanacağınıza bölümünüz veya dergi karar verir, bu yüzden önce her zaman ödev talimatınıza bakın.

## Başlıca kaynak gösterme stillerine genel bakış

- **APA (7. baskı):** psikoloji, eğitim, hemşirelik, işletme ve sosyal bilimler.
- **Harvard:** Birleşik Krallık ve Avustralya'da birçok alanda yaygın. Tek bir resmî sürümü yoktur; üniversitenizin kılavuzuna uyun.
- **MLA (9. baskı):** edebiyat, diller ve beşerî bilimler.
- **Chicago:** tarih ve bazı beşerî bilimler (dipnot ve kaynakça) ya da fen ve sosyal bilimler (yazar-tarih).
- **Vancouver:** tıp ve sağlık bilimleri, numaralı kaynaklarla.
- **IEEE:** mühendislik ve bilgisayar bilimi, yine numaralı.
- **OSCOLA:** Birleşik Krallık'ta hukuk, dipnotlarla.

## APA 7. baskı

APA, metin içinde yazarın soyadını ve yılı kullanır.

- Metin içi: (Smith, 2020) veya Smith (2020), ... olduğunu savunur
- Doğrudan alıntı: (Smith, 2020, s. 45)
- Kitap: Smith, J. (2020). *Title of the book*. Publisher.
- Dergi makalesi: Smith, J., & Lee, K. (2021). Title of the article. *Journal Name, 12*(3), 45–60. https://doi.org/...

## Harvard

Harvard da yazar-tarih stilidir, ancak noktalama üniversiteye göre değişir.

- Metin içi: (Smith 2020) veya (Smith 2020, p. 45)
- Kitap: Smith, J. (2020) *Title of the book*. London: Publisher.
- Dergi makalesi: Smith, J. and Lee, K. (2021) 'Title of the article', *Journal Name*, 12(3), pp. 45–60.

## MLA 9. baskı

MLA, yıl olmadan yazarın soyadını ve sayfa numarasını kullanır.

- Metin içi: (Smith 45)
- Kitap: Smith, John. *Title of the Book*. Publisher, 2020.
- Dergi makalesi: Smith, John, and Kim Lee. "Title of the Article." *Journal Name*, vol. 12, no. 3, 2021, pp. 45–60.

Kaynak listesine "Works Cited" denir.

## Chicago

Chicago'nun iki sistemi vardır. **Dipnot ve kaynakça** sisteminde kaynaklara numaralı dipnotlarla atıf yaparsınız:

- Dipnot: 1. John Smith, *Title of the Book* (London: Publisher, 2020), 45.
- Kaynakça: Smith, John. *Title of the Book*. London: Publisher, 2020.

**Yazar-tarih** sisteminde metin içi atıf (Smith 2020, 45) şeklindedir, Harvard'a benzer.

## Numaralı stiller: Vancouver ve IEEE

Numaralı stillerde her kaynak, ilk atıf sırasına göre [1] veya (1) gibi bir numara alır ve kaynakça alfabetik değil bu numara sırasına göre dizilir. Kısa ve öz oldukları için tıp ve mühendislik bunları tercih eder.

## Doğru stil nasıl seçilir

1. Ödev talimatınıza veya ders kılavuzunuza uyun.
2. Hiçbir şey belirtilmemişse hocanıza sorun ya da alanınızda en yaygın stili kullanın.
3. Çalışma boyunca tek bir stili tutarlı biçimde kullanın.

## Kusursuz kaynaklar için ipuçları

- Bir kaynağı bulur bulmaz tüm bilgileri (yazarlar, yıl, başlık, dergi, cilt, sayfalar, DOI) kaydedin.
- Zotero, Mendeley veya EndNote gibi bir kaynak yönetim programı kullanın ama çıktısını kontrol edin: otomatik biçimlendirme çoğu zaman küçük hatalar içerir.
- Her metin içi atıf kaynakçada yer almalı, kaynakçadaki her kaynağa da metinde atıf yapılmalıdır.
- Küçük ayrıntılara dikkat edin: italikler, büyük harfler ve öğelerin sırası notlandırmada önemlidir.

Yazarlarımızın teslim ettiği her çalışma, APA ve Harvard'dan OSCOLA ve IEEE'ye kadar seçtiğiniz stilde kaynaklandırılır. [Araştırma makalesi yazım hizmetimize](/services/research) göz atın ya da [literatür taraması nasıl yazılır](/blog/@literature-review) rehberimizi okuyun.
`,
  },
  {
    id: "research-proposal",
    slug: "arastirma-onerisi-nasil-yazilir",
    title: "Araştırma önerisi nasıl yazılır: yapı ve örnekler",
    description:
      "Yüksek lisans, doktora veya fon başvurusu için araştırma önerisinde bölüm bölüm nelerin yer alması gerektiği ve onu ikna edici kılmanın yolları.",
    body: `
Araştırma önerisi neyi çalışmak istediğinizi, bunun neden önemli olduğunu ve nasıl yapacağınızı ortaya koyar. Doktoraya başvurmak, tez konunuzu onaylatmak veya araştırma fonu almak için gerekebilir. İyi bir öneri, okuyucuyu sorunuzun yanıtlanmaya değer ve planınızın gerçekçi olduğuna ikna eder.

## Araştırma önerisinin göstermesi gerekenler

Uzunluğu ne olursa olsun, öneri okuyucuyu üç şeye ikna etmelidir:

- **Önem:** soru önemlidir ve henüz tam olarak yanıtlanmamıştır.
- **Bağlam:** konudaki mevcut araştırmaları biliyorsunuz.
- **Uygulanabilirlik:** yöntemleriniz ve zaman planınız soruyu gerçekçi biçimde yanıtlayabilir.

## Araştırma önerisinin yapısı

Çoğu öneri bu yapıyı izler; ancak üniversiteler ve fon kuruluşları çoğu zaman kendi şablonlarını verir.

## 1. Başlık

Konuyu ve odağı okuyucuya bildiren net ve belirli bir çalışma başlığı. Örneğin: "Uzaktan çalışmanın küçük teknoloji şirketlerinde çalışan iyi oluşuna etkisi".

## 2. Giriş ve arka plan

Konuyu ve bağlamını tanıtın, problemi açıklayın ve neden şimdi önemli olduğunu gösterin. Bu bölümü kısa bir problem tanımıyla bitirin: tam olarak neyin henüz bilinmediğini belirten bir iki cümle.

## 3. Amaçlar, hedefler ve araştırma soruları

Çalışmanın genel amacını belirtin, sonra bunu belirli hedeflere veya araştırma sorularına ayırın. İyi araştırma soruları odaklı, araştırılabilir ve zamanınız ile kaynaklarınız içinde yanıtlanabilir olmalıdır. Nicel çalışmalarda bunların yerine hipotezler de yazabilirsiniz.

## 4. Literatür taraması

En önemli çalışmaları ve kuramları özetleyin, nerede uyuştuklarını ve ayrıştıklarını gösterin ve araştırmanızın dolduracağı boşluğu belirleyin. Öneride bu bölüm tezdekinden kısadır: sorunuzla en doğrudan ilgili çalışmalara odaklanın. [Literatür taraması nasıl yazılır](/blog/@literature-review) rehberimiz onu betimleyici değil eleştirel kılmayı anlatır.

## 5. Yöntem

Araştırma sorularınızı nasıl yanıtlayacağınızı açıklayın:

- araştırma deseni (nitel, nicel veya karma) ve neden uygun olduğu
- katılımcılar, veriler veya kaynaklar ve bunları nasıl seçeceğiniz
- veri toplama yöntemleri (anketler, görüşmeler, deneyler, belgeler)
- veri analizi yöntemleri (örneğin istatistiksel testler veya tematik analiz)
- pratik sınırlılıklar ve bunlarla nasıl başa çıkacağınız

## 6. Etik hususlar

Araştırmanız insanları içeriyorsa, bilgilendirilmiş onamı nasıl alacağınızı, anonimliği nasıl koruyacağınızı ve verileri nasıl güvenle saklayacağınızı açıklayın. Etik kurul onayına ihtiyacınız olup olmadığını belirtin.

## 7. Zaman planı

Gerçekçi bir takvim, okuyucuya zamanında bitirebileceğinizi gösterir. Basit bir tablo veya aşama listesi işe yarar; örneğin: literatür taraması (1–3. aylar), veri toplama (4–6. aylar), analiz (7–8. aylar), yazım (9–12. aylar).

## 8. Önem ve beklenen sonuçlar

Araştırmanızın neye katkı sağlayacağını açıklayın: yeni bilgi, bir problemin daha iyi anlaşılması veya uygulamaya yönelik öneriler. Kendinize güvenin ama gerçekçi olun.

## 9. Kaynakça

Atıf yaptığınız her kaynağı istenen stilde listeleyin. Hangisini kullanacağınızdan emin değilseniz [kaynak gösterme stilleri](/blog/@citation-styles) rehberimize bakın.

## Araştırma önerisi ne uzunlukta olmalı?

Amaca bağlıdır. Tez önerisi çoğu zaman 1.000 ila 2.000 kelime, yüksek lisans veya doktora başvurusu önerisi 1.500 ila 3.000 kelimedir; fon önerisi daha uzun olabilir. Kelime sınırına tam olarak uyun: aşmak nadiren işe yarar.

## İkna edici bir öneri için ipuçları

- Soruyu dar tutun. Odaklı bir soruyu iyi yanıtlamak daha kolaydır.
- Her yöntemi bir araştırma sorusuna bağlayın.
- Boşluğu açıkça gösterin. Değerlendiriciler neyin yeni olduğunu bilmek ister.
- Açık yazın ve jargondan kaçının. Okuyucu tam olarak sizin konunuzda uzman olmayabilir.
- Göndermeden önce danışmanınıza veya bir arkadaşınıza okutun.

Fikrinizi güçlü bir öneriye dönüştürmek için yardım mı lazım? [Araştırma önerisi yazım hizmetimiz](/services/research-proposal), alanınızda doktora sahibi yazarlarca yürütülür. Öneriniz onaylandıktan sonra [tez nasıl yapılandırılır](/blog/@dissertation-structure) rehberimiz bir sonraki adımı planlamanıza yardımcı olur.
`,
  },
  {
    id: "essay-introduction",
    slug: "makale-girisi-nasil-yazilir",
    title: "Akademik yazının girişi nasıl yazılır (örneklerle)",
    description:
      "Üç bölümde güçlü bir giriş yazmak: dikkat çekici bir açılış, bağlam ve net bir tez cümlesi; örnekler ve yaygın hatalarla.",
    body: `
Giriş, değerlendiricinin ilk okuduğu kısımdır ve yazınızın geri kalanını nasıl okuyacağını şekillendirir. Güçlü bir giriş, yazınızın tam olarak neyi ve nasıl savunacağını söyler. İyi haber şu ki iyi girişlerin çoğu aynı basit kalıbı izler.

## Girişin üç bölümü

Net bir giriş, üç adımda genelden özele ilerler:

1. **Açılış:** okuyucuyu konuya çeken ilk cümle.
2. **Bağlam:** okuyucunun ihtiyaç duyduğu arka plan ve temel kavramlar.
3. **Tez cümlesi:** ana argümanınız ve ardından yazının kısa bir planı.

## Adım 1: Konuyla ilgili bir açılışla başlayın

Açılış, sırf etki yaratmak için değil, sorunuzla ilgili olmalıdır. Etkili akademik açılışlar arasında çarpıcı bir olgu veya istatistik, bir tartışmanın kısa bir ifadesi ya da konunun neden önemli olduğuna dair net bir iddia yer alır.

*Zayıf:* "İnsanlar var olduğundan beri çalışmaktadır."

*Daha iyi:* "2020'den bu yana birçok ülkede haftada en az bir gün uzaktan çalışan çalışanların oranı keskin biçimde arttı ve kurumların personelini yönetme biçimini dönüştürdü."

> **İpucu:** bir istatistik kullanırsanız, yazının başka her yerinde olduğu gibi kaynağını gösterin.

## Adım 2: Bağlamı verin

Ardından okuyucuya argümanınızı izlemesi için gereken arka planı verin. Konuyu kısaca açıklayın, temel kavramları tanımlayın ve yazınızın ele aldığı tartışmayı veya problemi gösterin. Kısa tutun: genellikle bir ila üç cümle yeterlidir. Ayrıntılı tartışmanın yeri gelişme bölümüdür.

## Adım 3: Net bir tez cümlesi yazın

Tez cümlesi, girişinizdeki en önemli cümledir. Soru hakkındaki tutumunuzu belirtir ve okuyucuya neyi savunacağınızı söyler. İyi bir tez belirli, tartışılabilir ve soruyu doğrudan yanıtlayan bir tezdir. Daha fazla örnek için [tez cümlesi nasıl yazılır](/blog/@thesis-statement) rehberimize bakın.

*Zayıf:* "Bu yazı uzaktan çalışmayı tartışacaktır."

*Daha iyi:* "Bu yazı, uzaktan çalışmanın bireysel görevlerde verimliliği artırdığını ancak iş birliğini ve yeni çalışanların eğitimini zayıflattığını, bu nedenle hibrit modellerin çoğu kurum için en etkili seçenek olduğunu savunmaktadır."

## Adım 4: Yapıyı özetleyin

Girişi, okuyucuya yazının nasıl düzenlendiğini anlatan bir iki cümleyle bitirin: "Öncelikle bu yazı ... inceler. Ardından ... ele alır. Son olarak ... savunur." Bu yol haritası özellikle uzun yazılarda faydalıdır ve birçok üniversite ödevinde beklenir.

## Tam bir örnek

*2020'den bu yana birçok ülkede haftada en az bir gün uzaktan çalışan çalışanların oranı keskin biçimde arttı ve kurumların personelini yönetme biçimini dönüştürdü. Destekçiler uzaktan çalışmanın verimliliği ve iyi oluşu artırdığını savunurken, eleştirmenler ekip çalışmasını ve şirket kültürünü zayıflattığı konusunda uyarıyor. Bu yazı, uzaktan çalışmanın bireysel görevlerde verimliliği artırdığını ancak iş birliğini ve yeni çalışanların eğitimini zayıflattığını, bu nedenle hibrit modellerin çoğu kurum için en etkili seçenek olduğunu savunmaktadır. Öncelikle verimliliğe ilişkin kanıtları inceler; ardından iş birliği üzerindeki etkileri ele alır; son olarak hibrit çalışmayı bir uzlaşma olarak değerlendirir.*

## Giriş ne uzunlukta olmalı?

Genel bir kural olarak giriş, yazının yaklaşık %10'u olmalıdır: 1.000 kelimelik bir yazı için yaklaşık 100 kelime, 2.500 kelimelik bir yazı için 200 ila 250 kelime.

## Kaçınılması gereken yaygın hatalar

- Sözlük tanımıyla veya fazla genel bir ifadeyle başlamak.
- Soruyu yanıtlamadan tekrar etmek.
- Argüman ortaya koymak yerine yalnızca konuyu duyuran bir tez.
- Gelişme paragraflarına ait ayrıntılı kanıtlara yer vermek.
- Yazıda hiç tartışılmayan noktalar vaat etmek.

> **İpucu:** birçok öğrenci girişi en son yazar. Yazınızın neyi savunduğunu tam olarak bildiğinizde, tez cümlesini ve planı yazmak çok daha kolaydır.

## Hızlı kontrol listesi

- İlk cümle doğrudan soruyla ilgili mi?
- Bağlamı açıkladınız ve temel kavramları tanımladınız mı?
- Teziniz soruyu yanıtlıyor ve net bir tutum alıyor mu?
- Plan, gelişme paragraflarınızın sırasıyla uyuşuyor mu?

Yazınızı bir uzmanın yazmasını veya geliştirmesini isterseniz, [makale yazım hizmetimiz](/services/essay) sizi alanınızdaki bir yazarla eşleştirir. Daha uzun projeler için [tez nasıl yapılandırılır](/blog/@dissertation-structure) rehberimize bakın.
`,
  },
  {
    id: "dissertation-length",
    slug: "tez-kac-sayfa-olmali",
    title: "Tez kaç sayfa olmalı? Seviyeye göre kelime ve sayfa sayısı",
    description:
      "Lisans, yüksek lisans ve doktora tezlerinin tipik uzunlukları, bir sayfaya kaç kelime sığdığı ve kelime sayısının bölümlere nasıl dağıtılacağı.",
    body: `
Tek bir yanıt yoktur, çünkü her üniversite kendi sınırını belirler. Ancak tez uzunlukları seviyeye ve ülkeye göre oldukça öngörülebilir aralıklarda kalır ve kelime sayınızı bildiğinizde her bölümü planlayabilirsiniz. Son söz her zaman bölümünüzün kılavuzundadır: bir sınır veriyorsa, kaynakça ve eklerin sayılıp sayılmadığına dair kurallar dahil, ona uyun.

## Seviyeye göre tipik tez uzunluğu

Birleşik Krallık'ta ve Avrupa'nın büyük kısmında olağan aralıklar şunlardır (İngilizce tezler için):

- **Lisans bitirme tezi:** 8.000 ila 12.000 kelime, yaklaşık 30 ila 45 çift aralıklı sayfa
- **Yüksek lisans tezi:** 12.000 ila 20.000 kelime, yaklaşık 45 ila 75 sayfa
- **Doktora tezi:** 70.000 ila 100.000 kelime, yaklaşık 250 ila 350 sayfa

ABD'de yüksek lisans tezi çoğu zaman 40 ila 80 sayfa, doktora tezi 150 ila 300 sayfadır ve alanlar arasında büyük farklar vardır. Fen ve mühendislik tezleri kelime olarak daha kısa ama tablo ve şekil açısından zengin olma eğilimindedir; beşerî bilimler tezleri genellikle en uzun olanlardır. Türkiye'de yüksek lisans tezleri çoğunlukla 60 ila 120 sayfa, doktora tezleri 150 ila 300 sayfa arasındadır.

## Bir sayfa kaç kelimedir?

12 punto Times New Roman yazı tipi ve 2,5 cm kenar boşluklu standart bir akademik sayfa yaklaşık şunları alır:

- çift satır aralığıyla (2.0) **275 İngilizce kelime**
- 1,5 satır aralığıyla **yaklaşık 410 kelime**
- tek satır aralığıyla (1.0) **yaklaşık 550 kelime**

Başlıklar, tablolar, şekiller ve blok alıntılar sayfa başına kelime sayısını azaltır; bu yüzden birkaç şekil içeren 10.000 kelimelik bir tez kolayca 40 sayfayı aşabilir.

> **İpucu:** sayfaya göre değil kelimeye göre planlayın. Yazı tipini veya aralığı değiştirdiğinizde kelime sayısı değişmez ve çoğu üniversite sınırı kelime olarak belirler.

## Kelime sayısını bölümlere dağıtmak

Ampirik bir tez için yaygın bir dağılım şöyledir:

1. Giriş: yaklaşık %10
2. Literatür taraması: %20 ila 30
3. Yöntem: %10 ila 15
4. Bulgular: %15 ila 20
5. Tartışma: %15 ila 20
6. Sonuç: %5 ila 10

12.000 kelimelik bir yüksek lisans tezi için bu, kabaca 1.200 kelime giriş, 3.000 literatür taraması, 1.500 yöntem, 2.200 bulgular, 2.500 tartışma ve 900 sonuç demektir. [Tez nasıl yapılandırılır](/blog/@dissertation-structure) rehberimiz bu bölümlerin her birine neyin girdiğini açıklar.

## Kelime sınırına neler dahildir?

Çoğu üniversite, girişin ilk kelimesinden sonucun son kelimesine kadar her şeyi, metin içi atıflar ve tartışma içeren dipnotlar dahil sayar. Genellikle şunları saymaz:

- kapak sayfası, özet ve teşekkür
- içindekiler ve şekil listeleri
- kaynakça
- ekler

Tablolar ve şekil açıklamaları değişkendir: bazı bölümler sayar, bazıları saymaz. Kılavuz bir şey söylemiyorsa tahmin etmek yerine danışmanınıza sorun.

## Sınırın üstüne veya altına çıkabilir misiniz?

Birçok üniversite her iki yönde %10'luk bir pay tanır. Daha fazla aşmak puan kaybettirebilir veya jürinin sınıra geldiğinde okumayı bırakması anlamına gelebilir; belirgin biçimde kısa kalmak ise genellikle analizin yüzeysel olduğunu gösterir. Çok aştıysanız literatür taramasındaki tekrarları kısaltın ve ham verileri eklere taşıyın. Kısa kaldıysanız tartışmayı derinleştirin: bulgularınızı daha fazla çalışmayla karşılaştırın ve sonuçlarını açıklayın.

## Zamanınızı planlamak

Faydalı bir kural, yazmanın okuma ve analizden daha az zaman aldığıdır. Bir yüksek lisans tezi için zamanınızın kabaca üçte birini okuma ve planlamaya, üçte birini veri toplama ve analize, üçte birini de yazma ve düzeltmeye ayırın. Sonda okuma-düzeltme ve [kaynak gösterme](/blog/@citation-styles) için en az bir hafta bırakın.

Tezin tamamı veya tek bir bölüm için desteğe ihtiyacınız varsa, [doktora tezi yazım hizmetimiz](/services/dissertation) sayfa başına fiyatlandırılır ve kendi uzunluğunuzun maliyetini [fiyatlar sayfasında](/pricing) anında görebilirsiniz.
`,
  },
  {
    id: "thesis-statement",
    slug: "tez-cumlesi-nasil-yazilir",
    title: "Tez cümlesi nasıl yazılır (örneklerle)",
    description:
      "Tez cümlesi nedir, üç adımda nasıl yazılır; tartışmacı, analitik ve açıklayıcı yazılar için zayıf ve güçlü örnekler.",
    body: `
Tez cümlesi, girişinizde okuyucuya yazınızın tam olarak neyi savunduğunu söyleyen bir iki cümledir. Ardından gelen her paragraf onu desteklemelidir. Net bir tez, dağınık bir yazı ile ikna edici bir yazı arasındaki farktır ve değerlendiricinin genellikle ilk aradığı şeydir.

## İyi bir tez cümlesini ne iyi yapar

Güçlü bir tez cümlesi:

- **Tartışılabilirdir:** makul biri ona itiraz edebilir. "Sosyal medya gençler arasında popülerdir" bir olgudur, tez değil.
- **Belirlidir:** konuyu, tutumunuzu ve ideal olarak ana gerekçeleri belirtir.
- **Odaklıdır:** kelime sayınız içinde tam olarak savunulabilir.
- **Açıkça konumlanır:** genellikle girişin son cümlesidir.

## Üç adımda tez cümlesi yazmak

### 1. Ödev sorusunu yanıtlayabileceğiniz bir soruya çevirin

Soru "Uzaktan çalışmanın verimlilik üzerindeki etkisini tartışın" ise kendinize sorun: *uzaktan çalışma çalışanları daha mı verimli yoksa daha mı az verimli yaptı ve neden?*

### 2. Yanıtınızı tek cümleyle yazın

Okuduğunuz kanıtlara dayanarak bir tutum alın: "Uzaktan çalışma, bilgi çalışanlarının çoğunun verimliliğini artırdı."

### 3. Gerekçeleri ve sınırları ekleyin

İddianın neden doğru olduğunu ve nerede doğru olmaktan çıktığını ekleyerek onu kesinleştirin: "Uzaktan çalışma, işe gidiş geliş süresini ortadan kaldırdığı ve kesintileri azalttığı için bilgi çalışanlarının çoğunun verimliliğini artırdı; ancak bu kazanımlar açık iletişime ve iyi tanımlanmış hedeflere bağlıdır."

Bu sürüm okuyucuya tutumunuzu, iki ana gerekçenizi ve yazınızın tartışacağı çekinceyi söyler; size hazır bir plan verir.

## Örnekler: zayıf ve güçlü tez cümleleri

**Tartışmacı yazı**

- Zayıf: "Şeker vergisinin lehinde ve aleyhinde birçok argüman vardır."
- Güçlü: "Şeker vergisi etkili bir halk sağlığı önlemidir; çünkü şekerli içecek tüketimini azaltır ve önleme programlarını finanse eder, obezite oranları üzerindeki etkisinin görünmesi yıllar alsa bile."

**Analitik yazı**

- Zayıf: "*Macbeth* hırs hakkındadır."
- Güçlü: "Shakespeare *Macbeth*'te hırsı kendine zarar veren bir güç olarak sunar: Macbeth'in iktidara attığı her adım yalnızlığını ve suçluluk duygusunu artırır."

**Açıklayıcı yazı**

- Zayıf: "İklim değişikliği tarımı etkiler."
- Güçlü: "İklim değişikliği gıda üretimini üç ana yoldan tehdit eder: artan sıcaklıklar, değişen yağış düzenleri ve tarım zararlılarının yayılması."

## Kaçınılması gereken yaygın hatalar

- **Savunmak yerine duyurmak:** "Bu yazı ... tartışacaktır" okuyucuya tutumunuzu değil konuyu söyler.
- **Fazla geniş olmak:** "Teknoloji toplumu değiştirdi" 2.000 kelimede kanıtlanamaz.
- **Çok fazla gerekçe sıralamak:** çoğu yazı için iki üç ana nokta yeterlidir.
- **Yarı yolda fikir değiştirmek:** yazarken argümanınız gelişirse geri dönüp tezi düzeltin; böylece giriş sonuçla uyuşur.

> **İpucu:** başlamadan önce taslak bir tez yazın, yazı bitince yeniden yazın. Son teziniz, gerçekte yazdığınız yazıyı anlatmalıdır.

## Tezin girişteki yeri

Giriş genellikle genelden özele ilerler: bir açılış, biraz bağlam, sonra tez. [Akademik yazının girişi nasıl yazılır](/blog/@essay-introduction) rehberimiz bu yapıyı tam bir örnekle gösterir. Tez gibi daha uzun çalışmalarda aynı rolü araştırmanın amacı ve soruları üstlenir.

Argümanınızı biçimlendirmek için bir uzmanın yardımını isterseniz, [makale yazım hizmetimiz](/services/essay) sizi alanınızı okumuş bir yazarla eşleştirir.
`,
  },
  {
    id: "methodology-chapter",
    slug: "tezde-yontem-bolumu-nasil-yazilir",
    title: "Tezde yöntem bölümü nasıl yazılır",
    description:
      "Yöntem bölümünde bölüm bölüm nelerin yer alması gerektiği: araştırma deseni, veri toplama, örneklem, analiz, etik ve sınırlılıklar.",
    body: `
Yöntem bölümü, araştırma sorunuzu nasıl yanıtladığınızı ve bu yaklaşımın neden doğru olduğunu açıklar. Jüri sonuçlarınıza güvenip güvenemeyeceğine karar vermek için onu okur; bu yüzden kesin, gerekçeli ve sınırlılıklar konusunda dürüst olmalıdır. Genellikle tezin %10 ila 15'ini oluşturur.

## Yöntem bölümünün yapması gerekenler

İyi bir yöntem bölümü okuyucunun:

- tam olarak ne yaptığınızı, tekrarlayabilecek kadar ayrıntılı anlamasını
- her seçimin araştırma sorunuza neden uygun olduğunu görmesini
- bulgularınızın ne kadar güvenilir ve geçerli olduğunu değerlendirmesini sağlar

Yönteminizi anlatmak yeterli değildir. Puanlar onu, genellikle yöntem literatürüne dayanarak **gerekçelendirmekten** gelir.

## Yöntem bölümünün yapısı

### Araştırma yaklaşımı ve deseni

Büyük resimle başlayın. Çalışmanız nitel mi, nicel mi, karma mı? Bir deney mi, anket mi, vaka çalışması mı, etnografi mi yoksa ikincil veri analizi mi? Bu desenin araştırma sorularınıza neden uyduğunu açıklayın: deneyimlerle ilgili "nasıl" veya "neden" soruları genellikle nitel yöntemler gerektirirken, "ne kadar" veya "ne sıklıkla" soruları nicel yöntemler gerektirir.

### Katılımcılar, örneklem veya kaynaklar

Kimi veya neyi incelediğinizi ve nasıl seçtiğinizi söyleyin:

- evren ve örneklem büyüklüğü
- örnekleme yöntemi (rastgele, tabakalı, amaçlı, kartopu)
- dahil etme ve hariç tutma ölçütleri
- belge veya arşiv araştırmasında hangi kaynakların neden seçildiği

### Veri toplama

Araçlarınızı ve sürecinizi anlatın: anket ve sorularının kaynağı, görüşme formu, deney düzeneği veya taradığınız veri tabanları. Verilerin ne zaman ve nasıl toplandığını belirtin. Anketlerin ve görüşme formlarının tamamını bir eke koyun ve onlara atıfta bulunun.

### Veri analizi

Ham veriyi nasıl bulgulara dönüştürdüğünüzü açıklayın. Nicel araştırmada istatistiksel testleri ve yazılımı belirtin; örneğin SPSS veya R'de regresyon analizi. Nitel araştırmada tematik analiz veya gömülü kuram gibi yaklaşımı ve kullandıysanız NVivo gibi yazılımı belirtin. [Veri analizi yöntemi nasıl seçilir](/blog/@data-analysis-method) rehberimiz başlıca seçenekleri karşılaştırır.

### Etik hususlar

Bilgilendirilmiş onamı, anonimlik ve gizliliği, veri saklamayı ve aldığınız etik onayı ele alın. Çalışmanız insanları içeriyorsa jüri bu bölümü bekler.

### Sınırlılıklar

Her yöntemin zayıflıkları vardır: küçük örneklemler, öz bildirim verileri, tek bir ortam. Bunları adlandırın ve etkilerini nasıl azalttığınızı açıklayın. Sınırlılıkları kabul etmek olgunluk gösterir; gizlemek puan kaybettirir.

## Daha güçlü bir yöntem bölümü için ipuçları

- **Yaptıklarınızı geçmiş zamanla yazın:** "On iki katılımcıyla görüşme yapıldı."
- **Her seçimi araştırma sorusuna bağlayın.** Bir şeyi neden seçtiğinizi açıklayamıyorsanız, yeniden düşünün.
- **Yöntem kaynaklarına atıf yapın.** Araştırma yöntemleri kitapları seçimlerinizi destekler.
- **Önerinizle tutarlı olun** ya da neyin değiştiğini ve nedenini açıklayın.
- **Bulguları dışarıda tutun.** Yöntem ne yaptığınızı söyler; bulgular bölümü ne bulduğunuzu.

> **İpucu:** yöntemi erken, ideal olarak veri toplamadan önce taslak olarak yazın. Sizi, aksi hâlde daha sonra yavaşlatacak kararları vermeye zorlar.

## Yöntemin geri kalanla bağlantısı

[Literatür taramanız](/blog/@literature-review) çoğu zaman yönteminizi gerekçelendirir: önceki çalışmalar anketlere dayandıysa, görüşmeler yeni bir şey ortaya çıkarabilir. Araştırma öneriniz genellikle bu bölümün ilk sürümünü içerir; bu nedenle [araştırma önerisi nasıl yazılır](/blog/@research-proposal) rehberimiz iyi bir başlangıç noktasıdır.

Yönteminizi tasarlamak veya yazmak için yardıma ihtiyacınız varsa, [tez yazım hizmetimiz](/services/thesis) alanınızdan bir yazarla bölüm bölüm çalışır.
`,
  },
  {
    id: "data-analysis-method",
    slug: "spss-nvivo-r-veri-analizi-yontemi-secimi",
    title: "SPSS, NVivo mu R mi? Veri analizi yöntemi nasıl seçilir",
    description:
      "Nicel ve nitel analiz arasında nasıl seçim yapılır, hangi testler araştırma sorunuza uyar ve SPSS, R, Stata, NVivo veya Excel ne zaman kullanılır.",
    body: `
Verilerinizi nasıl analiz edeceğinizi seçmek, bir tezdeki veya araştırma makalesindeki en önemli kararlardan biridir. Doğru yöntem üç şeye bağlıdır: araştırma sorunuz, sahip olduğunuz veri türü ve alanınızın beklentileri. Yazılım en son gelir; seçtiğiniz yöntemin yalnızca bir aracıdır.

## Adım 1: Araştırma sorunuzdan başlayın

- **Ne kadar, ne sıklıkla veya bir şeyin diğerini etkileyip etkilemediği** üzerine sorular nicel analiz gerektirir. Örnek: "Çevrim içi özel ders sınav puanlarını yükseltir mi?"
- **Deneyimler, anlamlar ve süreçler** üzerine sorular nitel analiz gerektirir. Örnek: "Birinci sınıf öğrencileri çevrim içi özel dersi nasıl deneyimliyor?"
- İkisine de ihtiyacınız varsa, **karma yöntem** deseni bunları birleştirir; örneğin bir anketin ardından görüşmeler.

## Adım 2: Yöntemi verinize uydurun

### Nicel veri (sayılar)

Yaygın teknikler:

- **Betimsel istatistikler:** örneklemi özetlemek için ortalamalar, medyanlar, frekanslar ve yüzdeler. Her nicel çalışmada gereklidir.
- **Grupları karşılaştırmak:** iki grup için t-testi, üç veya daha fazla grup için ANOVA ya da veriler normal dağılmıyorsa Mann-Whitney gibi parametrik olmayan alternatifler.
- **Değişkenler arası ilişkiler:** korelasyon (Pearson veya Spearman) ve kategorik veriler için ki-kare testleri.
- **Bir sonucu tahmin etmek:** sürekli sonuçlar için doğrusal regresyon, evet/hayır sonuçları için lojistik regresyon.
- **Yapıları ölçmek:** anket ölçekleri için güvenirlik analizi (Cronbach alfa) ve faktör analizi.

### Nitel veri (kelimeler, görseller, gözlemler)

Yaygın yaklaşımlar:

- **Tematik analiz:** görüşmeler veya açık uçlu yanıtlar boyunca anlam örüntülerini belirlemek. Esnek ve geniş kabul görür.
- **İçerik analizi:** içeriği sistematik olarak saymak ve kategorize etmek; örneğin medya metinlerinde.
- **Gömülü kuram:** sürekli karşılaştırmayla veriden yeni bir kuram oluşturmak.
- **Söylem veya anlatı analizi:** dili ve hikâyeleri ayrıntılı incelemek.
- **Yorumlayıcı fenomenolojik analiz (IPA):** küçük örneklemlerde yaşanmış deneyimi keşfetmek; psikolojide yaygındır.

## Adım 3: Yazılımı seçin

- **SPSS:** tıkla-seç istatistik yazılımı; psikoloji, eğitim, hemşirelik ve sosyal bilimlerde standarttır. Öğrenmesi kolaydır ve yaygın biçimde öğretilir.
- **R:** ücretsiz ve çok güçlü, mükemmel grafiklerle. İleri modeller ve tekrarlanabilir analiz için idealdir, ancak kod yazmayı gerektirir.
- **Stata:** iktisat, halk sağlığı ve epidemiyolojide popülerdir; panel veri ve regresyonda güçlüdür.
- **Python:** büyük veri setleri, metin madenciliği ve makine öğrenmesi için esnektir.
- **Excel:** küçük projelerde betimsel istatistikler ve grafikler için yeterlidir, ancak çıkarımsal testlerde sınırlıdır.
- **NVivo** (veya ATLAS.ti, MAXQDA): nitel verileri kodlamak için yazılımlar; çok sayıda görüşme veya belgeniz olduğunda faydalıdır.

> **İpucu:** bölümünüzün veya danışmanınızın kullandığı yazılımı kullanın. Size yardımcı olabilirler ve jüri onun çıktısına alışkındır.

## Yaygın hatalar

- **Varsayımları kontrol etmeden testi seçmek:** birçok test normal dağılım veya varyans eşitliği varsayar. Önce kontrol edin.
- **Çok fazla test yapmak:** yazılımın izin verdiği her şeyi değil, araştırma sorularınızı yanıtlayanları analiz edin.
- **Çıktıyı yorumsuz raporlamak:** bir p değeri veya kod listesi bir bulgu değildir. Sorunuz için ne anlama geldiğini açıklayın.
- **Çok küçük örneklem:** istatistiksel testler için veri toplamadan önce ihtiyacınız olan örneklem büyüklüğünü tahmin edin.

## Analizinizi raporlamak

Yöntemi [yöntem bölümünüzde](/blog/@methodology-chapter) anlatın, sonuçları net tablo ve şekillerle sunun ve tartışmada yorumlayın. Alanınızın raporlama stiline uyun; örneğin psikolojide istatistikler için APA stili.

Verilerinizi topladıysanız ve analizi yapıp yazacak bir uzmana ihtiyacınız varsa, [veri analizi hizmetimiz](/services/data-analysis) SPSS, R, Stata, Python, NVivo ve Excel'i sabit fiyatla kapsar.
`,
  },
  {
    id: "reviewer-response",
    slug: "hakem-yorumlarina-nasil-yanit-verilir",
    title: "Dergi hakem yorumlarına nasıl yanıt verilir (şablonlu)",
    description:
      "Hakem değerlendirmesinden sonra hakemlere yanıt nasıl yazılır: yapı, ton, anlaşmazlıkların ele alınması ve yeniden kullanabileceğiniz madde madde bir şablon.",
    body: `
"Büyük düzeltme" veya "küçük düzeltme" kararı almak iyi haberdir: hakemlerin kaygılarını giderirseniz dergi makalenizi yayımlamak ister. Nasıl yanıt verdiğiniz, değişikliklerin kendisi kadar önemlidir. Net, kibar ve madde madde bir yanıt, editörün düzeltilmiş makalenizi kabul etmesini kolaylaştırır.

## Başlamadan önce

- **Yorumları okuyun, sonra bir gün bekleyin.** Eleştiriye verilen ilk tepkiler nadiren yanıt için en iyi temeldir.
- **Yorumları sınıflandırın:** kolay düzeltmeler, kapsamlı değişiklikler (yeni analiz, daha fazla literatür) ve katılmadığınız noktalar.
- **Son tarihi kontrol edin** ve yeni deneyler veya veriler için daha fazla zamana ihtiyacınız varsa editörden erkenden süre isteyin.
- **Derginin yeniden gönderim talimatlarını okuyun:** birçoğu değişiklikleri işaretlenmiş bir makale, temiz bir sürüm ve ayrı bir yanıt mektubu ister.

## Yanıt mektubunun yapısı

1. **Editöre kısa bir not.** Editöre ve hakemlere teşekkür edin, ana değişiklikleri iki üç cümleyle özetleyin.
2. **Madde madde yanıt.** Her yorumu tam olarak kopyalayın, sonra yanıtınızı hemen altına yazın.
3. **Her değişiklik için yerini belirtin.** Düzeltilmiş makaledeki sayfa ve satır numaralarını verin, yeni metin kısaysa alıntılayın.

## Madde madde şablon

> **Hakem 1, yorum 3:** "Regresyon analizi için örneklem büyüklüğü küçük görünüyor."
>
> **Yanıt:** Bu noktayı gündeme getirdiğiniz için teşekkür ederiz. 184 katılımcılık örneklemimizin orta düzeyde bir etkiyi saptamak için %80 güç sağladığını gösteren bir güç analizi ekledik (Yöntem, sayfa 8, satır 112–118). Bu sınırlılığı Tartışma bölümüne de ekledik (sayfa 15, satır 301–305).

Her yorumda bu kalıbı koruyun: teşekkür et, harekete geç, yerini göster.

## Katılmadığınız yorumlarla nasıl başa çıkılır

Her öneriyi kabul etmek zorunda değilsiniz, ancak her birine yanıt vermelisiniz.

- **Duyguyla değil kanıtla itiraz edin.** Gerekçenizi açıklayın ve literatür ya da veri gösterin.
- **Kısmi bir çözüm arayın.** Yaklaşımınızı korusanız bile çoğu zaman onu açıklayan veya alternatifi kabul eden bir cümle ekleyebilirsiniz.
- **Nazik kalın.** Hakemler gönüllüdür ve editör tonunuzu okur. "Saygıyla farklı düşünüyoruz, çünkü..." ifadesi "Hakem yanlış anlamış" ifadesinden çok daha iyi işler.
- **İki hakem birbiriyle çelişiyorsa,** hangi tavsiyeye neden uyduğunuzu açıklayın; böylece editör ikisini de dikkate aldığınızı görür.

## Yaygın hatalar

- Yorumlara nasıl ve nerede olduğunu söylemeden belirsiz yanıt vermek ("Bunu ele aldık").
- Makalede yanıt mektubunda belirtilmeyen değişiklikler yapmak.
- Yazım hataları veya kaynak biçimi gibi küçük yorumları görmezden gelmek.
- İstenmemiş ve yeni bir değerlendirme turunu tetikleyebilecek yeni iddialar eklemek.

> **İpucu:** bir ortak yazardan veya meslektaşınızdan yanıt mektubunuzu hakemmiş gibi okumasını isteyin. Herhangi bir yanıt onu tatmin etmeyecekse göndermeden önce düzeltin.

## Yeniden gönderimden sonra

Makale genellikle aynı hakemlere geri gider. Titiz davrandıysanız birçok makale tek bir düzeltme turundan sonra kabul edilir. Karar ret olursa hakem yorumları yine de değerlidir: başka bir dergiye göndermeden önce makaleyi güçlendirmek için kullanın ve göndermeden önce o derginin [kaynak gösterme stilini](/blog/@citation-styles) ve yazar yönergelerini kontrol edin.

[Yayın için araştırma makalesi hizmetimiz](/services/research-publication), araştırmacıların makale hazırlamasına ve hakemlere yanıt yazmasına alanınızda doktora sahibi bir yazarla yardımcı olur.
`,
  },
  {
    id: "research-problem",
    slug: "arastirma-problemi-nasil-bulunur",
    title: "Tez için araştırma problemi nasıl bulunur",
    description:
      "Bir tez için araştırma problemi ve araştırma sorusu nasıl bulunur ve ifade edilir; adım adım, örneklerle ve kontrol listesiyle.",
    body: `
Her tez bir problemle başlar: araştırmanızın ele alacağı bir boşluk, çelişki veya yanıtlanmamış soru. Konu seçmek kolaydır; onu bir araştırma problemine dönüştürmek daha zordur ve literatür taramasından yönteme kadar her şeyi şekillendiren adım budur. İşte nasıl yapılacağı.

## Konu, araştırma problemi ve araştırma sorusu

Bu üçü sık karıştırılır:

- **Konu:** genel alan; örneğin *uzaktan çalışma*.
- **Araştırma problemi:** bu alanda bilinmeyen, belirsiz veya çelişkili olan; örneğin *çalışmalar, uzaktan çalışmanın genç çalışanların kariyerine yardımcı mı olduğu yoksa zarar mı verdiği konusunda farklı sonuçlara varıyor*.
- **Araştırma sorusu:** tezinizin yanıtladığı kesin soru; örneğin *uzaktan çalışma, bir şirketteki ilk üç yılındaki çalışanların terfi olanaklarını nasıl etkiliyor?*

İyi bir tez birinciden üçüncüye ilerler.

## Adım 1: Sürdürebileceğiniz bir konudan başlayın

Sizi ilgilendiren, programınıza uyan ve yeterli literatür ile veri bulunan bir alan seçin. Aylarınızı ona harcayacaksınız; merak önemlidir.

## Adım 2: Boşluğu bulmak için okuyun

Alanınızdaki güncel derleme makalelerini ve çalışmaların "gelecek araştırmalar" bölümlerini okuyun. Şunları arayın:

- çalışmalar arasında **çelişkili bulgular**
- çalışılmamış **gruplar, ülkeler veya sektörler**
- eski araştırmaların kapsamadığı **yeni gelişmeler** (yeni bir yasa, teknoloji veya kriz)
- soruya henüz uygulanmamış **yöntemler**

Okurken her boşluk için not alın. [Literatür taraması nasıl yazılır](/blog/@literature-review) rehberimiz okumalarınızı temaya göre nasıl düzenleyeceğinizi açıklar.

## Adım 3: Problemi kısa bir paragrafla yazın

Net bir problem tanımı genellikle üç soruyu yanıtlar:

1. İdeal durum nedir veya zaten ne biliyoruz?
2. Boşluk, gerilim veya zorluk nedir?
3. Bu neden ve kimin için önemlidir?

**Örnek:** "Uzaktan çalışma 2020'den bu yana profesyonel hizmetlerde yaygınlaştı. Çalışmalar verimliliği artırdığını gösteriyor, ancak kariyerinin başındaki çalışanlar üzerindeki etkisine dair kanıtlar karışık ve çoğunlukla yöneticilerle yapılan anketlere dayanıyor. Genç çalışanların kendi bakış açısı olmadan şirketler, onların kariyerini yavaşlatan politikalar tasarlama riskiyle karşı karşıya."

## Adım 4: Problemi bir araştırma sorusuna dönüştürün

İyi bir araştırma sorusu:

- **net ve odaklıdır:** bir ana soru, gerekirse iki üç alt soru
- **araştırılabilirdir:** zamanınız ve kelime sayınız içinde yanıtlamak için veri toplayabilirsiniz
- **açıktır:** basit bir evet veya hayırla yanıtlanamaz
- **yeterince özgündür:** mütevazı da olsa mevcut araştırmalara bir şey katar

*Nasıl*, *neden* ve *ne ölçüde* ile başlayan sorular genellikle en iyi sonucu verir.

> **İpucu:** sorunuzu, gelecekteki tezinizin başlığını ve sonucunun ilk cümlesini yazarak test edin. Yanıtın şeklini hayal edemiyorsanız, soru büyük olasılıkla fazla belirsizdir.

## Danışmanınızla konuşmadan önce kontrol listesi

- Problemi iki cümleyle açıklayabiliyor muyum?
- Boşluğu gösteren en az beş güncel kaynak buldum mu?
- Soru kelime sayım için yeterince dar mı? [Tez kaç sayfa olmalı](/blog/@dissertation-length) yazımıza bakın.
- Hangi verilere ihtiyacım olduğunu ve onları nasıl elde edeceğimi biliyor muyum?
- Soru kullanabileceğim yöntemlere uyuyor mu?

Problem ve soru netleştiğinde [araştırma önerinizi](/blog/@research-proposal) yazabilir ve [tezinizin yapısını](/blog/@dissertation-structure) planlayabilirsiniz.

Araştırma probleminizi belirlemek veya tezinizi yazmak için yardıma ihtiyacınız varsa, [tez yazım hizmetimiz](/services/thesis) sizi alanınızdan bir yazarla eşleştirir.
`,
  },
  {
    id: "systematic-review",
    slug: "literatur-taramasi-ve-sistematik-derleme-farki",
    title: "Literatür taraması ile sistematik derleme arasındaki fark nedir?",
    description:
      "Anlatı literatür taraması ile sistematik derleme arasındaki farklar, her birinin ne zaman kullanılacağı ve PRISMA ile sistematik derlemenin adımları.",
    body: `
Hem literatür taraması hem de sistematik derleme mevcut araştırmaları özetler, ancak farklı ihtiyaçlara yanıt verir ve çok farklı yöntemler izler. Ödevinizin veya tezinizin hangisini gerektirdiğini bilmek haftalarca emek kazandırır.

## Kısa yanıt

- **Literatür taraması** (veya anlatı derleme), bir konu hakkında bilinenlere temalar ve tartışmalara göre düzenlenmiş genel bir bakış sunar ve kendi araştırmanıza zemin hazırlar.
- **Sistematik derleme**, önceden belirlenmiş ve tekrarlanabilir bir yöntemle ilgili **tüm** çalışmaları bulup değerlendirerek tek bir kesin soruyu yanıtlar.

## Temel farklar

- **Soru:** literatür taraması geniş bir konuyu kapsar; sistematik derleme genellikle PICO (popülasyon, müdahale, karşılaştırma, sonuç) ile çerçevelenen dar ve odaklı bir soruyu yanıtlar.
- **Arama:** literatür taraması seçici arar; sistematik derleme belgelenmiş bir arama stratejisiyle birden fazla veri tabanında arar.
- **Seçim:** literatür taraması en ilgili çalışmaları seçer; sistematik derleme açık dahil etme ve hariç tutma ölçütleri uygular, çoğu zaman iki bağımsız değerlendiriciyle.
- **Kalite değerlendirmesi:** literatür taramasında isteğe bağlıdır; sistematik derlemede zorunludur ve CASP kontrol listeleri veya yanlılık riski değerlendirmeleri gibi araçlar kullanılır.
- **Sentez:** literatür taraması temaya göre sentezler; sistematik derleme yapılandırılmış bir anlatı sentezi veya sonuçları istatistiksel olarak birleştiren bir meta-analiz kullanır.
- **Tekrarlanabilirlik:** literatür taraması genellikle tam olarak tekrarlanamaz; sistematik derleme ise başka biri protokolü izlediğinde aynı sonucu vermelidir.
- **Süre:** literatür taraması haftalar sürer; sistematik derleme çoğu zaman aylar sürer.

## Hangisi ne zaman kullanılır

**Literatür taramasını** şu durumlarda kullanın:

- kendi araştırmanızı tanıtan bir tez bölümü olduğunda
- konunuz geniş veya yeni olduğunda ve kanıt türleri çeşitli olduğunda
- kuramsal arka planı ve çalışmanızın doldurduğu boşluğu göstermeniz gerektiğinde

**Sistematik derlemeyi** şu durumlarda kullanın:

- ödeviniz veya teziniz kendisi bir derleme olduğunda; hemşirelik, tıp, halk sağlığı ve psikolojide yaygındır
- belirli bir soru hakkında kanıtların ne söylediğini bilmeniz gerektiğinde; örneğin bir müdahalenin etkinliği
- danışmanınız veya programınız PRISMA ya da bir protokol istediğinde

Ara seçenekler de vardır: **kapsam belirleme derlemesi (scoping review)** geniş bir konudaki kanıtları kaliteyi değerlendirmeden sistematik olarak haritalar, **hızlı derleme (rapid review)** ise zaman kazanmak için bazı adımları basitleştirir.

## Sistematik derlemenin adımları

1. Örneğin PICO ile odaklı bir soru tanımlayın.
2. Bir protokol yazın ve büyük derlemeler için kaydedin (örneğin PROSPERO'da).
3. Anahtar kelimeler ve eş anlamlılarla bir arama stratejisi oluşturun ve PubMed, CINAHL, PsycINFO veya Scopus gibi birden fazla veri tabanında çalıştırın.
4. Ölçütlerinize göre önce başlık ve özetleri, sonra tam metinleri tarayın.
5. Dahil edilen her çalışmanın kalitesini değerlendirin.
6. Verileri bir tabloya çıkarın.
7. Bulguları anlatı yoluyla veya bir meta-analizle sentezleyin.
8. Süreci, kaç çalışmanın bulunduğunu, hariç tutulduğunu ve dahil edildiğini gösteren bir PRISMA akış şemasıyla raporlayın.

> **İpucu:** her aramanın kaydını tutun: veri tabanı, tarih, tam arama ifadesi ve sonuç sayısı. Yöntem bölümü ve PRISMA şeması için buna ihtiyacınız olacak.

## Her ikisini de iyi yazmak

Hangisini yazarsanız yazın, çalışmaları tek tek özetlemekten kaçının. Onları karşılaştırın, nerede uyuşup ayrıştıklarını gösterin ve kanıtların sorunuz için ne anlama geldiğini açıklayın. [Literatür taraması nasıl yazılır](/blog/@literature-review) rehberimiz bunu altı adımda ele alır, [kaynak gösterme stilleri](/blog/@citation-styles) rehberimiz de kaynakçada yardımcı olur.

[Literatür taraması hizmetimiz](/services/literature-review), alanınızdaki veri tabanlarını bilen bir uzman tarafından yazılan anlatı, kapsam belirleme ve sistematik derlemeleri kapsar.
`,
  },
];

export default posts;

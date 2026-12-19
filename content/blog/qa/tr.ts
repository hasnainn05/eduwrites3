import type { PostId, PostQA } from "@/lib/blog/types";

const qa: Record<PostId, PostQA> = {
  "dissertation-length": {
    takeaways: [
      "İngilizce bir lisans tezi genellikle 8.000–12.000 kelime, yüksek lisans tezi 12.000–20.000 kelime ve doktora tezi 70.000–100.000 kelimedir.",
      "Çift aralıklı bir sayfa yaklaşık 275 İngilizce kelime, 1,5 aralıklı sayfa yaklaşık 410, tek aralıklı sayfa yaklaşık 550 kelime alır.",
      "Bölüm bölüm planlayın: kabaca %10 giriş, %20–30 literatür taraması, %10–15 yöntem, bulgular ve tartışma için %15–20'şer, %5–10 sonuç.",
      "Kaynakça, ekler, özet ve kapak sayfası genellikle kelime sınırına dahil edilmez; karar kılavuzunuzundur.",
    ],
    faqs: [
      { question: "10.000 kelimelik bir tez kaç sayfadır?", answer: "Çift aralıkla yaklaşık 36 sayfa, 1,5 aralıkla 24 sayfa veya tek aralıkla 18 sayfa; buna kapak, içindekiler, kaynakça ve ekler eklenir." },
      { question: "Yüksek lisans tezi ne uzunluktadır?", answer: "İngilizce yüksek lisans tezlerinin çoğu 12.000 ila 20.000 kelime, yani yaklaşık 45 ila 75 çift aralıklı sayfadır. Bazı programlar 10.000 veya 25.000 kelimeye kadar belirler; kılavuzunuzu kontrol edin." },
      { question: "Kaynakça kelime sayısına dahil mi?", answer: "Genellikle hayır. Çoğu üniversite kaynakçayı, ekleri, özeti ve içindekileri saymaz, ancak metin içi atıfları sayar." },
      { question: "Kelime sınırını aşabilir miyim?", answer: "Birçok üniversite yaklaşık %10 fazla veya eksiğe izin verir. Ötesinde puan kaybedebilirsiniz; tekrarları kısaltın veya ham verileri eklere taşıyın." },
    ],
  },
  "thesis-statement": {
    takeaways: [
      "Tez cümlesi, genellikle girişin sonunda yer alan ve yazının ana argümanını belirten bir iki cümledir.",
      "İyi bir tez tartışılabilir, belirli ve kelime sayınız içinde savunulabilecek kadar odaklıdır.",
      "Üç adımda yazın: soruyu yanıtlanabilir bir soruya çevirin, tek cümleyle yanıtlayın, sonra ana gerekçeleri ve sınırları ekleyin.",
      "Yazı bitince tezi, gerçekte ortaya koyduğunuz argümana uyacak şekilde düzeltin.",
    ],
    faqs: [
      { question: "Tez cümlesi ne uzunlukta olmalı?", answer: "Bir veya iki cümle. Daha uzun yazılarda biraz daha uzun olabilir, ama yine de tek solukta okunabilmelidir." },
      { question: "Tez cümlesi nereye yazılır?", answer: "Genellikle girişin sonuna, açılış ve bağlamdan sonra; böylece okuyucu gelişme bölümü başlamadan argümanınızı bilir." },
      { question: "Tez cümlesi soru olabilir mi?", answer: "Hayır. Soru okuyucuya neyi inceleyeceğinizi söyler; tez ise ona verdiğiniz yanıtı belirtmelidir." },
      { question: "Tez cümlesi ile konu cümlesi arasındaki fark nedir?", answer: "Tez, yazının tamamının argümanını belirtir; konu cümlesi ise tezi destekleyen tek bir paragrafın ana fikrini belirtir." },
    ],
  },
  "methodology-chapter": {
    takeaways: [
      "Yöntem bölümü, araştırma sorunuzu yanıtlamak için ne yaptığınızı ve bu yaklaşımın neden uygun olduğunu açıklar.",
      "Araştırma deseni, örneklem, veri toplama, veri analizi, etik ve sınırlılıkları kapsar.",
      "Her seçimi, ideal olarak yöntem kaynaklarıyla gerekçelendirin; yalnızca betimlemek yeterli değildir.",
      "Genellikle tezin %10–15'ini oluşturur ve geçmiş zamanla yazılır.",
    ],
    faqs: [
      { question: "Yöntem bölümü ne uzunlukta olmalı?", answer: "Genellikle toplam kelime sayısının %10 ila 15'i: 12.000 kelimelik bir yüksek lisans tezinde yaklaşık 1.000 ila 1.800 kelime." },
      { question: "Yöntemler ile metodoloji arasındaki fark nedir?", answer: "Yöntemler, görüşme veya anket gibi kullandığınız belirli araçlardır; metodoloji ise genel yaklaşım ve bu yöntemleri seçmenizin ardındaki gerekçedir." },
      { question: "Yöntem bölümü geçmiş zamanla mı gelecek zamanla mı yazılır?", answer: "Tezde geçmiş zamanla, çünkü araştırma yapılmıştır. Araştırma önerisi ise planlanan yöntemi gelecek zamanla anlatır." },
      { question: "Yöntem bölümüne sınırlılıkları yazmam gerekir mi?", answer: "Evet. Deseninizin temel sınırlılıklarını belirtin ve etkilerini nasıl azalttığınızı açıklayın; sonuçlar üzerindeki etkilerini tartışma bölümünde ele alabilirsiniz." },
    ],
  },
  "data-analysis-method": {
    takeaways: [
      "Analiz yöntemini önce araştırma sorunuza, sonra veri türüne göre seçin; yazılım en son gelir.",
      "Ne kadar veya bir şeyin diğerini etkileyip etkilemediğine dair sorular nicel; deneyimler ve anlamlara dair sorular nitel analiz gerektirir.",
      "SPSS sosyal bilimlerde yeni başlayanlara, R ve Python ileri veya büyük analizlere uygundur; Stata iktisat ve sağlıkta yaygındır, NVivo nitel verileri kodlamak için kullanılır.",
      "Bir istatistiksel testin varsayımlarını her zaman kontrol edin ve sonuçları araştırma sorunuz açısından yorumlayın.",
    ],
    faqs: [
      { question: "Tez için SPSS mi R mi daha iyi?", answer: "SPSS'i öğrenmek daha kolaydır ve psikoloji, eğitim ve hemşirelikte standarttır. R ücretsiz ve daha güçlüdür ama kod gerektirir. Bölümünüzün desteklediğini kullanın." },
      { question: "En yaygın nitel analiz yöntemi hangisidir?", answer: "Görüşmeler veya açık uçlu yanıtlar boyunca anlam örüntülerini belirleyen tematik analiz. Esnektir ve çoğu alanda kabul görür." },
      { question: "Tematik analiz için NVivo gerekli mi?", answer: "Hayır. NVivo çok sayıda görüşmeniz olduğunda kodları düzenlemeye yardımcı olur, ancak küçük bir çalışma Word veya Excel'de de aynı titizlikle kodlanabilir." },
      { question: "İki grubu karşılaştırmak için hangi testi kullanmalıyım?", answer: "Veriler yaklaşık olarak normal dağılıyorsa bağımsız örneklem t-testi, dağılmıyorsa Mann-Whitney U testi. Üç veya daha fazla grup için ANOVA ya da Kruskal-Wallis kullanın." },
    ],
  },
  "reviewer-response": {
    takeaways: [
      "Her hakem yorumuna madde madde yanıt verin ve yanıtınızdan önce yorumu alıntılayın.",
      "Her değişiklik için neyi ve nerede değiştirdiğinizi, düzeltilmiş makaledeki sayfa ve satır numaralarıyla belirtin.",
      "Bir hakemle aynı fikirde olmayabilirsiniz, ama bunu nazikçe ve kanıtla yapın.",
      "Tonu minnettar ve olgusal tutun: yanıt mektubunuzu hakemler kadar editör de okur.",
    ],
    faqs: [
      { question: "Hakemlere yanıt ne uzunlukta olmalı?", answer: "Her yorumu açıkça yanıtlamaya yetecek kadar. Küçük noktalar için kısa yanıtlar yeterlidir; kapsamlı değişiklikler tam bir açıklamayı hak eder." },
      { question: "Bir hakemin önerisini reddedebilir miyim?", answer: "Evet, nedenini kanıt veya literatürle açıklarsanız. Mümkünse kaygının yine de giderilmesi için makaleye bir açıklama ekleyin." },
      { question: "Düzeltmeleri göndermek için ne kadar sürem var?", answer: "Dergiler genellikle büyük düzeltmeler için 30 ila 90 gün, küçükler için daha az süre verir. Daha fazla zamana ihtiyacınız varsa son tarihten önce editörden isteyin." },
      { question: "Büyük düzeltme, makalemin kabul edileceği anlamına mı gelir?", answer: "Otomatik olarak değil, ama derginin ilgilendiği anlamına gelir. Titiz ve iyi belgelenmiş bir düzeltme kabul şansını büyük ölçüde artırır." },
    ],
  },
  "research-problem": {
    takeaways: [
      "Araştırma problemi, tezinizin ele aldığı boşluk, çelişki veya yanıtlanmamış sorudur; bir konudan daha belirlidir.",
      "Alanınızdaki güncel derlemeleri ve çalışmaların gelecek araştırmalar bölümlerini okuyarak bulun.",
      "Problemi kısa bir paragrafla yazın: ne biliniyor, ne eksik ve neden önemli.",
      "Onu genellikle nasıl, neden veya ne ölçüde ile başlayan odaklı ve araştırılabilir bir araştırma sorusuna dönüştürün.",
    ],
    faqs: [
      { question: "Araştırma problemi ile araştırma sorusu arasındaki fark nedir?", answer: "Araştırma problemi neyin bilinmediğini veya belirsiz olduğunu anlatır; araştırma sorusu ise çalışmanızın bu problemi ele almak için yanıtladığı kesin sorudur." },
      { question: "Araştırma sorumun fazla geniş olup olmadığını nasıl anlarım?", answer: "Kelime sayınız ve zamanınız içinde tam olarak yanıtlayamıyorsanız veya birçok farklı yöntem gerektiriyorsa fazla geniştir. Grubu, yeri veya dönemi daraltın." },
      { question: "Araştırma problemi tezde nereye yazılır?", answer: "Girişte, arka plandan sonra ve amaç ile araştırma sorularından önce. Araştırma önerisinde ve özette de özetlenir." },
      { question: "Bir tezde kaç araştırma sorusu olmalı?", answer: "Genellikle bir ana soru, bazen onu parçalara ayıran iki ila dört alt soruyla birlikte." },
    ],
  },
  "systematic-review": {
    takeaways: [
      "Literatür taraması bir konunun tematik bir özetini sunar; sistematik derleme ilgili tüm çalışmaları bulup değerlendirerek tek bir kesin soruyu yanıtlar.",
      "Sistematik derlemeler bir protokol, birden fazla veri tabanında belgelenmiş bir arama, açık dahil etme ölçütleri ve kalite değerlendirmesi kullanır.",
      "Sistematik derlemenin sonuçları genellikle bir PRISMA akış şemasıyla raporlanır ve bazen bir meta-analizde birleştirilir.",
      "Tez bölümü için literatür taraması, derlemenin kendisi çalışmanız olduğunda sistematik derleme kullanın; bu sağlık bilimlerinde yaygındır.",
    ],
    faqs: [
      { question: "Sistematik derleme bir literatür taraması türü müdür?", answer: "Evet. Önceden belirlenmiş ve tekrarlanabilir bir yöntemle en titiz literatür taraması türüdür." },
      { question: "Sistematik derleme ne kadar sürer?", answer: "Arama, tarama ve değerlendirme adımları nedeniyle çoğu zaman birkaç ay. Tez için yapılan bir öğrenci sistematik derlemesi genellikle 3 ila 6 aya planlanır." },
      { question: "PRISMA nedir?", answer: "Sistematik derlemeler için bir raporlama yönergesi. Akış şeması kaç çalışmanın bulunduğunu, tarandığını, hariç tutulduğunu ve dahil edildiğini gösterir." },
      { question: "Kapsam belirleme derlemesi (scoping review) nedir?", answer: "Geniş bir konudaki kanıtları her çalışmanın kalitesini değerlendirmeden sistematik olarak haritalayan bir derleme. Bir alan yeni veya çeşitli olduğunda faydalıdır." },
    ],
  },
  "dissertation-structure": {
    takeaways: [
      "Standart bir tez özet, giriş, literatür taraması, yöntem, bulgular, tartışma, sonuç, kaynakça ve eklerden oluşur.",
      "Tipik paylar: giriş %10, literatür taraması %20–30, yöntem %10–15, bulgular %15–20, tartışma %15–20, sonuç %5–10.",
      "Beşerî bilimler tezleri yöntem, bulgular ve tartışma yerine çoğu zaman tematik bölümler kullanır.",
      "Özeti en son yazın ve farklı olduğu yerlerde her zaman bölümünüzün kılavuzuna uyun.",
    ],
    faqs: [
      { question: "Bir tezin bölümleri nelerdir?", answer: "Genellikle giriş, literatür taraması, yöntem, bulgular, tartışma ve sonuç; öncesinde özet, sonrasında kaynakça ve ekler yer alır." },
      { question: "Bulgular ile tartışma arasındaki fark nedir?", answer: "Bulgular bölümü bulduklarınızı yorumsuz sunar; tartışma ise bulguların ne anlama geldiğini açıklar ve önceki araştırmalarla karşılaştırır." },
      { question: "Önce hangi bölümü yazmalıyım?", answer: "Birçok öğrenci literatür taraması ve yöntemle başlar, analizden sonra bulguları ve tartışmayı yazar, giriş, sonuç ve özetle bitirir." },
      { question: "Yüksek lisans tezi ile doktora tezi aynı yapıda mıdır?", answer: "Evet, çoğu ülkede yapı aynıdır; üniversiteler arasında yalnızca uzunluk ve adlandırma değişir." },
    ],
  },
  "literature-review": {
    takeaways: [
      "Literatür taraması bir konu hakkında neyin bilindiğini, çalışmaların birbiriyle nasıl ilişkili olduğunu ve araştırmanız için boşluğun nerede olduğunu gösterir.",
      "Altı adımda yazın: kapsamı belirleyin, sistematik arayın, kaynakları değerlendirin, temaları ve boşlukları bulun, yapı seçin, eleştirel yazın.",
      "Tek tek çalışmaların özetlerinden oluşan bir liste olarak değil, tema veya tartışmaya göre düzenleyin.",
      "Bir tezde genellikle kelime sayısının %20–30'unu oluşturur.",
    ],
    faqs: [
      { question: "Bir literatür taramasında kaç kaynak olmalı?", answer: "Seviyeye bağlıdır: lisans tezi için çoğu zaman 20 ila 40, yüksek lisans için 40 ila 80, doktora için daha fazla. İlgililik sayıdan daha önemlidir." },
      { question: "Literatür taramasını nasıl yapılandırırım?", answer: "Çoğu tarama temaya göre yapılandırılır; diğerleri kronolojik veya yöntemseldir. Her bölüm çalışmaları karşılaştırır ve hâlâ bilinmeyenle biter." },
      { question: "Literatür taraması kendi görüşümü içerebilir mi?", answer: "Kişisel görüş yerine kanıta dayalı eleştirel değerlendirmenizi içerir: hangi çalışmaların daha güçlü olduğu, nerede ayrıştıkları ve neyin eksik olduğu." },
      { question: "Literatür taraması ile açıklamalı kaynakça arasındaki fark nedir?", answer: "Açıklamalı kaynakça kaynakları tek tek özetler; literatür taraması ise onları temaya göre düzenlenmiş bir argümanda sentezler." },
    ],
  },
  "citation-styles": {
    takeaways: [
      "APA psikoloji, eğitim, hemşirelik ve sosyal bilimlerde standarttır; Harvard İngiltere üniversitelerinde yaygındır; MLA edebiyat ve dillerde, Chicago tarihte kullanılır.",
      "Vancouver (tıp) ve IEEE (mühendislik) numaralı kaynaklar kullanır.",
      "Ödev talimatınızdaki veya kılavuzunuzdaki stile uyun ve tek bir stili tutarlı biçimde kullanın.",
      "Zotero, Mendeley veya EndNote gibi bir kaynak yönetim programı zaman kazandırır ve hataları önler.",
    ],
    faqs: [
      { question: "APA ile Harvard arasındaki fark nedir?", answer: "İkisi de yazar-tarih stilidir. APA'nın katı kurallara sahip tek bir resmî kılavuzu (7. baskı) vardır; Harvard'ın ise birçok üniversite sürümü vardır, kurumunuzun kılavuzuna uyun." },
      { question: "Stil belirtilmemişse hangisini kullanmalıyım?", answer: "Hocanıza sorun ya da alanınızda en yaygın stili kullanın: sosyal bilimler için APA, beşerî bilimler için MLA, tıp için Vancouver, mühendislik için IEEE." },
      { question: "Kaynakça (reference list) ile bibliyografya arasındaki fark nedir?", answer: "Kaynakça yalnızca atıf yaptığınız kaynakları içerir; bibliyografya ise okuyup atıf yapmadığınız kaynakları da içerebilir." },
      { question: "Başka sözcüklerle ifade ettiğim fikirlere de atıf yapmalı mıyım?", answer: "Evet. Bir kaynaktan alınan her fikir, olgu veya bulgu, ister alıntılayın ister kendi sözcüklerinizle ifade edin, atıf gerektirir." },
    ],
  },
  "research-proposal": {
    takeaways: [
      "Araştırma önerisi, projenizin önemli, özgün, uygulanabilir ve iyi planlanmış olduğunu gösterir.",
      "Genellikle başlık, arka plan, amaçlar ve araştırma soruları, literatür taraması, yöntem, etik, zaman planı ve kaynakçayı içerir.",
      "Tez önerileri çoğu zaman 1.000–2.000 kelime; yüksek lisans ve doktora başvuru önerileri 1.500–3.000 kelimedir.",
      "Yöntemler ve zamanlama konusunda net olun: belirsiz planlar önerilerin reddedilmesinin en yaygın nedenidir.",
    ],
    faqs: [
      { question: "Araştırma önerisi ne uzunluktadır?", answer: "Tez için çoğu zaman 1.000 ila 2.000 kelime, yüksek lisans veya doktora başvurusu için 1.500 ila 3.000 kelime. Belirtilen sınıra her zaman uyun." },
      { question: "Araştırma önerisinin en önemli kısmı nedir?", answer: "Araştırma sorusu ve yöntem: değerlendiriciler net bir soru ve onu yanıtlamanın gerçekçi bir yolunu görmek ister." },
      { question: "Öneri onaylandıktan sonra araştırmamı değiştirebilir miyim?", answer: "Genellikle evet, makul sınırlar içinde. Küçük değişiklikler normaldir; büyük değişiklikleri danışmanınızla görüşün ve yöntem bölümünde açıklayın." },
      { question: "Araştırma önerisinde kaynakça gerekli mi?", answer: "Evet. Boşluğu gösteren ve yöntemlerinizi destekleyen temel çalışmalara programınızın kullandığı stilde atıf yapmalıdır." },
    ],
  },
  "essay-introduction": {
    takeaways: [
      "Bir yazının girişi üç bölümden oluşur: açılış, bağlam ve tez cümlesi.",
      "Genellikle yazının yaklaşık %10'udur: 1.000 kelime için yaklaşık 100, 2.500 kelime için 200–250 kelime.",
      "Net bir tezle ve uzun yazılarda yapının kısa bir planıyla bitirin.",
      "Pek çok yazar, yazının neyi savunduğunu bildikten sonra girişi en son yazar.",
    ],
    faqs: [
      { question: "Yazının girişi ne uzunlukta olmalı?", answer: "Toplam kelime sayısının yaklaşık %10'u; 3.000 kelimenin altındaki yazılarda genellikle tek bir paragraf." },
      { question: "Akademik bir yazı için iyi bir açılış nedir?", answer: "Doğrudan konunuza götüren ilgili bir olgu, istatistik, kısa bir örnek veya problem. Sözlük tanımlarından ve tarih hakkında genel ifadelerden kaçının." },
      { question: "Girişi önce mi sonra mı yazmalıyım?", answer: "Size yol göstermesi için önce kısa bir sürüm yazın, sonra yazının son argümanına uyması için sonunda yeniden yazın." },
      { question: "Girişte \"ben\" diyebilir miyim?", answer: "Alanınıza ve hocanıza bağlıdır. Yansıtıcı yazılar bunu sık kullanır; çoğu tartışmacı yazı ise kişisel olmayan bir üslubu tercih eder." },
    ],
  },
};

export default qa;

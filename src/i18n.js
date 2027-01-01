// Turkish / English. The pages are written in Turkish; English is applied on top by swapping text nodes
// (and aria-label / title / alt) whose exact Turkish text is a key below. The original text is kept, so
// switching back needs no reload. The choice is stored; with none, a browser not set to Turkish gets
// English. ?lang=en / ?lang=tr in the address also sets it.
const KEY = 'ikarus-lang';

const EN = {
  // shared chrome (both pages)
  'İKARUS · Otonom İHA Takımı': 'İKARUS · Autonomous UAV Team',
  'İlk Uçağımız · İKARUS': 'Our First Aircraft · İKARUS',
  'Uçaklarımız': 'Our aircraft',
  'Yeni uçağımız': 'Our new aircraft',
  'Güncel · SUAS 2027 · TEKNOFEST': 'Current · SUAS 2027 · TEKNOFEST',
  'İlk uçağımız': 'Our first aircraft',
  'Sabit kanatlı savaşan İHA · 2026': 'Fixed-wing combat UAV · 2026',
  'Tema değiştir': 'Change theme',
  'OTONOM SABİT KANAT İHA': 'AUTONOMOUS FIXED-WING UAV',

  // hero
  'Yeni uçağımız · TOBB ETÜ': 'Our new aircraft · TOBB ETÜ',
  'Teknik özet': 'Specs',
  Tasarım: 'Design',
  Ekibimiz: 'Our team',
  'Yeni uçağımızın çizgi çizimi: dört dikey pervaneli, çift kuyruk kirişli uçak':
    'Line drawing of our new aircraft: four vertical-lift propellers and twin tail booms',
  'Yeni uçağımızın yaklaşık tasarımı': 'Approximate design of our new aircraft',

  // in one sentence / what we do
  'Tek cümleyle': 'In one sentence',
  'Tam otonom hedeflenen, kamerasıyla çevresini tanıyan ve kendi kararını veren bir uçak tasarlıyor, kendi ellerimizle üretiyoruz.':
    'We are designing, and building with our own hands, an aircraft meant to fly fully autonomously, recognise its surroundings with its camera and make its own decisions.',
  'Amacımız sınıfta öğrendiklerimizi gerçek bir ürüne dönüştürmek ve uluslararası bir yarışmada üniversitemizi temsil etmek.':
    'Our aim is to turn what we learn in class into a real product and to represent our university at an international competition.',
  'Ne yapıyoruz?': 'What are we doing?',
  'Otonom, Akıllı, Yerli Bir Uçak': 'An Autonomous, Smart, Home-Built Aircraft',
  '2 m': '2 m',
  'Kanat genişliği': 'Wingspan',
  '~25 dk': '~25 min',
  'Tek şarjla uçuş': 'Flight on one charge',
  'Hedef ağırlık': 'Target weight',
  'Kendi Kendine Uçar': 'Flies Itself',
  'Kalkıştan inişe kadar otonom şekilde uçar.': 'It flies autonomously from take-off to landing.',
  'Gördüğünü Tanır': 'Recognises What It Sees',
  'Kamerası ve yapay zekâsıyla havadaki diğer uçakları ayırt eder.':
    'With its camera and AI it picks out other aircraft in the air.',
  'Riskten Kaçar': 'Avoids Risk',
  'Yasak bölgeleri bilir, rotasını kendisi değiştirir.': 'It knows the no-fly zones and changes its own route.',

  // competitions
  Hedeflerimiz: 'Our goals',
  'SUAS 2027 ve TEKNOFEST Savaşan İHA': 'SUAS 2027 and TEKNOFEST Combat UAV',
  'Yeni uçağımızla iki yarışmada mücadele edeceğiz.': 'We will compete in two competitions with our new aircraft.',
  'ABD · uluslararası': 'USA · international',
  "Dünyanın dört bir yanından takımların kendi yaptıkları otonom uçaklarla gerçek görev senaryolarında yarıştığı uluslararası bir yarışma. 2002'den beri her yıl düzenleniyor; otonom uçuş, tespit ve görev becerileri ölçülüyor.":
    'An international competition where teams from around the world fly autonomous aircraft they built themselves through realistic mission scenarios. Held every year since 2002, it tests autonomous flight, detection and mission skills.',
  'TEKNOFEST Savaşan İHA': 'TEKNOFEST Combat UAV',
  'Türkiye · ulusal': 'Türkiye · national',
  "TEKNOFEST kapsamında düzenlenen, takımların İHA'larıyla havada rakip İHA'ları otonom olarak tespit edip kilitlendiği yarışma. İlk uçağımızı da bu yarışma için tasarlamıştık.":
    'A TEKNOFEST competition in which teams’ UAVs autonomously detect and lock on to rival UAVs in the air. We designed our first aircraft for this competition too.',

  // where are we
  'Neredeyiz?': 'Where are we?',
  'Kâğıttan Atölyeye Geçtik': 'From Paper to the Workshop',
  'Takımın kuruluşu': 'Team founded',
  'Kasım 2025': 'November 2025',
  'Tasarım analizleri': 'Design analyses',
  Tamamlandı: 'Done',
  'Malzeme seçimi ve bütçe': 'Materials and budget',
  'Üretim ve montaj': 'Manufacturing and assembly',
  'Devam ediyor': 'In progress',
  'Uçuş testleri': 'Flight tests',
  Sırada: 'Next',
  Yarışma: 'Competition',
  "Tasarım analizlerini, malzeme seçimini ve bütçeyi tamamladık; şu anda atölyede üretim ve montaj aşamasındayız. Sırada uçuş testleri, ardından 2027'de yarışma var.":
    'We have finished the design analyses, material selection and budget; we are now manufacturing and assembling in the workshop. Flight tests come next, then the competition in 2027.',

  // specs
  'Merak edenler için': 'For the curious',
  'Teknik Özet': 'Specifications',
  Özellik: 'Property',
  Değer: 'Value',
  'Kanat açıklığı': 'Wingspan',
  '2.000 mm': '2,000 mm',
  'Gövde uzunluğu': 'Fuselage length',
  '1.350 mm': '1,350 mm',
  'Kalkış ağırlığı': 'Take-off weight',
  '6 kg (hedef)': '6 kg (target)',
  'Seyir hızı': 'Cruise speed',
  '17 m/s (72 km/sa)': '17 m/s (61 km/h)',
  'Uçuş süresi': 'Flight time',
  '~25 dakika': '~25 minutes',
  Sistem: 'System',
  Kullanılan: 'Used',
  'Yapay zekâ bilgisayarı': 'AI computer',
  Otopilot: 'Autopilot',
  'Görüntü aktarımı': 'Video link',
  'YOLO11s ile rakip tespiti; Herelink video': 'Rival detection with YOLO11s; Herelink video',
  Haberleşme: 'Communication',
  'RFD900x telemetri': 'RFD900x telemetry',
  Batarya: 'Battery',
  '8.000 mAh (3S Li-Po) × 2': '8,000 mAh (3S Li-Po) × 2',
  'Tüm analizler, sistem mimarisi ve görev algoritmaları detaylı teknik raporumuzda yer alıyor.':
    'All analyses, the system architecture and the mission algorithms are in our detailed technical report.',

  // design
  '4+1 VTOL: Dikey Kalkan Sabit Kanat': '4+1 VTOL: A Fixed Wing That Takes Off Vertically',
  'Dört kaldırma rotoru uçağı dikey olarak kaldırır; havalanınca arkadaki itici motor devreye girer ve uçak sabit kanadıyla uçmaya devam eder. Kaldırma motorlarını taşıyan iki bom aynı zamanda ters V kuyruğu taşır.':
    'Four lift rotors raise the aircraft vertically; once airborne, the pusher motor at the back takes over and the aircraft flies on with its fixed wing. The two booms that carry the lift motors also carry the inverted V tail.',
  'Ön tasarım, Rev. 0 (12.11.2026). Ölçüler milimetredir; CAD ve analizlerle kesinleşecek.':
    'Preliminary design, Rev. 0 (12.11.2026). Dimensions in millimetres; to be finalised with CAD and analyses.',
  'Boyut tablosu': 'Dimensions',
  Kanat: 'Wing',
  'Açıklık / alan / açıklık oranı': 'Span / area / aspect ratio',
  '2000 mm / 0,70 m² / 5,71': '2000 mm / 0.70 m² / 5.71',
  'Sivrilme oranı (λ)': 'Taper ratio (λ)',
  '0,60': '0.60',
  'Kök / uç veter': 'Root / tip chord',
  '437,5 mm / 262,5 mm': '437.5 mm / 262.5 mm',
  'Ortalama aerodinamik veter (MAC)': 'Mean aerodynamic chord (MAC)',
  '357,3 mm, eksenden 458 mm': '357.3 mm, 458 mm from the centreline',
  'Ok açısı': 'Sweep',
  'Çeyrek veter hattı düz (0°), hücum kenarı 2,5°': 'Quarter-chord line straight (0°), leading edge 2.5°',
  Profil: 'Airfoil',
  Kanatçık: 'Aileron',
  "Yerel veterin %25'i, eksenden 560–960 mm": '25% of local chord, 560–960 mm from the centreline',
  Yerleşim: 'Layout',
  'Gövde + kuyruk boyu': 'Fuselage + tail length',
  'Pervaneler dahil toplam boy': 'Overall length incl. propellers',
  'Gövde podu': 'Fuselage pod',
  '765 mm boy, 170 × 180 mm kesit': '765 mm long, 170 × 180 mm cross-section',
  'Çeyrek veter hattı (burundan)': 'Quarter-chord line (from the nose)',
  'Hedef ağırlık merkezi': 'Target centre of gravity',
  'Burundan 420 mm (%28 MAC)': '420 mm from the nose (28% MAC)',
  'Bom aralığı / bom': 'Boom spacing / boom',
  '900 mm / Ø25 karbon boru, ~1425 mm': '900 mm / Ø25 carbon tube, ~1425 mm',
  'Kaldırma motoru kolu': 'Lift motor arm',
  'Ağırlık merkezinden öne ve arkaya 464 mm': '464 mm fore and aft of the centre of gravity',
  'Kaldırma pervanesi': 'Lift propeller',
  '15" (Ø381 mm), 4 adet': '15" (Ø381 mm), 4 of them',
  'İtici pervane': 'Pusher propeller',
  '16×8 (Ø406 mm), pod arkasında, burundan 800 mm': '16×8 (Ø406 mm), behind the pod, 800 mm from the nose',
  'İtici pervane – yer açıklığı': 'Pusher propeller – ground clearance',
  '57 mm (iniş takımı 310 mm)': '57 mm (landing gear 310 mm)',
  'Toplam yükseklik': 'Overall height',
  'Kuyruk (ters V)': 'Tail (inverted V)',
  'Açı (Γ, yataydan)': 'Angle (Γ, from horizontal)',
  'Panel açıklığı (gerçek boy)': 'Panel span (true length)',
  'Toplam alan': 'Total area',
  '0,242 m²': '0.242 m²',
  'Yatay / dikey hacim katsayısı': 'Horizontal / vertical volume coefficient',
  '0,50 / 0,043': '0.50 / 0.043',
  Ruddervator: 'Ruddervator',
  "Veterin %30'u": '30% of chord',

  // tail choice
  'Kuyruk seçimi: neden ters V?': 'Tail choice: why an inverted V?',
  'Ters V kuyruklu çift bomu seçtik.': 'We chose twin booms with an inverted V tail.',
  'Kaldırma motorlarını taşıyan iki bom kuyruğu da taşıyor; ayrı bir kuyruk konisine gerek kalmıyor ve kuyruk bomları birbirine bağlayarak yapıyı rijitleştiriyor.':
    'The two booms that carry the lift motors carry the tail as well, so no separate tail cone is needed, and the tail ties the booms together and stiffens the structure.',
  'İtici motor gövdenin arkasında, ağırlık merkezinin yalnızca 380 mm gerisinde duruyor (diğer iki seçenekte ~940 mm); bu yüzden dengeyi kurmak için bataryayı öne itmek gerekmiyor. Pervane iki bomun arasında korunuyor ve kuyruğun bozmadığı temiz akışta çalışıyor.':
    'The pusher motor sits at the back of the fuselage, only 380 mm behind the centre of gravity (~940 mm in the other two options), so the battery does not have to be pushed forward to balance it. The propeller is shielded between the two booms and runs in clean air the tail has not disturbed.',
  'Bedeli daha uzun bomlar ve kuyruk yüzeylerinin karışık (ruddervator) kumandası; otopilotumuz bunu destekliyor.':
    'The price is longer booms and mixed (ruddervator) control of the tail surfaces, which our autopilot supports.',
  'Değerlendirdiğimiz üç seçenek aynı kanat, aynı 4+1 düzen ve arkada itici motorla çizildi; kuyruk hacim katsayıları yaklaşık eşit tutuldu.':
    'The three options we considered were drawn with the same wing, the same 4+1 layout and a rear pusher motor; the tail volume coefficients were kept roughly equal.',
  'Klasik kuyruk': 'Conventional tail',
  'Üst görünüş A': 'Top view A',
  'Ön görünüş A': 'Front view A',
  'Gövdeye bağlı yatay ve dikey kuyruk, itici motor kuyruk ucunda · kuyruk kolu 726 mm, bom aralığı 640 mm':
    'Horizontal and vertical tail on the fuselage, pusher motor at the tail end · tail arm 726 mm, boom spacing 640 mm',
  Avantajlar: 'Pros',
  'En basit kontrol: irtifa ve istikamet dümeni ayrı, karıştırma yok':
    'Simplest control: separate elevator and rudder, no mixing',
  'Davranışı en öngörülebilir olan; ayar ve trim kolay': 'The most predictable behaviour; easy to set up and trim',
  'Kısa ve hafif kaldırma bomları, düşük yuvarlanma ataleti': 'Short, light lift booms and low roll inertia',
  Dezavantajlar: 'Cons',
  'İtici motor gövdenin en ucunda: ağırlık merkezi geriye kayar, bataryayı öne almak gerekir':
    'Pusher motor at the very end of the fuselage: the centre of gravity moves aft and the battery must go forward',
  'Pervane, kuyruğun bozduğu akışta çalışır: titreşim ve gürültü':
    'The propeller runs in air disturbed by the tail: vibration and noise',
  'Kuyruk konisi hem kuyruk yükünü hem motor itkisini taşır, güçlendirme ister':
    'The tail cone carries both the tail loads and the motor thrust and needs reinforcing',
  'Yatay kuyruk arka kaldırma pervanelerine çok yakın': 'The horizontal tail is very close to the rear lift propellers',
  'V kuyruk': 'V tail',
  'Üst görünüş B': 'Top view B',
  'Ön görünüş B': 'Front view B',
  'Gövdeye bağlı V kuyruk, itici motor kuyruk ucunda · kuyruk kolu 714 mm, bom aralığı 640 mm':
    'V tail on the fuselage, pusher motor at the tail end · tail arm 714 mm, boom spacing 640 mm',
  'İki yüzey, iki servo: klasik kuyruğa göre daha az parça ve girişim sürüklemesi':
    'Two surfaces, two servos: fewer parts and less interference drag than a conventional tail',
  'Yüzeyler yukarıda, arka kaldırma pervanelerinin akışından uzak':
    'The surfaces sit high, away from the rear lift propellers’ wash',
  'Kısa bomlar, düşük yuvarlanma ataleti': 'Short booms, low roll inertia',
  'A ile aynı sorun: itici motor en uçta, ağırlık merkezi geride':
    'Same problem as A: pusher motor at the very end, centre of gravity aft',
  'Ruddervator karışımı gerekir; dümen verince ters yönde yuvarlanma eğilimi':
    'Needs ruddervator mixing; rudder input tends to roll the aircraft the wrong way',
  'Aynı kararlılık için toplam alan klasik kuyruktan az değil, kök bağlantısı daha çok zorlanır':
    'For the same stability the total area is no smaller than a conventional tail, and the root joint is loaded more',
  'Ters V, çift bom': 'Inverted V, twin booms',
  Seçilen: 'Chosen',
  'Üst görünüş C': 'Top view C',
  'Ön görünüş C': 'Front view C',
  'Bomlara bağlı ters V kuyruk, itici motor pod arkasında · kuyruk kolu 765 mm, bom aralığı 900 mm':
    'Inverted V tail on the booms, pusher motor behind the pod · tail arm 765 mm, boom spacing 900 mm',
  'Bomlar hem kaldırma motorlarını hem kuyruğu taşır, ayrı kuyruk konisi yok':
    'The booms carry both the lift motors and the tail; no separate tail cone',
  "İtici motor ağırlık merkezinin 380 mm arkasında (A ve B'de ~940 mm): denge kolay":
    'Pusher motor 380 mm behind the centre of gravity (~940 mm in A and B): easy to balance',
  'Pervane iki bom arasında korunur ve temiz akışta çalışır': 'The propeller is shielded between the booms and runs in clean air',
  'Kapalı üçgen yapı bomları birbirine bağlar, burulmaya karşı rijit':
    'The closed triangle ties the booms together and resists twisting',
  'Kuyruk yüzeyleri itici pervane akışının dışında kalır: titreşim az':
    'The tail surfaces stay out of the pusher propeller’s wash: little vibration',
  'Bom aralığı 900 mm: daha uzun bom, daha yüksek yuvarlanma ataleti, kanat–bom bağlantısı kritik':
    'Boom spacing 900 mm: longer booms, higher roll inertia, a critical wing–boom joint',
  'Ruddervator karışımı gerekir (PX4 destekliyor)': 'Needs ruddervator mixing (PX4 supports it)',
  'Bomlar esnerse kuyruk açısı değişir; Ø25 mm altına inilmemeli':
    'If the booms flex the tail angle changes; they should not go below Ø25 mm',

  // how it flies
  'Nasıl uçar?': 'How does it fly?',
  'Dikey Kalkar, Sabit Kanatla Uçar': 'Takes Off Vertically, Flies on a Fixed Wing',
  'Aşağı kaydırın: uçağımız bir uçuşun beş evresinden geçiyor. Her evrede hangi motorların çalıştığını yandaki listede görebilirsiniz.':
    'Scroll down: our aircraft goes through the five phases of a flight. The list alongside shows which motors run in each phase.',
  'Uçağın kalkıştan inişe uçuş evrelerini gösteren animasyon':
    'Animation of the aircraft’s flight phases from take-off to landing',
  Hız: 'Speed',
  İrtifa: 'Altitude',
  temsili: 'illustrative',
  'Kaldırma motorları ×4': 'Lift motors ×4',
  'İtici motor': 'Pusher motor',
  'Dikey kalkış': 'Vertical take-off',
  'Dört kaldırma motoru uçağı yerden dik olarak kaldırır; pist gerekmez.':
    'Four lift motors raise the aircraft straight up off the ground; no runway needed.',
  'İleri uçuşa geçiş': 'Transition to forward flight',
  'İtici motor çalışır, uçak hızlanır. Kanat taşımaya başladıkça kaldırma motorları kısılır.':
    'The pusher motor starts and the aircraft speeds up. As the wing takes the load, the lift motors are throttled back.',
  Seyir: 'Cruise',
  'Yalnızca itici motor çalışır, uçağı kanat taşır. Uzun ve verimli uçuş bu evrede yapılır.':
    'Only the pusher motor runs and the wing carries the aircraft. This is where the long, efficient flying happens.',
  'Geri geçiş': 'Back transition',
  'Kaldırma motorları yeniden devreye girer, itici kısılır ve uçak yavaşlayarak havada asılı kalır.':
    'The lift motors come back on, the pusher is throttled back and the aircraft slows down to a hover.',
  'Dikey iniş': 'Vertical landing',
  'Uçak inilecek noktanın üstünde dik olarak alçalır ve yere konar.':
    'The aircraft descends straight down over the landing spot and touches down.',

  // 3D model
  '3B model': '3D model',
  'Döndürün, Yakınlaştırın, İnceleyin': 'Rotate, Zoom, Explore',
  'Teknik resimdeki ölçülerle kurulmuş basitleştirilmiş model. Sürükleyerek döndürün, tekerlek ya da iki parmakla yakınlaştırın.':
    'A simplified model built to the dimensions in the technical drawing. Drag to rotate; use the wheel or two fingers to zoom.',
  'Uçuş modu': 'Flight mode',
  'Dikey uçuş': 'Vertical flight',
  'İleri uçuş': 'Forward flight',
  'Model yükleniyor…': 'Loading model…',
  '3B model bu tarayıcıda açılamadı.': 'The 3D model could not be opened in this browser.',

  // mission
  Görev: 'Mission',
  'Rotasını Kendisi Değiştirir': 'It Changes Its Own Route',
  'Temsili bir görev: uçak dikey kalkar, rota noktalarını sırayla dolaşır, yasak bölgelerin etrafından dolaşır, arama alanını şerit şerit tarar ve kalktığı yere geri iner.':
    'An illustrative mission: the aircraft takes off vertically, visits the waypoints in order, flies around the no-fly zones, sweeps the search area strip by strip and lands back where it started.',
  'Temsili görev haritası: rota noktaları, iki yasak bölge, arama alanı ve uçağın izlediği rota':
    'Illustrative mission map: waypoints, two no-fly zones, the search area and the route the aircraft flies',
  YASAK: 'NO-FLY',
  'ARAMA ALANI': 'SEARCH AREA',
  Duraklat: 'Pause',
  Oynat: 'Play',
  'izlenen rota': 'route flown',
  'doğrudan hat (yasak bölgeden geçerdi)': 'direct line (crosses a no-fly zone)',
  'yasak bölge': 'no-fly zone',
  'arama alanı': 'search area',

  // approach / team / story
  Yaklaşımımız: 'Our approach',
  'Fikri Projeye, Projeyi Gerçeğe Dönüştüren Bir Takımız.': 'A Team That Turns Ideas into Projects, and Projects into Reality.',
  'İKARUS olarak yalnızca bir yarışmaya katılmayı değil, öğrendiklerimizi gerçek bir mühendislik deneyimine dönüştürmeyi hedefliyoruz. Tasarımdan yazılıma, elektronik sistemlerden üretime kadar tüm süreçleri kendi bünyemizde geliştiriyor; farklı disiplinlerden gelen bilgi ve becerilerimizi ortak bir amaç doğrultusunda birleştiriyoruz.':
    'At İKARUS we aim not just to enter a competition but to turn what we learn into real engineering experience. We develop everything in-house, from design to software and from electronics to manufacturing, bringing together knowledge and skills from different disciplines towards a shared goal.',
  'Biz kimiz?': 'Who are we?',
  'Dört Ekip, Tek Uçak': 'Four Teams, One Aircraft',
  'İKARUS, 2025 Kasım ayında TOBB ETÜ öğrencileri ile kurulan bir takımdır. Multidisipliner bir yapıya sahibiz; her ekip projenin bir parçasından sorumludur.':
    'İKARUS is a team founded by TOBB ETÜ students in November 2025. We are multidisciplinary; each team is responsible for one part of the project.',
  'Yazılım Birimi': 'Software',
  'Görüntü işleme, otonom hareket ve uçuş algoritmalarının geliştirilmesi, simülasyon ortamlarının kurulması ve sistem entegrasyonu.':
    'Image processing, autonomous motion and flight algorithms, setting up simulation environments and system integration.',
  'Donanım Birimi': 'Hardware',
  'Güç dağıtımı, itki kontrolü, elektronik bağlantılar, yer istasyonu haberleşme protokolleri ve uçuş kontrol kartı tasarım/doğrulama çalışmaları.':
    'Power distribution, thrust control, electronic wiring, ground station communication protocols and flight controller board design and validation.',
  'Mekanik Birimi': 'Mechanical',
  'İHA aerodinamik tasarımı, kanat profili seçimi, yapısal analizler, üretim planlaması ve malzeme araştırması.':
    'UAV aerodynamic design, airfoil selection, structural analyses, production planning and materials research.',
  'Sponsorluk ve İletişim': 'Sponsorship and Communication',
  'Firmalarla ve yarışma jürileriyle iletişim kurma, sosyal medya içerikleri üretimi, bütçe hesabı ve araştırması.':
    'Contact with companies and competition juries, social media content, budgeting and research.',
  'Takım hikâyemiz': 'Our story',
  'Her Uçuş Bir Hayalle Başlar.': 'Every Flight Begins with a Dream.',
  'Yunan mitolojisinde İkarus, gökyüzüne ulaşma hayaliyle kanatlarını takıp güneşe doğru uçan bir gençti. Düşüşüne rağmen ardında insanlığın bitmeyen keşfetme arzusunu bıraktı.':
    'In Greek mythology, Icarus was a young man who put on wings and flew towards the sun, dreaming of reaching the sky. Despite his fall, he left behind humanity’s endless urge to explore.',
  "Biz de bu hikâyeden ilham alarak bir araya geldik. Farklı disiplinlerden gelen, aynı hayali paylaşan bir takım olarak İkarus'un gökyüzüne duyduğu tutkuyu mühendislikle gerçeğe dönüştürüyoruz.":
    'This story inspired us to come together. As a team from different disciplines sharing the same dream, we turn Icarus’s passion for the sky into reality through engineering.',
  'İlk çizimlerden üretime kadar öğrendik, denedik ve birlikte geliştirdik.':
    'From the first sketches to production, we learned, experimented and improved together.',
  "Biz İkarus'un hayalini bugünün teknolojisiyle yeniden yazıyoruz. Kanatlarımızı bilgiyle güçlendiriyor, rotamızı birlikte çiziyoruz.":
    'We are rewriting Icarus’s dream with today’s technology. We strengthen our wings with knowledge and chart our course together.',

  // first aircraft / support / footer
  'İlk uçağımızın kaplamalı üç boyutlu tasarımı': 'Rendered 3D design of our first aircraft',
  'Yolculuğumuz Bu Uçakla Başladı': 'Our Journey Began with This Aircraft',
  'Yeni uçağımızdan önce, otonom kilitlenme ve kamikaze görevleri için sabit kanatlı bir savaşan İHA tasarladık. Tasarım, analiz ve test çalışmalarının tamamı ilk uçağımızın sayfasında.':
    'Before our new aircraft, we designed a fixed-wing combat UAV for autonomous lock-on and kamikaze missions. All of its design, analysis and test work is on our first aircraft’s page.',
  'mm kanat': 'mm wingspan',
  '6,5': '6.5',
  'kg kalkış ağırlığı': 'kg take-off weight',
  'dk uçuş': 'min flight',
  'İlk uçağımızı inceleyin': 'See our first aircraft',
  'Destek olun': 'Support us',
  'Her büyük uçuş, arkasında inananların desteğini taşır.': 'Every great flight carries the support of those who believe in it.',
  'Malzeme, üretim (lazer kesim, karbon fiber), ulaşım ya da konaklama desteğiyle veya sponsor olarak bu yolculuğun parçası olabilirsiniz.':
    'You can be part of this journey by helping with materials, manufacturing (laser cutting, carbon fibre), travel or accommodation, or as a sponsor.',
  'Bize ulaşın:': 'Contact us:',
  'Gökyüzünde buluşmak dileğiyle.': 'Hoping to meet you in the sky.',
};

// Elements whose Turkish wording spans inline markup that English orders differently: keyed by the
// element's whitespace-normalised text, replaced as a whole.
const EN_HTML = {
  'Geleceğin hava teknolojilerini yalnızca hayal etmekle kalmıyor, bilgi birikimimizi, mühendislik becerilerimizi ve üretim tutkumuzu bir araya getirerek onları gerçeğe dönüştürüyoruz.':
    'We don’t just <strong>dream</strong> of the aviation technologies of the future: bringing together our knowledge, our engineering skills and our passion for building, <strong>we make them real.</strong>',
};

const ATTRS = ['aria-label', 'title', 'alt'];
const norm = (s) => s.replace(/\s+/g, ' ').trim();

const pick = () => {
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'en' || q === 'tr') return q;
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === 'en' || saved === 'tr') return saved;
  } catch {
    /* ignore */
  }
  const langs = navigator.languages?.length ? navigator.languages : [navigator.language || 'tr'];
  return langs.some((l) => /^tr\b/i.test(l)) ? 'tr' : 'en';
};

export let lang = pick();
export const t = (s) => (lang === 'en' && EN[s]) || s;

// Collected once, from the page as written (Turkish): [node, Turkish, English] for text nodes,
// [element, attribute, Turkish, English] for attributes, [element, Turkish HTML, English HTML].
let texts = null;
let attrs = null;
let blocks = null;
let pageTitle = null;

const collect = (scope) => {
  texts = [];
  attrs = [];
  blocks = [];
  pageTitle = [document.title, EN[norm(document.title)] || document.title];
  const skipped = new Set();
  for (const el of scope.querySelectorAll('p, li, h1, h2, h3, span, b, strong')) {
    const html = EN_HTML[norm(el.textContent)];
    if (html && !el.closest('[data-i18n-done]')) {
      blocks.push([el, el.innerHTML, html]);
      el.dataset.i18nDone = '';
      skipped.add(el);
    }
  }
  const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
    acceptNode: (n) => {
      if (n.nodeType === 1) return n.matches('script, style') || skipped.has(n) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP;
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const key = norm(n.nodeValue);
    if (!key || !(key in EN)) continue;
    const [, lead, , tail] = n.nodeValue.match(/^(\s*)([\s\S]*?)(\s*)$/);
    texts.push([n, n.nodeValue, lead + EN[key] + tail]);
  }
  for (const el of scope.querySelectorAll(ATTRS.map((a) => `[${a}]`).join(','))) {
    for (const a of ATTRS) {
      const v = el.getAttribute(a);
      if (v && EN[norm(v)]) attrs.push([el, a, v, EN[norm(v)]]);
    }
  }
};

const apply = (scope) => {
  const en = lang === 'en';
  // a page translated only in part keeps lang="tr" and marks just the translated part
  (scope === document.body ? document.documentElement : scope).lang = lang;
  document.title = en ? pageTitle[1] : pageTitle[0];
  for (const [n, tr, enText] of texts) n.nodeValue = en ? enText : tr;
  for (const [el, a, tr, enText] of attrs) el.setAttribute(a, en ? enText : tr);
  for (const [el, tr, enHtml] of blocks) el.innerHTML = en ? enHtml : tr;
};

// scope: the part of the page that has translations (the whole body on the main page, the top bar on
// the Turkish-only report). note: text shown under the top bar while English is on.
export function initI18n({ scope = document.body, note = null } = {}) {
  const btn = document.getElementById('langBtn');
  collect(scope);
  let noteEl = null;
  if (note) {
    noteEl = document.createElement('p');
    noteEl.className = 'lang-note';
    noteEl.lang = 'en';
    noteEl.textContent = note;
    document.querySelector('.topbar')?.after(noteEl);
  }
  const render = () => {
    apply(scope);
    if (noteEl) noteEl.hidden = lang !== 'en';
    if (btn) {
      const other = lang === 'en' ? 'tr' : 'en';
      btn.textContent = other.toUpperCase();
      btn.lang = other;
      btn.setAttribute('aria-label', other === 'en' ? 'English' : 'Türkçe');
      btn.title = other === 'en' ? 'Switch to English' : 'Türkçeye geç';
    }
  };
  render();
  document.documentElement.style.removeProperty('visibility');
  btn?.addEventListener('click', () => {
    lang = lang === 'en' ? 'tr' : 'en';
    try {
      localStorage.setItem(KEY, lang);
    } catch {
      /* ignore */
    }
    const url = new URL(location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.delete('lang');
      history.replaceState(null, '', url);
    }
    render();
    dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  });
}

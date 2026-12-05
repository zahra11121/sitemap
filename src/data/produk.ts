export type Lang = "id" | "en" | "ja";

export interface Variety {
  name: string;
  grade: string;
  character: string;
}

export interface LocalizedContent {
  slug: string;
  name: string;
  title: string;
  metaDescription: string;
  targetKeywords: string[];
  category: string;
  varieties: Variety[];
  packaging: string;
  moq: string;
  storage: string;
  targetBuyers: string[];
}

export interface CommodityItem {
  id: string;
  /** Gambar utama / hero. Path relatif terhadap folder `public`. */
  image: string;
  /** 4 gambar tambahan (produk sama). Path relatif terhadap folder `public`. */
  gallery: string[];
  translations: Record<Lang, LocalizedContent>;
}

export const LANG_PREFIX: Record<Lang, string> = {
  id: "",
  en: "/en",
  ja: "/ja",
};

// Satu folder "/produk/" untuk semua bahasa, slug komoditas berbeda per bahasa
export function getCommodityUrl(item: CommodityItem, lang: Lang): string {
  const prefix = LANG_PREFIX[lang];
  const slug = item.translations[lang].slug;
  return `${prefix}/produk/${slug}/`;
}

/**
 * Helper path gambar komoditas.
 * Ekstensi bebas: jpg, jpeg, png, webp, avif, gif, svg.
 * Default ".jpg" — ubah di sini kalau mau ganti massal (mis. ".webp").
 */
export type ImageExt = "jpg" | "jpeg" | "png" | "webp" | "avif" | "gif" | "svg";

export function img(
  id: string,
  index: number,
  ext: ImageExt = "jpg"
): string {
  return `/images/komoditas/${id}${index}.${ext}`;
}

/** Buat hero + 4 gallery sekaligus untuk satu komoditas. */
export function galleryOf(id: string, ext: ImageExt = "jpg"): { image: string; gallery: string[] } {
  return {
    image: img(id, 1, ext),
    gallery: [img(id, 2, ext), img(id, 3, ext), img(id, 4, ext), img(id, 5, ext)],
  };
}

export const UI_TEXT: Record<
  Lang,
  {
    home: string;
    catalogLabel: string;
    ctaWa: string;
    ctaSpec: string;
    specHeading: (name: string) => string;
    specSub: string;
    colVariant: string;
    colGrade: string;
    colChar: string;
    distHeading: string;
    labelPackaging: string;
    labelMoq: string;
    labelStorage: string;
    buyersHeading: string;
    relatedHeading: string;
    galleryHeading: string;
    waMessage: (name: string, title: string) => string;
  }
> = {
  id: {
    home: "Beranda",
    catalogLabel: "Produk",
    ctaWa: "Minta Pricelist & Cek Stok (WA)",
    ctaSpec: "Lihat Varian & Grade",
    specHeading: (name) => `Varian & Spesifikasi Grade ${name}`,
    specSub: "Disortir sesuai standar kebutuhan dapur komersial, ritel modern, maupun distribusi grosir.",
    colVariant: "Varian / Jenis",
    colGrade: "Standar Grade",
    colChar: "Karakteristik & Kegunaan",
    distHeading: "Standar Kemasan & Pengiriman",
    labelPackaging: "Kemasan",
    labelMoq: "Minimal Order (MOQ)",
    labelStorage: "Penyimpanan",
    buyersHeading: "Segmen Mitra yang Kami Layani",
    relatedHeading: "Produk Komoditas Lainnya",
    galleryHeading: "Galeri Produk",
    waMessage: (name, title) =>
      `Halo, saya ingin info harga grosir dan stok untuk ${name} (${title}).`,
  },
  en: {
    home: "Home",
    catalogLabel: "Products",
    ctaWa: "Request Wholesale Pricelist (WA)",
    ctaSpec: "View Varieties & Grades",
    specHeading: (name) => `${name} Varieties & Grade Specifications`,
    specSub: "Sorted to meet commercial kitchen, modern retail, and wholesale distribution standards.",
    colVariant: "Variety / Type",
    colGrade: "Grade Standard",
    colChar: "Characteristics & Usage",
    distHeading: "Packaging & Logistics Standards",
    labelPackaging: "Packaging",
    labelMoq: "Minimum Order (MOQ)",
    labelStorage: "Storage",
    buyersHeading: "Buyer Segments We Serve",
    relatedHeading: "Other Wholesale Commodities",
    galleryHeading: "Product Gallery",
    waMessage: (name, title) =>
      `Hello, I would like to inquire about wholesale pricing and stock for ${name} (${title}).`,
  },
  ja: {
    home: "ホーム",
    catalogLabel: "取扱商品",
    ctaWa: "卸売価格表・在庫を問い合わせる (WA)",
    ctaSpec: "品種・グレード一覧を見る",
    specHeading: (name) => `${name}の品種・グレード仕様`,
    specSub: "業務用厨房、スーパー・小売、卸売流通の基準に合わせて選別・出荷いたします。",
    colVariant: "品種・タイプ",
    colGrade: "グレード基準",
    colChar: "特徴・主な用途",
    distHeading: "梱包・配送・保管基準",
    labelPackaging: "梱包形態",
    labelMoq: "最小発注量 (MOQ)",
    labelStorage: "保管温度・条件",
    buyersHeading: "主な取引先・導入業種",
    relatedHeading: "その他の取扱商品",
    galleryHeading: "商品ギャラリー",
    waMessage: (name, title) =>
      `こんにちは。${name}（${title}）の卸売価格と在庫状況について教えてください。`,
  },
};

// Default ekstensi gambar. Ganti ke "webp"/"avif" kalau semua file pakai itu.
const DEFAULT_EXT: ImageExt = "jpg";

export const COMMODITIES: CommodityItem[] = [
  {
    id: "mangga",
    ...galleryOf("mangga", DEFAULT_EXT),
    translations: {
      id: {
        slug: "supplier-mangga",
        name: "Mangga",
        title: "Supplier Mangga Segar Premium & B2B (Harum Manis, Gedong Gincu, Alpukat)",
        metaDescription: "Distributor dan supplier mangga segar langsung dari sentra panen. Tersedia Harum Manis, Gedong Gincu, Mangga Alpukat, Kweni, dan Mangga Muda.",
        targetKeywords: ["supplier mangga", "supplier buah mangga", "supplier mangga harum manis", "supplier mangga gedong gincu", "supplier mangga alpukat", "supplier mangga kweni", "supplier mangga muda"],
        category: "Buah Lokal Musiman",
        varieties: [
          { name: "Mangga Harum Manis", grade: "Grade A (350–500g) & Grade B", character: "Daging tebal, manis legit, serat halus, cocok untuk ritel & hotel" },
          { name: "Mangga Gedong Gincu", grade: "Super Export & Lokal Premium", character: "Aroma harum tajam, kulit kemerahan, favorit supermarket & parcel" },
          { name: "Mangga Alpukat", grade: "Grade A Matang Pohon", character: "Bisa dibelah dan disendok seperti alpukat, tekstur lembut" },
          { name: "Mangga Kweni & Mangga Muda", grade: "Sortiran Industri & Kuliner", character: "Kweni untuk jus/sirup; Mangga muda mengkal untuk rujak & sambal" },
        ],
        packaging: "Peti kayu 15–20 kg atau keranjang plastik berventilasi",
        moq: "50 kg (bisa mix varietas)",
        storage: "Suhu ruang sejuk 13–15°C (mengkal) atau chiller (matang)",
        targetBuyers: ["Hotel & Restoran", "Supermarket & Toko Buah", "Kedai Jus & Kafe", "UMKM Rujak & Olahan"],
      },
      en: {
        slug: "mango-supplier",
        name: "Mango",
        title: "Wholesale Fresh Mango Supplier & B2B Distributor (Harum Manis, Gedong Gincu)",
        metaDescription: "Direct wholesale fresh mango supplier from Indonesian harvest hubs. Supplying Harum Manis, Gedong Gincu, Avocado Mango, and Kweni.",
        targetKeywords: ["fresh mango supplier", "wholesale mango distributor", "indonesian mango exporter", "gedong gincu mango supplier"],
        category: "Seasonal Tropical Fruits",
        varieties: [
          { name: "Harum Manis Mango", grade: "Grade A (350–500g/pc) & Grade B", character: "Thick flesh, rich sweetness, fine fiber, ideal for retail & hotels" },
          { name: "Gedong Gincu Mango", grade: "Export Super & Local Premium", character: "Strong fragrant aroma, reddish skin, top choice for supermarkets & hampers" },
          { name: "Avocado Mango", grade: "Grade A Tree-Ripened", character: "Can be sliced and scooped like an avocado, creamy texture" },
          { name: "Kweni & Green Mango", grade: "Industrial & Culinary Grade", character: "Kweni for juice/syrup; unripe green mango for culinary & condiments" },
        ],
        packaging: "15–20 kg wooden crates or ventilated plastic baskets",
        moq: "50 kg (mixed varieties allowed)",
        storage: "Cool room 13–15°C (unripe) or chiller (ripe)",
        targetBuyers: ["Hotels & Restaurants", "Supermarkets & Fruit Shops", "Juice Bars & Cafes", "Food Processors"],
      },
      ja: {
        slug: "mango-oroshi",
        name: "マンゴー",
        title: "インドネシア産フレッシュマンゴー卸売・B2B仕入れ（アルムマニス・グドンギンク）",
        metaDescription: "産地直送の業務用フレッシュマンゴー卸売。アルムマニス、グドンギンク、アボカドマンゴーなどをホテル・飲食店・小売向けに安定供給。",
        targetKeywords: ["マンゴー 卸売", "インドネシア マンゴー 仕入れ", "業務用 フルーツ 卸"],
        category: "季節のトロピカルフルーツ",
        varieties: [
          { name: "アルムマニス (Harum Manis)", grade: "Aグレード (350–500g/個) ・ Bグレード", character: "果肉が厚く濃厚な甘み、繊維が少なくホテルや小売に最適" },
          { name: "グドンギンク (Gedong Gincu)", grade: "輸出用スーパー・プレミアム", character: "芳醇な香りと赤みのある果皮、高級スーパーや贈答用に人気" },
          { name: "アボカドマンゴー", grade: "Aグレード 樹上完熟", character: "アボカドのように半分に切ってスプーンで食べられる滑らかな食感" },
          { name: "クウェニ・青マンゴー", grade: "加工・調理用選別", character: "ジュース・シロップ加工や東南アジア料理・サラダ向け" },
        ],
        packaging: "15〜20kg木箱または通気性プラスチックコンテナ",
        moq: "50kg（品種ミックス可）",
        storage: "冷暗所13〜15℃（追熟前）またはチルド保管（完熟後）",
        targetBuyers: ["ホテル・レストラン", "スーパー・青果店", "ジュースバー・カフェ", "食品加工メーカー"],
      },
    },
  },
  {
    id: "pisang",
    ...galleryOf("pisang", DEFAULT_EXT),
    translations: {
      id: {
        slug: "supplier-pisang",
        name: "Pisang",
        title: "Supplier Pisang Premium Segar (Cavendish, Kepok, Raja, Tanduk)",
        metaDescription: "Supplier pisang segar rutin untuk hotel, katering, kafe, dan ritel. Menyediakan Pisang Cavendish, Kepok Kuning, Raja, dan Tanduk.",
        targetKeywords: ["supplier pisang cavendish", "supplier pisang kepok", "supplier pisang raja", "supplier pisang tanduk"],
        category: "Buah Lokal Harian",
        varieties: [
          { name: "Pisang Cavendish", grade: "Grade A Mulus (13–15 kg/dus)", character: "Kulit kuning bersih tanpa bercak, standar prasmanan hotel & supermarket" },
          { name: "Pisang Kepok Kuning", grade: "Tua Pohon / Sisir Besar", character: "Daging padat dan manis saat digoreng/dikukus, andalan katering & kafe" },
          { name: "Pisang Raja Bulu", grade: "Grade A & B", character: "Aroma wangi khas, cocok untuk olahan kue tradisional & sajian" },
          { name: "Pisang Tanduk", grade: "Jumbo & Sedang", character: "Ukuran panjang besar, tekstur legit, populer untuk UMKM gorengan & keripik" },
        ],
        packaging: "Kardus khusus pisang (Cavendish) atau ikat tandan/sisir dalam keranjang",
        moq: "3 dus / 50 kg per pengiriman",
        storage: "Suhu ruang 14–16°C dengan sirkulasi udara baik",
        targetBuyers: ["Hotel & Prasmanan", "Katering & Restoran", "Kafe & Kedai Kopi", "Toko Buah & Ritel"],
      },
      en: {
        slug: "banana-supplier",
        name: "Banana",
        title: "Wholesale Fresh Banana Supplier (Cavendish, Kepok, Raja, Horn Banana)",
        metaDescription: "Daily wholesale fresh banana supplier for hotels, catering, cafes, and retail. Supplying Cavendish, Kepok, Raja, and Tanduk bananas.",
        targetKeywords: ["cavendish banana supplier", "wholesale banana distributor", "kepok banana supplier"],
        category: "Daily Local Fruits",
        varieties: [
          { name: "Cavendish Banana", grade: "Grade A Clean Skin (13–15 kg/box)", character: "Blemish-free yellow skin, standard for hotel buffets & supermarkets" },
          { name: "Yellow Kepok Banana", grade: "Mature Harvest / Large Hands", character: "Firm flesh, sweet when fried or steamed, staple for catering & cafes" },
          { name: "Raja Bulu Banana", grade: "Grade A & B", character: "Distinctive fragrant aroma, ideal for traditional pastries & desserts" },
          { name: "Tanduk (Horn) Banana", grade: "Jumbo & Medium", character: "Extra-long size, dense sweet texture, popular for chips & snacks" },
        ],
        packaging: "Standard banana cartons (Cavendish) or bundled hands in crates",
        moq: "3 boxes / 50 kg per delivery",
        storage: "Room temperature 14–16°C with good ventilation",
        targetBuyers: ["Hotels & Buffets", "Catering & Restaurants", "Cafes & Coffee Shops", "Fruit Retailers"],
      },
      ja: {
        slug: "banana-oroshi",
        name: "バナナ",
        title: "業務用フレッシュバナナ卸売（キャベンディッシュ・ケポック・ラジャ）",
        metaDescription: "ホテル、ケータリング、カフェ、小売店向けの業務用バナナ定期卸売。キャベンディッシュ、調理用ケポックなどを安定供給。",
        targetKeywords: ["バナナ 卸売", "キャベンディッシュ バナナ 仕入れ", "業務用 バナナ"],
        category: "定番フルーツ（通年供給）",
        varieties: [
          { name: "キャベンディッシュバナナ", grade: "Aグレード (13〜15kg/箱)", character: "傷のない美しい黄色、ホテルビュッフェ・スーパー基準" },
          { name: "ケポックバナナ（イエロー）", grade: "完熟収穫・大房選別", character: "加熱調理でも煮崩れしにくい濃厚な果肉、カフェ・製菓向け" },
          { name: "ラジャバナナ", grade: "A・Bグレード", character: "芳醇な香りが特徴、伝統菓子やデザートメニューに最適" },
          { name: "タンドゥックバナナ（大型）", grade: "ジャンボ・ミディアム", character: "特大サイズで食べ応えがあり、バナナチップス・揚げ菓子加工向け" },
        ],
        packaging: "バナナ専用段ボール箱（13〜15kg）または通気コンテナ",
        moq: "3箱 / 50kg〜",
        storage: "風通しの良い常温14〜16℃（冷凍不可）",
        targetBuyers: ["ホテル・ビュッフェ", "ケータリング・飲食店", "カフェ・ベーカリー", "スーパー・青果店"],
      },
    },
  },
  {
    id: "jeruk",
    ...galleryOf("jeruk", DEFAULT_EXT),
    translations: {
      id: {
        slug: "supplier-jeruk",
        name: "Jeruk",
        title: "Supplier Jeruk Segar Premium (Lemon Lokal, Jeruk Peras, Pontianak, Sunkist)",
        metaDescription: "Pemasok jeruk segar harian untuk restoran, kafe, hotel, dan pedagang buah. Stok rutin Jeruk Peras, Lemon Lokal, Pontianak, dan Sunkist.",
        targetKeywords: ["supplier jeruk lemon lokal", "supplier jeruk peras", "supplier jeruk pontianak", "supplier jeruk sunkist"],
        category: "Buah Segar & Minuman",
        varieties: [
          { name: "Jeruk Peras", grade: "Air Banyak (7–9 butir/kg)", character: "Kulit tipis, kandungan air tinggi untuk es jeruk resto & katering" },
          { name: "Jeruk Lemon Lokal", grade: "Grade A Kuning & Hijau-Kuning", character: "Aroma segar tajam, cocok untuk minuman kafe, infused water, dan bumbu dapur" },
          { name: "Jeruk Pontianak", grade: "Grade AB & Super", character: "Manis segar khas jeruk siam, favorit buah meja dan ritel" },
          { name: "Jeruk Sunkist", grade: "Impor / Lokal Pilihan", character: "Ukuran seragam, warna oranye cerah untuk jus premium & garnish" },
        ],
        packaging: "Karung jaring 25–30 kg, peti kayu, atau dus 15 kg",
        moq: "30 kg",
        storage: "Chiller 5–8°C untuk ketahanan hingga 2–3 minggu",
        targetBuyers: ["Restoran & Rumah Makan", "Kafe & Beverage Bar", "Katering Harian", "Pedagang Buah"],
      },
      en: {
        slug: "citrus-orange-supplier",
        name: "Oranges & Citrus",
        title: "Wholesale Fresh Orange & Lemon Supplier (Juicing Oranges, Local Lemon, Sunkist)",
        metaDescription: "Daily wholesale fresh citrus supplier for restaurants, cafes, hotels, and retailers. Juicing oranges, local lemons, Pontianak tangerines, and Sunkist.",
        targetKeywords: ["wholesale orange supplier", "fresh lemon supplier", "juicing orange distributor"],
        category: "Fresh Citrus & Beverage",
        varieties: [
          { name: "Juicing Oranges (Jeruk Peras)", grade: "High Juice Yield (7–9 pcs/kg)", character: "Thin skin, high juice content, balanced sweet-tart flavor for restaurants" },
          { name: "Local Yellow & Green Lemon", grade: "Grade A Sorted", character: "Zesty aroma for cafe beverages, infused water, and culinary seasoning" },
          { name: "Pontianak Tangerine", grade: "Grade AB & Super", character: "Sweet refreshing Indonesian mandarin, ideal for table fruit & retail" },
          { name: "Sunkist Navel Orange", grade: "Import / Selected Grade", character: "Uniform sizing, bright orange peel for premium juice & garnish" },
        ],
        packaging: "25–30 kg mesh sacks, wooden crates, or 15 kg cartons",
        moq: "30 kg",
        storage: "Chiller 5–8°C for up to 2–3 weeks shelf life",
        targetBuyers: ["Restaurants & Dining", "Cafes & Beverage Bars", "Daily Catering", "Fruit Wholesalers"],
      },
      ja: {
        slug: "kankitsu-orange-oroshi",
        name: "オレンジ・柑橘類",
        title: "業務用オレンジ・レモン卸売（搾汁用オレンジ・国産レモン・サンキスト）",
        metaDescription: "飲食店、カフェ、ホテル向けのフレッシュ柑橘類卸売。果汁豊富な搾汁用オレンジ、香り高いレモン、ポンティアナックみかんを毎日供給。",
        targetKeywords: ["オレンジ 卸売", "レモン 業務用 仕入れ", "柑橘類 卸売"],
        category: "フレッシュ柑橘・ドリンク用",
        varieties: [
          { name: "搾汁用オレンジ (Jeruk Peras)", grade: "高果汁選別 (7〜9個/kg)", character: "薄皮で果汁たっぷり、レストラン・ケータリングのフレッシュジュースに最適" },
          { name: "ローカルレモン（黄・グリーン）", grade: "Aグレード選別", character: "爽やかな強い香り、カフェドリンクや料理の香り付け・調味料向け" },
          { name: "ポンティアナックみかん", grade: "AB・スーパーグレード", character: "甘みと酸味のバランスが良く、デザート・小売販売に人気" },
          { name: "サンキストオレンジ", grade: "輸入・厳選品", character: "サイズ均一で鮮やかなオレンジ色、高級ジュースやガーニッシュ向け" },
        ],
        packaging: "25〜30kgネット袋、木箱、または15kg段ボール",
        moq: "30kg〜",
        storage: "チルド5〜8℃（2〜3週間保存可能）",
        targetBuyers: ["レストラン・飲食店", "カフェ・ドリンクバー", "ケータリング業者", "青果小売店"],
      },
    },
  },
  {
    id: "kelapa",
    ...galleryOf("kelapa", DEFAULT_EXT),
    translations: {
      id: {
        slug: "supplier-kelapa",
        name: "Kelapa",
        title: "Supplier Kelapa Muda, Kelapa Kopyor & Kelapa Tua Grosir",
        metaDescription: "Supplier kelapa muda segar, kelapa kopyor pilihan, dan kelapa tua santan langsung dari kebun untuk kedai minuman dan restoran.",
        targetKeywords: ["dicari supplier kelapa muda", "supplier kelapa muda terdekat", "supplier kelapa kopyor", "supplier kelapa tua"],
        category: "Kelapa & Minuman",
        varieties: [
          { name: "Kelapa Muda (Hijau & Wulung)", grade: "Degan Standar & Kupas Diamond", character: "Air manis segar, daging lembut, siap saji untuk kafe & pedagang es kelapa" },
          { name: "Kelapa Kopyor", grade: "Kopyor Asli Sortir Getar", character: "Daging empuk hancur alami dan gurih, premium untuk restoran & menu dessert" },
          { name: "Kelapa Tua Santan", grade: "Kupas Sabut / Bulat Besar", character: "Daging tebal kadar santan tinggi untuk rumah makan Padang, katering & pabrik" },
        ],
        packaging: "Curah muatan truk/pickup atau karung isi 20–25 butir",
        moq: "50 butir (muda/tua) atau 10 butir (kopyor)",
        storage: "Tempat teduh berventilasi (1–2 minggu) atau chiller untuk kelapa kupas",
        targetBuyers: ["Kedai Es Kelapa & Kafe", "Restoran Padang & Katering", "Hotel & Resor", "Industri Santan & Kue"],
      },
      en: {
        slug: "coconut-supplier",
        name: "Coconut",
        title: "Wholesale Young Coconut, Kopyor & Mature Coconut Supplier",
        metaDescription: "Direct farm supplier of fresh young coconuts, premium Kopyor coconuts, and mature coconuts for beverages, hotels, and coconut milk production.",
        targetKeywords: ["young coconut supplier", "wholesale coconut distributor", "mature coconut for coconut milk"],
        category: "Coconuts & Beverages",
        varieties: [
          { name: "Young Green & Wulung Coconut", grade: "Whole & Diamond-Cut Peeled", character: "Sweet refreshing water, tender jelly meat, ready-to-serve for cafes & resorts" },
          { name: "Kopyor Mutant Coconut", grade: "Authentic Hand-Sorted", character: "Naturally fluffy crumbly coconut flesh, gourmet delicacy for desserts" },
          { name: "Mature Coconut (Santan)", grade: "Dehusked Large Size", character: "Thick white meat with high coconut milk yield for restaurants & factories" },
        ],
        packaging: "Bulk truckload or woven sacks (20–25 pcs/sack)",
        moq: "50 pcs (young/mature) or 10 pcs (kopyor)",
        storage: "Shaded ventilated area (1–2 weeks) or chiller for peeled coconuts",
        targetBuyers: ["Cafes & Juice Bars", "Restaurants & Catering", "Hotels & Resorts", "Coconut Milk & Bakery"],
      },
      ja: {
        slug: "coconut-oroshi",
        name: "ココナッツ",
        title: "業務用ヤングココナッツ・完熟ココナッツ卸売（産地直送）",
        metaDescription: "カフェ、リゾートホテル、飲食店向けのフレッシュヤングココナッツ・ココナッツミルク用完熟ココナッツ卸売。",
        targetKeywords: ["ヤングココナッツ 卸売", "ココナッツ 仕入れ", "業務用 ココナッツ"],
        category: "ココナッツ・ドリンク原料",
        varieties: [
          { name: "ヤングココナッツ（グリーン・ウルン）", grade: "ホール・ダイヤモンドカット加工", character: "甘く爽やかな果汁と柔らかい果肉、カフェやホテルのウェルカムドリンクに最適" },
          { name: "コピョール（希少変異ココナッツ）", grade: "熟練選別プレミアム", character: "自然にほぐれた濃厚でクリーミーな果肉、高級デザートメニュー向け" },
          { name: "完熟ココナッツ（ココナッツミルク用）", grade: "外皮剥き・大玉選別", character: "果肉が厚く搾乳率が高い、レストラン・製菓・食品工場向け" },
        ],
        packaging: "バラ積み配送または麻袋入り（20〜25個/袋）",
        moq: "50個〜（コピョールは10個〜）",
        storage: "風通しの良い冷暗所（カット済はチルド保管）",
        targetBuyers: ["カフェ・ドリンク店", "レストラン・ケータリング", "ホテル・リゾート", "食品・製菓工場"],
      },
    },
  },
  {
    id: "durian",
    ...galleryOf("durian", DEFAULT_EXT),
    translations: {
      id: {
        slug: "supplier-durian",
        name: "Durian",
        title: "Supplier Durian Segar & Kupas (Durian Montong & Lokal Pilihan)",
        metaDescription: "Supplier durian utuh dan daging durian kupas untuk toko buah, kafe dessert, dan reseller. Tersedia Durian Montong dan durian lokal unggulan.",
        targetKeywords: ["supplier buah durian", "supplier durian montong"],
        category: "Buah Spesial & Musiman",
        varieties: [
          { name: "Durian Montong", grade: "Grade A (3–5 kg/butir)", character: "Daging tebal kuning mentega, biji kecil, manis legit dan creamy" },
          { name: "Durian Lokal Unggulan", grade: "Sortir Matang Pohon", character: "Perpaduan rasa manis dan sedikit pahit khas, aroma kuat" },
          { name: "Daging Durian Kupas / Beku", grade: "Box 1 kg / Pack Vakum", character: "Praktis tanpa kulit untuk sop durian, pancake, es krim, dan bakery" },
        ],
        packaging: "Keranjang buah/peti (utuh) atau box food-grade bersegel (kupas)",
        moq: "30 kg (utuh) atau 10 box (kupas)",
        storage: "Suhu ruang (utuh matang 2–3 hari) atau freezer -18°C (daging beku)",
        targetBuyers: ["Toko Buah & Reseller", "Kedai Sop Durian & Kafe", "Bakery & Pabrik Es Krim", "Hotel"],
      },
      en: {
        slug: "durian-supplier",
        name: "Durian",
        title: "Wholesale Fresh & Peeled Frozen Durian Supplier (Monthong & Local Premium)",
        metaDescription: "Wholesale whole fresh durian and peeled frozen durian pulp for fruit shops, dessert cafes, bakeries, and ice cream manufacturers.",
        targetKeywords: ["wholesale durian supplier", "monthong durian distributor", "frozen durian pulp supplier"],
        category: "Specialty & Seasonal Fruits",
        varieties: [
          { name: "Monthong Durian (Whole)", grade: "Grade A (3–5 kg/pc)", character: "Thick butter-yellow flesh, small seeds, rich creamy sweetness" },
          { name: "Premium Local Durian", grade: "Tree-Ripened Selection", character: "Complex sweet and bittersweet profile with intense aroma" },
          { name: "Peeled / Frozen Durian Pulp", grade: "1 kg Sealed Box / Vacuum Pack", character: "Shell-free ready-to-use pulp for durian desserts, pancakes, ice cream & bakery" },
        ],
        packaging: "Crates (whole fruit) or sealed food-grade boxes (peeled pulp)",
        moq: "30 kg (whole) or 10 boxes (peeled)",
        storage: "Room temp (ripe whole 2–3 days) or freezer -18°C (frozen pulp)",
        targetBuyers: ["Fruit Shops & Resellers", "Dessert Cafes", "Bakeries & Ice Cream Makers", "Hotels"],
      },
      ja: {
        slug: "durian-oroshi",
        name: "ドリアン",
        title: "業務用フレッシュ・冷凍剥き身ドリアン卸売（モントン種・厳選ローカル種）",
        metaDescription: "青果店、デザートカフェ、ベーカリー、アイスクリーム工場向けの殻付きドリアン・冷凍ドリアン果肉卸売。",
        targetKeywords: ["ドリアン 卸売", "冷凍 ドリアン 果肉 仕入れ", "モントン ドリアン"],
        category: "プレミアム・季節フルーツ",
        varieties: [
          { name: "モントンドリアン（殻付き）", grade: "Aグレード (3〜5kg/玉)", character: "バターのように濃厚で厚い果肉、種が小さくクリーミーな甘み" },
          { name: "厳選ローカル種ドリアン", grade: "樹上完熟選別", character: "甘みとほろ苦さが調和した芳醇な味わい" },
          { name: "冷凍剥き身・ドリアンピューレ", grade: "1kg密封パック / ボックス", character: "殻・種処理の手間不要、スイーツ・パンケーキ・アイス・製菓原料に最適" },
        ],
        packaging: "通気クレート（殻付き）または食品グレード密封パック（冷凍果肉）",
        moq: "30kg（殻付き）または 10箱（冷凍剥き身）",
        storage: "常温（完熟殻付き2〜3日）または冷凍-18℃（冷凍果肉）",
        targetBuyers: ["青果店・リセラー", "デザートカフェ", "ベーカリー・製菓・アイス工場", "ホテル"],
      },
    },
  },
  {
    id: "nanas",
    ...galleryOf("nanas", DEFAULT_EXT),
    translations: {
      id: {
        slug: "supplier-nanas",
        name: "Nanas",
        title: "Supplier Nanas Segar & Nanas Madu Grosir (Subang & Lampung)",
        metaDescription: "Distributor dan supplier nanas segar harian. Tersedia Nanas Madu manis tanpa gatal di lidah dan nanas sayur/olahan untuk restoran dan bakery.",
        targetKeywords: ["supplier nanas", "supplier nanas madu"],
        category: "Buah Lokal Harian",
        varieties: [
          { name: "Nanas Madu", grade: "Grade A & B (1–1.8 kg/buah)", character: "Rasa manis segar, kadar asam rendah, tidak gatal di lidah, cocok untuk buah potong & jus" },
          { name: "Nanas Olahan / Selai", grade: "Sortiran Industri", character: "Serat renyah dan aroma kuat, ideal untuk selai nastar, saus asam manis resto, dan katering" },
        ],
        packaging: "Keranjang plastik atau curah tersusun rapi dengan lapisan pelindung",
        moq: "50 butir / 50 kg",
        storage: "Suhu ruang sejuk 10–13°C atau chiller untuk nanas kupas",
        targetBuyers: ["Restoran & Katering", "Bakery & Produsen Selai", "Kedai Jus & Kafe", "Supermarket"],
      },
      en: {
        slug: "pineapple-supplier",
        name: "Pineapple",
        title: "Wholesale Fresh Pineapple & Honey Pineapple Supplier",
        metaDescription: "Daily wholesale fresh pineapple supplier. Sweet low-acid Honey Pineapple (Nanas Madu) and culinary/jam-grade pineapples for restaurants and bakeries.",
        targetKeywords: ["fresh pineapple supplier", "honey pineapple wholesale", "pineapple distributor"],
        category: "Daily Local Fruits",
        varieties: [
          { name: "Honey Pineapple (Nanas Madu)", grade: "Grade A & B (1–1.8 kg/pc)", character: "Sweet, low acidity, gentle on the tongue, ideal for fresh cuts & juice" },
          { name: "Culinary & Jam Grade Pineapple", grade: "Industrial Grade", character: "Crisp fiber and strong aroma, ideal for pineapple jam, sauces & catering" },
        ],
        packaging: "Plastic crates or layered bulk transport with protective padding",
        moq: "50 pcs / 50 kg",
        storage: "Cool room 10–13°C or chiller for peeled pineapples",
        targetBuyers: ["Restaurants & Catering", "Bakeries & Jam Makers", "Juice Bars & Cafes", "Supermarkets"],
      },
      ja: {
        slug: "pineapple-oroshi",
        name: "パイナップル",
        title: "業務用フレッシュパイナップル・ハニーパイン卸売（通年供給）",
        metaDescription: "飲食店、ベーカリー、ジュースバー向けのフレッシュパイナップル卸売。酸味が少なく甘いハニーパイン（ナナスマドゥ）を安定供給。",
        targetKeywords: ["パイナップル 卸売", "ハニーパイン 仕入れ", "業務用 パイナップル"],
        category: "定番フルーツ（通年供給）",
        varieties: [
          { name: "ハニーパイナップル (Nanas Madu)", grade: "A・Bグレード (1〜1.8kg/個)", character: "酸味が少なく濃厚な甘み、カットフルーツや生搾りジュースに最適" },
          { name: "加工・ジャム用パイナップル", grade: "食品加工選別", character: "しっかりした繊維と豊かな香り、ジャム・製菓・料理ソース向け" },
        ],
        packaging: "プラスチッククレートまたは緩衝材付きバラ積み配送",
        moq: "50個 / 50kg〜",
        storage: "冷暗所10〜13℃（カット済はチルド保管）",
        targetBuyers: ["レストラン・ケータリング", "ベーカリー・製菓工場", "ジュースバー・カフェ", "スーパー"],
      },
    },
  },
  {
    id: "alpukat",
    ...galleryOf("alpukat", DEFAULT_EXT),
    translations: {
      id: {
        slug: "supplier-alpukat",
        name: "Alpukat",
        title: "Supplier Alpukat Mentega Segar & Alpukat Beku (Frozen Pulp)",
        metaDescription: "Supplier alpukat mentega pulen bebas serat serta daging alpukat beku (frozen) untuk kafe, restoran, kedai jus, dan ritel.",
        targetKeywords: ["supplier buah alpukat", "supplier alpukat beku"],
        category: "Buah Segar & Frozen",
        varieties: [
          { name: "Alpukat Mentega Segar", grade: "Super (3–4 buah/kg) & Standar", character: "Daging kuning tebal, tekstur pulen lembut, tidak berair dan minim serat" },
          { name: "Daging Alpukat Beku (Frozen)", grade: "Pack 1 kg Vakum (Tanpa Biji & Kulit)", character: "100% daging alpukat matang siap blender, nol limbah kulit/biji" },
        ],
        packaging: "Dus berventilasi 15–20 kg (segar) atau plastik vakum 1 kg dalam karton 10 kg (frozen)",
        moq: "20 kg (segar) atau 10 kg (frozen)",
        storage: "Suhu ruang untuk pemeraman (segar) atau freezer -18°C (frozen)",
        targetBuyers: ["Kafe & Kedai Jus", "Restoran Western/Jepang", "Hotel", "Toko Buah"],
      },
      en: {
        slug: "avocado-supplier",
        name: "Avocado",
        title: "Wholesale Fresh Butter Avocado & Frozen Avocado Pulp Supplier",
        metaDescription: "Wholesale creamy butter avocados (Alpukat Mentega) and seedless frozen avocado pulp for cafes, Japanese/Western restaurants, juice bars, and retail.",
        targetKeywords: ["fresh avocado supplier", "frozen avocado pulp wholesale", "butter avocado distributor"],
        category: "Fresh & Frozen Fruits",
        varieties: [
          { name: "Fresh Butter Avocado (Mentega)", grade: "Super (3–4 pcs/kg) & Standard", character: "Thick golden-yellow flesh, creamy rich texture, low moisture & fiber-free" },
          { name: "Frozen Avocado Pulp", grade: "1 kg Vacuum Pack (Seedless & Peeled)", character: "100% ripe avocado meat ready to blend, zero peel/seed waste, year-round price stability" },
        ],
        packaging: "15–20 kg ventilated cartons (fresh) or 1 kg vacuum packs in 10 kg master carton (frozen)",
        moq: "20 kg (fresh) or 10 kg (frozen)",
        storage: "Room temp for ripening (fresh) or freezer -18°C (frozen)",
        targetBuyers: ["Cafes & Juice Bars", "Japanese & Western Restaurants", "Hotels", "Fruit Retailers"],
      },
      ja: {
        slug: "avocado-oroshi",
        name: "アボカド",
        title: "業務用フレッシュバターアボカド・冷凍アボカド果肉卸売",
        metaDescription: "日本食レストラン、カフェ、ジュースバー向けの濃厚バターアボカドおよび種・皮なし冷凍アボカド果肉の業務用卸売。",
        targetKeywords: ["アボカド 卸売", "冷凍 アボカド 業務用", "バターアボカド 仕入れ"],
        category: "フレッシュ・冷凍フルーツ",
        varieties: [
          { name: "フレッシュ・バターアボカド", grade: "スーパー (3〜4個/kg) ・ スタンダード", character: "濃厚な黄金色の果肉、水っぽさや筋が少なく寿司・サラダに最適" },
          { name: "冷凍アボカド果肉（種・皮なし）", grade: "1kg真空パック (10kg/ケース)", character: "完熟果肉100%で廃棄ロスゼロ、カフェのスムージー・ソース調理を効率化" },
        ],
        packaging: "15〜20kg通気段ボール（生鮮）または1kg真空パック×10袋（冷凍）",
        moq: "20kg（生鮮）または 10kg（冷凍）",
        storage: "常温追熟（生鮮）または冷凍-18℃（冷凍）",
        targetBuyers: ["日本食・洋食レストラン", "カフェ・ジュースバー", "ホテル", "スーパー・青果店"],
      },
    },
  },
  {
    id: "manggis",
    ...galleryOf("manggis", DEFAULT_EXT),
    translations: {
      id: {
        slug: "supplier-manggis",
        name: "Manggis",
        title: "Supplier Buah Manggis Segar Grade A & Lokal Grosir",
        metaDescription: "Supplier buah manggis segar langsung dari petani. Kulit mulus, isi putih bersih, manis segar untuk kebutuhan hotel, supermarket, dan pedagang buah.",
        targetKeywords: ["supplier buah manggis", "supplier manggis"],
        category: "Buah Lokal Musiman",
        varieties: [
          { name: "Manggis Grade Super", grade: "Kulit Mulus & Kelopak Hijau Segar", character: "Ukuran seragam, bebas getah kuning di dalam, standar supermarket & hotel" },
          { name: "Manggis Lokal Konsumsi", grade: "Grade AB", character: "Rasa tetap manis segar dengan harga grosir lebih ekonomis untuk pasar & ritel" },
        ],
        packaging: "Keranjang plastik 10–15 kg",
        moq: "30 kg",
        storage: "Suhu sejuk 8–10°C agar kelopak tetap hijau dan kulit tidak mengeras",
        targetBuyers: ["Hotel & Resor", "Supermarket & Toko Buah", "Pedagang Grosir"],
      },
      en: {
        slug: "mangosteen-supplier",
        name: "Mangosteen",
        title: "Wholesale Fresh Mangosteen Supplier (Grade A Super & Export Quality)",
        metaDescription: "Direct farm wholesale fresh mangosteen supplier. Smooth skin, fresh green calyx, snow-white sweet segments for hotels, supermarkets, and export.",
        targetKeywords: ["fresh mangosteen supplier", "indonesian mangosteen exporter", "wholesale mangosteen"],
        category: "Seasonal Tropical Fruits",
        varieties: [
          { name: "Super Grade Mangosteen", grade: "Smooth Skin & Fresh Green Calyx", character: "Uniform sizing, free from internal yellow latex, supermarket & export standard" },
          { name: "Commercial Local Grade", grade: "Grade AB", character: "Sweet refreshing flavor at economical wholesale pricing for retail & markets" },
        ],
        packaging: "10–15 kg ventilated plastic crates",
        moq: "30 kg",
        storage: "Cool storage 8–10°C to keep calyx green and shell soft",
        targetBuyers: ["Hotels & Resorts", "Supermarkets & Fruit Retailers", "Export Consolidators"],
      },
      ja: {
        slug: "mangosteen-oroshi",
        name: "マンゴスチン",
        title: "インドネシア産フレッシュマンゴスチン卸売（スーパーグレード・輸出品質）",
        metaDescription: "農家直送のフレッシュマンゴスチン卸売。美しい果皮と瑞々しい白い果肉、ホテル・高級スーパー・輸出向けに高品質選別。",
        targetKeywords: ["マンゴスチン 卸売", "インドネシア マンゴスチン 仕入れ", "トロピカルフルーツ 卸"],
        category: "季節のトロピカルフルーツ",
        varieties: [
          { name: "マンゴスチン・スーパーグレード", grade: "傷なし果皮・鮮緑ガク選別", character: "サイズ均一で内部のヤニ（黄色い樹液）なし、ホテル・スーパー基準" },
          { name: "マンゴスチン・スタンダード", grade: "ABグレード", character: "甘みと酸味のバランスが良く、小売・業務用にコストパフォーマンス抜群" },
        ],
        packaging: "10〜15kg通気プラスチックコンテナ",
        moq: "30kg〜",
        storage: "冷蔵8〜10℃（ガクの鮮度と果皮の柔らかさを維持）",
        targetBuyers: ["ホテル・リゾート", "スーパー・青果店", "輸出商社・卸売業者"],
      },
    },
  },
  {
    id: "salak-pondoh",
    ...galleryOf("salak-pondoh", DEFAULT_EXT),
    translations: {
      id: {
        slug: "supplier-salak-pondoh",
        name: "Salak Pondoh",
        title: "Supplier Salak Pondoh Super Langsung dari Kebun",
        metaDescription: "Pemasok salak pondoh segar manis renyah langsung dari sentra Sleman & Magelang. Melayani pengiriman grosir untuk katering, hotel, dan toko buah.",
        targetKeywords: ["supplier salak pondoh"],
        category: "Buah Lokal Harian",
        varieties: [
          { name: "Salak Pondoh Super", grade: "Isi 12–15 buah/kg", character: "Ukuran besar seragam, rasa manis tanpa sepat, daging tebal dan renyah" },
          { name: "Salak Pondoh Standar", grade: "Isi 16–20 buah/kg", character: "Cocok untuk paket buah katering, acara, dan distribusi pasar" },
        ],
        packaging: "Keranjang bambu/plastik atau dus 15–20 kg",
        moq: "50 kg",
        storage: "Suhu ruang kering dan sejuk (tahan hingga 10–14 hari)",
        targetBuyers: ["Katering & Nasi Box", "Hotel & Prasmanan", "Toko Buah & Ritel"],
      },
      en: {
        slug: "snake-fruit-salak-supplier",
        name: "Salak Pondoh (Snake Fruit)",
        title: "Wholesale Fresh Salak Pondoh (Snake Fruit) Supplier Direct from Farm",
        metaDescription: "Direct wholesale Salak Pondoh snake fruit supplier. Sweet, crunchy, non-astringent quality for hotels, catering, supermarkets, and export.",
        targetKeywords: ["salak pondoh supplier", "snake fruit wholesale", "indonesian salak exporter"],
        category: "Daily Local Fruits",
        varieties: [
          { name: "Salak Pondoh Super", grade: "12–15 pcs/kg", character: "Large uniform size, sweet with zero astringency, thick crunchy flesh" },
          { name: "Salak Pondoh Standard", grade: "16–20 pcs/kg", character: "Ideal for catering fruit boxes, events, and wholesale markets" },
        ],
        packaging: "15–20 kg ventilated crates or cartons",
        moq: "50 kg",
        storage: "Cool dry room temperature (10–14 days natural shelf life)",
        targetBuyers: ["Catering & Meal Boxes", "Hotels & Buffets", "Supermarkets & Retailers"],
      },
      ja: {
        slug: "salak-snakefruit-oroshi",
        name: "サラック（スネークフルーツ）",
        title: "インドネシア産サラック・ポンド卸売（産地直送・高糖度シャキシャキ食感）",
        metaDescription: "産地直送のサラック・ポンド（スネークフルーツ）卸売。渋みがなく甘くてシャキシャキした食感、ホテル・ケータリング・小売向け。",
        targetKeywords: ["サラック 卸売", "スネークフルーツ 仕入れ", "インドネシア フルーツ 卸"],
        category: "定番フルーツ（通年供給）",
        varieties: [
          { name: "サラック・ポンド スーパー", grade: "12〜15個/kg", character: "大玉でサイズ均一、渋みがなく濃厚な甘みと厚くシャキッとした果肉" },
          { name: "サラック・ポンド スタンダード", grade: "16〜20個/kg", character: "ケータリング・弁当用フルーツやイベント・小売販売に最適" },
        ],
        packaging: "15〜20kg通気クレートまたは段ボール箱",
        moq: "50kg〜",
        storage: "乾燥した冷暗所（常温で10〜14日間日持ち可能）",
        targetBuyers: ["ケータリング・弁当業者", "ホテル・ビュッフェ", "スーパー・青果店"],
      },
    },
  },
  {
    id: "delima",
    ...galleryOf("delima", DEFAULT_EXT),
    translations: {
      id: {
        slug: "supplier-delima",
        name: "Delima",
        title: "Supplier Buah Delima Merah Segar Premium (Lokal & Impor)",
        metaDescription: "Supplier buah delima merah (pomegranate) segar untuk kebutuhan hotel, restoran fine dining, bar minuman, dan toko buah premium.",
        targetKeywords: ["supplier buah delima"],
        category: "Buah Premium & Garnish",
        varieties: [
          { name: "Delima Merah Impor / Premium", grade: "Ukuran Besar (350–450g/buah)", character: "Biji merah rubi menyala, rasa manis-segar, cocok untuk salad, garnish, dan cold-pressed juice" },
          { name: "Delima Lokal Pilihan", grade: "Grade A", character: "Segar alami untuk kebutuhan ritel buah dan konsumsi kesehatan" },
        ],
        packaging: "Dus karton tray sekat isi 9–12 butir (3.5–4 kg/dus)",
        moq: "2 dus / 10 kg",
        storage: "Chiller 5–7°C (tahan hingga 3–4 minggu)",
        targetBuyers: ["Hotel & Fine Dining", "Juice Bar & Kafe", "Supermarket Premium"],
      },
      en: {
        slug: "pomegranate-supplier",
        name: "Pomegranate",
        title: "Wholesale Fresh Red Pomegranate Supplier (Premium & Imported)",
        metaDescription: "Wholesale fresh red pomegranate supplier for hotels, fine dining restaurants, cold-pressed juice bars, and premium supermarkets.",
        targetKeywords: ["fresh pomegranate supplier", "wholesale pomegranate distributor"],
        category: "Premium & Garnish Fruits",
        varieties: [
          { name: "Premium Red Pomegranate", grade: "Large Size (350–450g/pc)", character: "Ruby-red juicy arils, sweet-tart flavor for salads, garnish & cold-pressed juice" },
          { name: "Selected Local Pomegranate", grade: "Grade A", character: "Fresh natural harvest for fruit retail and wellness beverages" },
        ],
        packaging: "Partitioned tray cartons of 9–12 pcs (3.5–4 kg/box)",
        moq: "2 boxes / 10 kg",
        storage: "Chiller 5–7°C (3–4 weeks shelf life)",
        targetBuyers: ["Hotels & Fine Dining", "Juice Bars & Cafes", "Premium Supermarkets"],
      },
      ja: {
        slug: "zakuro-pomegranate-oroshi",
        name: "ザクロ（ポメグラネート）",
        title: "業務用フレッシュ赤ザクロ卸売（ホテル・レストラン・コールドプレスジュース用）",
        metaDescription: "ホテル、ファインダイニング、ジュースバー、高級スーパー向けのフレッシュ赤ザクロ卸売。ルビー色の甘酸っぱい果実をトレイ梱包でお届け。",
        targetKeywords: ["ザクロ 卸売", "ポメグラネート 仕入れ", "業務用 フルーツ 卸"],
        category: "プレミアム・ガーニッシュ用",
        varieties: [
          { name: "プレミアム赤ザクロ（輸入・特選）", grade: "大玉サイズ (350〜450g/個)", character: "ルビー色の鮮やかな粒、サラダ・料理の彩り・コールドプレスジュースに最適" },
          { name: "厳選ローカルザクロ", grade: "Aグレード", character: "自然な甘酸っぱさ、青果小売・ヘルシードリンク向け" },
        ],
        packaging: "仕切りトレイ付き化粧箱（9〜12玉入 / 約3.5〜4kg）",
        moq: "2箱 / 10kg〜",
        storage: "チルド5〜7℃（3〜4週間保存可能）",
        targetBuyers: ["ホテル・レストラン", "ジュースバー・カフェ", "高級スーパー"],
      },
    },
  },
  {
    id: "matoa",
    ...galleryOf("matoa", DEFAULT_EXT),
    translations: {
      id: {
        slug: "supplier-matoa",
        name: "Matoa",
        title: "Supplier Buah Matoa Segar Premium & Musiman",
        metaDescription: "Supplier buah matoa segar manis dengan aroma khas kelengkeng-durian. Siap suplai untuk toko buah, reseller, dan menu musiman restoran.",
        targetKeywords: ["supplier buah matoa"],
        category: "Buah Eksotis Musiman",
        varieties: [
          { name: "Matoa Kelapa / Papeda", grade: "Grade A Matang Pohon", character: "Daging kenyal tidak lembek, rasa manis pekat dengan aroma wangi khas" },
        ],
        packaging: "Keranjang plastik berlubang / dus berventilasi 10–15 kg",
        moq: "20 kg",
        storage: "Chiller 7–10°C agar kesegaran kulit dan daging bertahan lebih lama",
        targetBuyers: ["Toko Buah Spesialis", "Reseller Online", "Restoran & Kafe"],
      },
      en: {
        slug: "matoa-fruit-supplier",
        name: "Matoa Fruit",
        title: "Wholesale Fresh Matoa Exotic Fruit Supplier (Papua Tropical Fruit)",
        metaDescription: "Wholesale fresh Matoa fruit supplier. Sweet chewy flesh with unique longan-lychee-durian aroma for specialty fruit stores, resellers, and seasonal menus.",
        targetKeywords: ["matoa fruit supplier", "exotic indonesian fruit wholesale"],
        category: "Exotic Seasonal Fruits",
        varieties: [
          { name: "Matoa Kelapa (Firm Flesh)", grade: "Grade A Tree-Ripened", character: "Firm chewy texture, rich honey sweetness with distinctive tropical fragrance" },
        ],
        packaging: "10–15 kg ventilated crates or cartons",
        moq: "20 kg",
        storage: "Chiller 7–10°C to preserve skin and flesh freshness",
        targetBuyers: ["Specialty Fruit Shops", "Online Resellers", "Restaurants & Cafes"],
      },
      ja: {
        slug: "matoa-fruit-oroshi",
        name: "マトア（パプア産希少果実）",
        title: "インドネシア産希少フルーツ「マトア」卸売（季節限定・産地直送）",
        metaDescription: "ライチ・リュウガン・ドリアンを合わせたような芳醇な香りと濃厚な甘みが特徴の希少果実マトアの業務用卸売。",
        targetKeywords: ["マトア フルーツ 卸売", "インドネシア 希少フルーツ 仕入れ"],
        category: "希少・季節トロピカルフルーツ",
        varieties: [
          { name: "マトア・クラパ（しっかり果肉種）", grade: "Aグレード 樹上完熟", character: "弾力のある瑞々しい果肉と濃厚な甘み、独特の甘い香り" },
        ],
        packaging: "10〜15kg通気プラスチッククレート・段ボール",
        moq: "20kg〜",
        storage: "チルド7〜10℃",
        targetBuyers: ["高級青果専門店", "オンラインショップ・リセラー", "ホテル・レストラン"],
      },
    },
  },
  {
    id: "asam-jawa",
    ...galleryOf("asam-jawa", DEFAULT_EXT),
    translations: {
      id: {
        slug: "supplier-asam-jawa",
        name: "Asam Jawa",
        title: "Supplier Asam Jawa (Tanpa Biji & Berbiji) untuk Industri & Resto",
        metaDescription: "Supplier asam jawa kualitas super untuk pabrik makanan, industri jamu, restoran, dan katering. Tersedia asam jawa kupas tanpa biji siap pakai.",
        targetKeywords: ["supplier asam jawa"],
        category: "Buah Olahan & Bumbu Dapur",
        varieties: [
          { name: "Asam Jawa Tanpa Biji (Seedless)", grade: "Grade A Bersih", character: "Sudah bersih dari biji dan kulit, langsung larut, hemat waktu produksi dapur & pabrik" },
          { name: "Asam Jawa Berbiji", grade: "Kering Simpan Standar", character: "Harga lebih ekonomis untuk kebutuhan tradisional, jamu, dan grosir pasar" },
        ],
        packaging: "Plastik PE tebal 1 kg, 5 kg, atau karung/dus 25 kg",
        moq: "25 kg",
        storage: "Suhu ruang kering tertutup rapat (tahan hingga 6–12 bulan)",
        targetBuyers: ["Pabrik Makanan & Bumbu", "Industri Jamu & Minuman", "Restoran & Katering", "Grosir Sembako"],
      },
      en: {
        slug: "tamarind-supplier",
        name: "Tamarind (Asam Jawa)",
        title: "Wholesale Seedless & Seeded Tamarind Pulp Supplier for Food Industry",
        metaDescription: "Bulk wholesale tamarind pulp supplier for food manufacturers, sauce factories, beverage brands, and restaurants. Clean seedless tamarind available.",
        targetKeywords: ["seedless tamarind supplier", "wholesale tamarind pulp", "indonesian tamarind exporter"],
        category: "Culinary & Industrial Ingredients",
        varieties: [
          { name: "Seedless Tamarind Pulp", grade: "Grade A Clean", character: "De-seeded and peeled, dissolves easily, saves prep time for commercial kitchens & factories" },
          { name: "Seeded Tamarind Block", grade: "Standard Dry-Cured", character: "Cost-effective grade for traditional beverages, herbal tonics & wholesale markets" },
        ],
        packaging: "1 kg, 5 kg heavy-duty PE bags, or 25 kg master cartons/sacks",
        moq: "25 kg",
        storage: "Cool dry sealed storage (6–12 months shelf life)",
        targetBuyers: ["Food & Sauce Manufacturers", "Beverage & Herbal Industries", "Restaurants & Catering", "Commodity Wholesalers"],
      },
      ja: {
        slug: "tamarind-oroshi",
        name: "タマリンド（アッサムジャワ）",
        title: "業務用タマリンドペースト・種抜きタマリンド卸売（食品工場・飲食店向け）",
        metaDescription: "食品・ソース製造工場、飲料メーカー、レストラン向けの種抜き・殻なしタマリンド卸売。長期保存可能で調理・製造効率を向上。",
        targetKeywords: ["タマリンド 卸売", "種抜き タマリンド 仕入れ", "業務用 調味料 原料"],
        category: "食品加工・調味料原料",
        varieties: [
          { name: "種抜きタマリンド（シードレス）", grade: "Aグレード 精選品", character: "種・殻除去済みで水に溶けやすく、工場製造や業務用厨房の仕込み時間を大幅短縮" },
          { name: "種付きタマリンド（ブロック）", grade: "標準乾燥グレード", character: "伝統飲料・ハーブドリンク・卸売市場向けの経済的なバルク原料" },
        ],
        packaging: "1kg・5kg厚手PE袋、または25kgバルクカートン",
        moq: "25kg〜",
        storage: "密閉・乾燥冷暗所（6〜12ヶ月保存可能）",
        targetBuyers: ["食品・ソース製造工場", "飲料・ハーブメーカー", "レストラン・ケータリング", "食材卸売業者"],
      },
    },
  },
  {
    id: "buah-impor",
    ...galleryOf("buah-impor", DEFAULT_EXT),
    translations: {
      id: {
        slug: "supplier-buah-impor",
        name: "Buah Import",
        title: "Supplier & Distributor Buah Import Segar Premium (Apel, Anggur, Pir, Sunkist)",
        metaDescription: "Distributor dan supplier buah impor segar grade premium untuk supermarket, hotel, restoran, dan toko buah. Stok rutin Apel Fuji, Anggur, Pir, dan Sunkist.",
        targetKeywords: ["supplier buah import", "distributor buah import"],
        category: "Buah Impor & Premium",
        varieties: [
          { name: "Apel Fuji & Apel Merah (USA / China)", grade: "Karton 15–18 kg (Size 80, 100, 113)", character: "Tekstur renyah, manis segar, warna merah merata, standar ritel & parcel hotel" },
          { name: "Anggur Impor (Red Globe, Crimson, Seedless)", grade: "Karton / Keranjang 7–9 kg", character: "Buah padat, manis, tangkai hijau segar dengan rantai dingin terjaga" },
          { name: "Pir (Ya Lie, Singo, Packham)", grade: "Karton 10–15 kg", character: "Kadar air tinggi, renyah dan manis lembut untuk buah meja & salad" },
          { name: "Jeruk Sunkist & Mandarin Impor", grade: "Karton 15 kg", character: "Ukuran seragam, kulit cerah tanpa cacat, cocok untuk jus hotel & toko buah" },
        ],
        packaging: "Karton original bersegel pabrik/importir dengan tray busa pelindung",
        moq: "3 karton (bisa mix jenis buah impor)",
        storage: "Cold storage / Chiller suhu 1–4°C",
        targetBuyers: ["Supermarket & Minimarket", "Hotel & Restoran", "Toko Buah & Parcel", "Katering Premium"],
      },
      en: {
        slug: "imported-fruit-distributor",
        name: "Imported Fruits",
        title: "Wholesale Imported Fresh Fruit Distributor (Fuji Apples, Grapes, Pears, Sunkist)",
        metaDescription: "Cold-chain wholesale distributor of imported fresh fruits for supermarkets, hotels, restaurants, and fruit shops. Fuji apples, grapes, pears, and citrus.",
        targetKeywords: ["imported fruit distributor", "wholesale imported fruits", "fuji apple grape supplier"],
        category: "Imported & Premium Fruits",
        varieties: [
          { name: "Fuji & Red Apples (USA / China)", grade: "15–18 kg Carton (Size 80, 100, 113)", character: "Crisp texture, sweet flavor, uniform red blush for retail & hotel hampers" },
          { name: "Imported Grapes (Red Globe, Crimson, Seedless)", grade: "7–9 kg Carton / Crate", character: "Firm sweet berries with fresh green stems under strict cold chain" },
          { name: "Pears (Ya Lie, Singo, Packham)", grade: "10–15 kg Carton", character: "High juice content, crisp and mildly sweet for table fruit & salads" },
          { name: "Sunkist Navel & Imported Mandarins", grade: "15 kg Carton", character: "Uniform calibration, bright blemish-free skin for hotel juice & display" },
        ],
        packaging: "Original sealed importer cartons with protective foam trays",
        moq: "3 cartons (mixed fruit varieties allowed)",
        storage: "Cold storage / Chiller 1–4°C",
        targetBuyers: ["Supermarkets & Minimarkets", "Hotels & Restaurants", "Fruit Shops & Hampers", "Premium Catering"],
      },
      ja: {
        slug: "yunyu-fruits-oroshi",
        name: "輸入フルーツ（りんご・ぶどう・梨）",
        title: "業務用輸入フレッシュフルーツ卸売（ふじりんご・ぶどう・梨・サンキスト）",
        metaDescription: "コールドチェーン管理された輸入フレッシュフルーツの業務用卸売。ふじりんご、種なしぶどう、梨、柑橘類をホテル・スーパーへ配送。",
        targetKeywords: ["輸入 フルーツ 卸売", "業務用 りんご ぶどう 仕入れ", "コールドチェーン 青果 卸"],
        category: "輸入・プレミアムフルーツ",
        varieties: [
          { name: "ふじりんご・レッドアップル", grade: "15〜18kgカートン (80/100/113玉)", character: "シャキッとした食感と高い糖度、小売・ホテルのフルーツ盛り合わせに最適" },
          { name: "輸入ぶどう（レッドグローブ・種なし）", grade: "7〜9kgカートン・クレート", character: "実締まりが良く甘み濃厚、コールドチェーンで新鮮な緑の軸を維持" },
          { name: "梨（ヤーリー・新高・パックハム）", grade: "10〜15kgカートン", character: "果汁たっぷりで上品な甘み、デザート・サラダメニューに最適" },
          { name: "サンキスト・輸入マンダリン", grade: "15kgカートン", character: "サイズ均一で美しい果皮、ホテルの朝食ジュースや店頭陳列向け" },
        ],
        packaging: "輸入元オリジナル封印カートン（緩衝トレイ付）",
        moq: "3カートン〜（品種ミックス可）",
        storage: "冷蔵・コールドストレージ 1〜4℃",
        targetBuyers: ["スーパー・ミニマート", "ホテル・レストラン", "青果店・ギフトショップ", "高級ケータリング"],
      },
    },
  },
  {
    id: "buah-beku-frozen",
    ...galleryOf("buah-beku-frozen", DEFAULT_EXT),
    translations: {
      id: {
        slug: "supplier-buah-beku-frozen",
        name: "Buah Beku (Frozen)",
        title: "Supplier & Distributor Buah Beku (Frozen Fruit & Fruit Pulp)",
        metaDescription: "Supplier buah beku (frozen fruit) siap olah untuk kafe, kedai jus, pabrik es krim, dan bakery. Tersedia Sirsak Frozen, Alpukat Beku, Mangga, dan Stroberi.",
        targetKeywords: ["supplier buah beku", "supplier buah frozen", "distributor buah beku", "supplier sirsak frozen"],
        category: "Buah Beku & Bahan Baku HORECA",
        varieties: [
          { name: "Daging Sirsak Frozen (Soursop Pulp)", grade: "Pack Vakum 1 kg (Tanpa Biji & Kulit)", character: "100% daging sirsak asli asam-manis segar, praktis tanpa repot buang biji" },
          { name: "Daging Alpukat Frozen", grade: "Pack Vakum 1 kg", character: "Daging alpukat matang pilihan, tekstur lembut konsisten sepanjang tahun" },
          { name: "Stroberi, Mangga & Buah Naga Frozen (IQF)", grade: "Pack 1 kg / Karton 10 kg", character: "Dibekukan cepat (IQF) saat puncak kematangan untuk menjaga nutrisi, warna, dan rasa" },
        ],
        packaging: "Plastik food-grade vakum 1 kg dalam karton master 10 kg",
        moq: "10 kg (1 karton, bisa mix varian)",
        storage: "Freezer suhu -18°C (masa simpan hingga 12 bulan)",
        targetBuyers: ["Kafe & Kedai Jus", "Hotel & Restoran", "Bakery & Pabrik Es Krim", "Industri Minuman"],
      },
      en: {
        slug: "frozen-fruit-supplier",
        name: "Frozen Fruits & Pulp",
        title: "Wholesale Frozen Fruit & IQF Fruit Pulp Supplier (Soursop, Avocado, Mango, Berry)",
        metaDescription: "Wholesale 100% pure frozen fruit pulp and IQF fruits for cafes, juice bars, ice cream factories, and bakeries. Soursop, avocado, mango, strawberry, and dragon fruit.",
        targetKeywords: ["frozen fruit supplier", "frozen soursop pulp wholesale", "iqf fruit distributor"],
        category: "Frozen Fruits & HORECA Ingredients",
        varieties: [
          { name: "Frozen Soursop Pulp (Sirsak)", grade: "1 kg Vacuum Pack (Seedless)", character: "100% pure sweet-tangy soursop meat, ready to blend with zero seed prep" },
          { name: "Frozen Avocado Pulp", grade: "1 kg Vacuum Pack", character: "Ripe selected avocado meat, consistent creamy texture all year round" },
          { name: "IQF Strawberry, Mango & Dragon Fruit", grade: "1 kg Pack / 10 kg Master Carton", character: "Individually Quick Frozen at peak ripeness to lock in color, nutrients & flavor" },
        ],
        packaging: "1 kg food-grade vacuum bags in 10 kg master cartons",
        moq: "10 kg (1 carton, mixed flavors allowed)",
        storage: "Freezer -18°C (up to 12 months shelf life)",
        targetBuyers: ["Cafes & Juice Bars", "Hotels & Restaurants", "Bakeries & Ice Cream Makers", "Beverage Manufacturers"],
      },
      ja: {
        slug: "reitou-fruits-oroshi",
        name: "冷凍フルーツ・ピューレ",
        title: "業務用冷凍フルーツ・IQF果汁ピューレ卸売（サワーソップ・アボカド・マンゴー・苺）",
        metaDescription: "カフェ、ジュースバー、アイスクリーム工場、ベーカリー向けの無添加100%冷凍フルーツ・果肉ピューレ卸売。サワーソップ、アボカド、マンゴーなど。",
        targetKeywords: ["冷凍フルーツ 卸売", "業務用 冷凍ピューレ 仕入れ", "IQF フルーツ 卸"],
        category: "冷凍フルーツ・HORECA原料",
        varieties: [
          { name: "冷凍サワーソップ果肉（シルサック）", grade: "1kg真空パック（種・皮なし）", character: "甘酸っぱい天然果肉100%、面倒な種取り不要でスムージー・ジェラートに最適" },
          { name: "冷凍アボカド果肉", grade: "1kg真空パック", character: "完熟アボカドを急速冷凍、年間を通じて安定した品質とコストを実現" },
          { name: "IQFストロベリー・マンゴー・ドラゴンフルーツ", grade: "1kgパック / 10kgケース", character: "旬の完熟状態で急速冷凍（IQF）、鮮やかな色合いと栄養・風味を保持" },
        ],
        packaging: "1kg食品グレード真空パック × 10袋（10kgマスターカートン）",
        moq: "10kg（1ケース・フレーバーミックス可）",
        storage: "冷凍-18℃以下（賞味期限 最大12ヶ月）",
        targetBuyers: ["カフェ・ジュースバー", "ホテル・レストラン", "ベーカリー・アイス工場", "飲料メーカー"],
      },
    },
  },
  {
    id: "beras-cianjur",
    ...galleryOf("beras-cianjur", DEFAULT_EXT),
    translations: {
      id: {
        slug: "supplier-beras-cianjur",
        name: "Beras Cianjur",
        title: "Supplier Beras Cianjur Asli Premium (Pandan Wangi & Beras Pulen)",
        metaDescription: "Distributor dan supplier beras Cianjur asli langsung dari penggilingan padi Cianjur. Tersedia Beras Pandan Wangi murni, beras pulen premium, dan beras katering.",
        targetKeywords: ["supplier beras cianjur", "distributor beras cianjur", "supplier beras pandan wangi cianjur", "grosir beras cianjur asli", "agen beras cianjur"],
        category: "Beras & Bahan Pokok Premium",
        varieties: [
          { name: "Beras Pandan Wangi Cianjur Asli (Murni)", grade: "Super Kepala (Broken Maks. 5%)", character: "Bulir agak bulat bening kristal, aroma daun pandan alami tanpa pewangi sintetis, nasi pulen dan tahan basi" },
          { name: "Beras Cianjur Pulen Spesial (Sintanur / Setra Ramos)", grade: "Grade A Poles Bersih", character: "Tekstur nasi lembut pulen, putih bersih tanpa pemutih, favorit restoran Sunda, hotel, dan rumah makan" },
          { name: "Beras Katering & Horeca Cianjur", grade: "Medium-Premium (Broken 10–15%)", character: "Nasi tetap pulen dan tidak pera saat dingin, harga grosir ekonomis untuk katering harian & nasi box" },
        ],
        packaging: "Karung laminasi / karung sak 5 kg, 10 kg, 25 kg, dan 50 kg (siap label custom/polos)",
        moq: "100 kg (4 karung @ 25 kg)",
        storage: "Gudang kering berventilasi dengan palet kayu (tahan 3–6 bulan)",
        targetBuyers: ["Restoran Sunda & Rumah Makan", "Hotel & Resor", "Katering & Nasi Box", "Agen Sembako & Supermarket"],
      },
      en: {
        slug: "cianjur-rice-supplier",
        name: "Cianjur Rice (Pandan Wangi)",
        title: "Wholesale Authentic Cianjur Rice Supplier (Pure Pandan Wangi & Premium Fluffy Rice)",
        metaDescription: "Direct rice mill distributor of authentic Cianjur Pandan Wangi rice and premium soft-grain rice for hotels, restaurants, catering, and wholesale agents.",
        targetKeywords: ["cianjur rice supplier", "pandan wangi rice distributor", "wholesale indonesian premium rice"],
        category: "Premium Rice & Staples",
        varieties: [
          { name: "Pure Cianjur Pandan Wangi Rice", grade: "Super Head Rice (Max 5% Broken)", character: "Short translucent crystal grains, natural pandan leaf aroma without artificial scent, soft & stays fresh longer" },
          { name: "Cianjur Special Soft Rice (Sintanur / Setra Ramos)", grade: "Grade A Clean Polished", character: "Soft fluffy texture, naturally white without bleach, top choice for hotels & fine dining" },
          { name: "Cianjur HORECA & Catering Rice", grade: "Medium-Premium (10–15% Broken)", character: "Remains soft even when cooled, economical wholesale pricing for daily catering & meal boxes" },
        ],
        packaging: "5 kg, 10 kg, 25 kg, and 50 kg laminated or woven sacks (plain or custom OEM label)",
        moq: "100 kg (4 sacks × 25 kg)",
        storage: "Dry ventilated warehouse on wooden pallets (3–6 months shelf life)",
        targetBuyers: ["Restaurants & Dining", "Hotels & Resorts", "Catering & Meal Boxes", "Supermarkets & Rice Agents"],
      },
      ja: {
        slug: "cianjur-kome-oroshi",
        name: "チアンジュール米（パンダンワンギ・高級精白米）",
        title: "業務用チアンジュール米卸売（精米所直送・パンダンワンギ純米・もっちり粘り米）",
        metaDescription: "西ジャワ・チアンジュール精米所直送の高級米卸売。天然の甘い香りのパンダンワンギ米や、日本食レストラン・ホテル・お弁当に最適な冷めても美味しい粘り米を供給。",
        targetKeywords: ["チアンジュール米 卸売", "インドネシア 業務用 米 仕入れ", "パンダンワンギ米 卸"],
        category: "高級精白米・主食原料",
        varieties: [
          { name: "チアンジュール産パンダンワンギ純米", grade: "スーパー特選（砕米率5%以下）", character: "丸みのある透明感の高い粒、無香料で天然のパンダンリーフの甘い香り、ふっくらとした炊き上がり" },
          { name: "チアンジュール特選もっちり米（シンタヌール等）", grade: "Aグレード クリーン精米", character: "無漂白の自然な白さと日本米に近い粘り・柔らかさ、日本食レストラン・ホテルに最適" },
          { name: "HORECA・ケータリング用チアンジュール米", grade: "ミディアム・プレミアム（砕米10〜15%）", character: "冷めても硬くなりにくく、毎日のケータリング・お弁当業務に最適な卸売価格" },
        ],
        packaging: "5kg・10kg・25kg・50kgラミネート袋または麻袋（無地・OEMラベル対応可）",
        moq: "100kg〜（25kg袋 × 4袋）",
        storage: "風通しの良い乾燥倉庫・木製パレット保管（3〜6ヶ月保存可能）",
        targetBuyers: ["日本食・各国レストラン", "ホテル・リゾート", "ケータリング・弁当業者", "スーパー・米穀卸売店"],
      },
    },
  },
  {
    id: "jamur-enoki",
    ...galleryOf("jamur-enoki", DEFAULT_EXT),
    translations: {
      id: {
        slug: "supplier-jamur-enoki",
        name: "Jamur Enoki",
        title: "Supplier Jamur Enoki Segar Premium untuk Restoran, Hotel & Katering",
        metaDescription: "Supplier jamur enoki segar (enokitake) batang putih panjang, tekstur renyah, cocok untuk shabu-shabu, steamboat, sup, dan tumisan restoran.",
        targetKeywords: [
          "supplier jamur enoki",
          "distributor jamur enoki",
          "supplier jamur enoki segar",
          "grosir jamur enoki",
          "jamur enoki untuk restoran",
        ],
        category: "Jamur & Sayuran Premium",
        varieties: [
          {
            name: "Jamur Enoki Grade A (Premium)",
            grade: "Grade A (200 g/pack)",
            character: "Batang putih panjang bersih, tudung kecil, tekstur renyah, cocok untuk shabu-shabu & steamboat",
          },
          {
            name: "Jamur Enoki Grade B (Horeca)",
            grade: "Grade B (200 g/pack)",
            character: "Ukuran sedikit lebih pendek, tetap segar dan renyah, ekonomis untuk sup, tumis, dan katering",
          },
          {
            name: "Jamur Enoki Pack Bulk 1 kg",
            grade: "Bulk Horeca",
            character: "Kemasan besar untuk dapur produksi, restoran hotpot, dan industri makanan",
          },
        ],
        packaging: "Pack 200 g (per pack dibungkus plastik vakum) atau karton bulk 1 kg / 5 kg",
        moq: "10 kg (bisa mix grade A & B)",
        storage: "Chiller 2–4°C, hindari kelembapan berlebih, masa simpan 10–14 hari",
        targetBuyers: [
          "Restoran Shabu-shabu & Steamboat",
          "Hotel & Katering",
          "Restoran Jepang, Korea, Chinese Food",
          "Supermarket & Toko Bahan Segar",
        ],
      },
      en: {
        slug: "enoki-mushroom-supplier",
        name: "Enoki Mushroom",
        title: "Wholesale Fresh Enoki Mushroom Supplier (Enokitake) for Restaurants & Hotels",
        metaDescription: "Wholesale fresh enoki mushroom supplier. Long white stems, crisp texture, ideal for shabu-shabu, steamboat, soups, and restaurant stir-fries.",
        targetKeywords: [
          "enoki mushroom supplier",
          "wholesale enoki mushroom",
          "fresh enokitake distributor",
          "enoki for restaurants",
          "bulk enoki mushroom",
        ],
        category: "Premium Mushrooms & Vegetables",
        varieties: [
          {
            name: "Enoki Grade A (Premium)",
            grade: "Grade A (200 g/pack)",
            character: "Long clean white stems, small caps, crisp texture, ideal for shabu-shabu & steamboat",
          },
          {
            name: "Enoki Grade B (HORECA)",
            grade: "Grade B (200 g/pack)",
            character: "Slightly shorter stems, still fresh and crunchy, economical for soups, stir-fries, and catering",
          },
          {
            name: "Enoki Bulk Pack 1 kg",
            grade: "Bulk HORECA",
            character: "Large-format packaging for production kitchens, hotpot restaurants, and food manufacturers",
          },
        ],
        packaging: "200 g vacuum packs or 1 kg / 5 kg bulk cartons",
        moq: "10 kg (mixed Grade A & B allowed)",
        storage: "Chiller 2–4°C, avoid excess moisture, 10–14 days shelf life",
        targetBuyers: [
          "Shabu-shabu & Steamboat Restaurants",
          "Hotels & Catering",
          "Japanese, Korean, Chinese Restaurants",
          "Supermarkets & Fresh Ingredient Stores",
        ],
      },
      ja: {
        slug: "enoki-mushroom-oroshi",
        name: "えのき茸（エノキタケ）",
        title: "業務用フレッシュえのき茸卸売（しゃぶしゃぶ・火鍋・レストラン向け）",
        metaDescription: "白く長い軸とシャキシャキした食感が特徴のフレッシュえのき茸卸売。しゃぶしゃぶ・火鍋・スープ・炒め物など業務用に安定供給。",
        targetKeywords: [
          "えのき茸 卸売",
          "えのき茸 業務用 仕入れ",
          "フレッシュえのき茸 卸",
          "えのき茸 レストラン 向け",
          "えのき茸 大量 仕入れ",
        ],
        category: "プレミアムきのこ・野菜",
        varieties: [
          {
            name: "えのき茸 グレードA（プレミアム）",
            grade: "グレードA（200g/パック）",
            character: "白く長い軸、傘が小さくシャキシャキした食感、しゃぶしゃぶ・火鍋に最適",
          },
          {
            name: "えのき茸 グレードB（HORECA）",
            grade: "グレードB（200g/パック）",
            character: "やや短い軸ながら新鮮で歯ごたえ良好、スープ・炒め物・ケータリング向けに経済的",
          },
          {
            name: "えのき茸 業務用バルク 1kg",
            grade: "バルク HORECA",
            character: "大量調理・火鍋レストラン・食品加工工場向けの大容量パック",
          },
        ],
        packaging: "200g真空パック、または1kg・5kgのバルクカートン",
        moq: "10kg〜（グレードA・Bミックス可）",
        storage: "チルド2〜4℃、過剰な湿気を避ける、賞味期限10〜14日",
        targetBuyers: [
          "しゃぶしゃぶ・火鍋レストラン",
          "ホテル・ケータリング",
          "日本食・韓国料理・中華レストラン",
          "スーパー・生鮮食材店",
        ],
      },
    },
  },
];
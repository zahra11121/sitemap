import Asparagus_7 from '../assets/products/Asparagus_7.jpg';
import Bawang_Merah_4 from '../assets/products/Bawang_Merah_4.jpg';
import Bayam_Hijau_6 from '../assets/products/Bayam_Hijau_6.jpg';
import Brokoli_2 from '../assets/products/Brokoli_2.jpg';
import Cabai_Merah_4 from '../assets/products/Cabai_Merah_4.jpg';
import Daun_Kelor_10 from '../assets/products/Daun_Kelor_10.jpg';
import Jagung_1 from '../assets/products/Jagung_1.jpg';
import Jahe_1 from '../assets/products/Jahe_1.jpg';
import Jamur_Tiram_7 from '../assets/products/Jamur_Tiram_7.jpg';
import Kacang_Panjang_10 from '../assets/products/Kacang_Panjang_10.jpg';
import Kale_1 from '../assets/products/Kale_1.jpg';
import Kangkung_2 from '../assets/products/Kangkung_2.jpg';
import Kentang_2 from '../assets/products/Kentang_2.jpg';
import Labu_Siam_4 from '../assets/products/Labu_Siam_4.jpg';
import Okra_1 from '../assets/products/Okra_1.jpg';
import Pakcoy_10 from '../assets/products/Pakcoy_10.jpg';
import Paprika_6 from '../assets/products/Paprika_6.jpg';
import Selada_3 from '../assets/products/Selada_3.jpg';
import Tomat_10 from '../assets/products/Tomat_10.jpg';
import Wortel_10 from '../assets/products/Wortel_10.jpg';

export type Stat = { label: string; value: string };
export type DiagramStep = { title: string; desc: string };
export type Diagram = { title: string; steps: DiagramStep[] };

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: number;
  image: ImageMetadata;
  stats: Stat[];
  diagram?: Diagram;
  content: string;
};

export const articles: Article[] = [
  {
    slug: 'how-to-select-quality-carrots-for-restaurant-supply',
    title: 'How to Select Quality Carrots for Restaurant Supply',
    excerpt: 'Grade A carrots have a deep orange color, firm texture, and snap rather than bend. Here is a sorting guide for professional kitchens.',
    category: 'Quality Guide',
    author: 'Green Fresh Team',
    date: '2025-01-05',
    readTime: 7,
    image: Wortel_10,
    stats: [
      { label: 'Ideal diameter', value: '2–3 cm' },
      { label: 'Storage temp', value: '0–4°C' },
      { label: 'Beta-carotene', value: '±8.3 mg/100g' },
      { label: 'Humidity', value: '90–95%' },
    ],
    diagram: {
      title: 'Grade A Carrot Sorting Flow',
      steps: [
        { title: 'Morning harvest', desc: 'Harvested before the sun gets harsh to preserve moisture.' },
        { title: 'Wash & sort', desc: 'Manual sorting: remove cracked, pale, or bent roots.' },
        { title: 'Pre-cooling', desc: 'Temperature lowered to 4°C within 2 hours of harvest.' },
        { title: 'Packing', desc: 'Packed in ventilated crates for proper air circulation.' },
        { title: 'Delivery', desc: 'Delivered same day in refrigerated vehicles.' },
      ],
    },
    content: `
Carrots are one of the most frequently ordered commodities by restaurants, hotels, and caterers. However, not all carrots are worthy of a professional kitchen. Differences in quality can affect taste, texture, and plating consistency. This article summarizes the criteria our QC team uses when sorting carrots before delivery to B2B partners, from color, texture, and size to chiller storage tips. We have compiled this guide based on years of experience supplying hotel and restaurant kitchens in Greater Jakarta, so every point is truly practical in the field, not just theory.

## Deep, Even Orange Color
Grade A carrots have a bright orange color that is even from root to tip. Pale color usually indicates low beta-carotene content and likely early harvest. For restaurants, consistent color makes plating easier and gives guests a fresh impression on the plate. Deep orange color is also an indicator that the carrot was grown in soil with sufficient sunlight exposure and harvested at optimal age, usually 70–80 days after planting, depending on variety.

## Firm Texture That Snaps, Not Bends
Hold the carrot and press gently. Fresh carrots feel hard and firm. If it feels soft or bends easily, moisture content has dropped or it has been stored too long. Carrots like this should not be used for menus that highlight texture, such as salads or sticks. In a simple test, Grade A carrots will "snap" with a crisp sound when bent, while old carrots will bend without breaking because their fibers have lost natural elasticity.

## Uniform Size
For restaurant needs, uniform size (usually 2–3 cm diameter) simplifies cutting and produces more consistent yield. Uniform size also makes portioning per plate easier, especially for fine dining menus that require precision. For mass catering, uniform size enables the use of automatic cutting machines, making production much faster and more consistent between batches.

## Free from Cracks and Damage
Cracks on the carrot surface open the way for bacteria and accelerate spoilage. Avoid carrots with scratches or holes from pests. Manual sorting remains the most accurate way to detect small defects, because sorting machines often miss fine cracks that only become visible after several days of storage. Thin cracks that are invisible at first can cause rot within 3–5 days.

## Fresh Green Tops (If Still Attached)
Leaves that are still green and upright indicate freshly harvested carrots. If the leaves are wilted or yellowing, the carrot has been stored for a long time and freshness has declined. For long-distance shipping, leaves are usually already cut to reduce transpiration and extend shelf life, but the base of the leaf stem that is still fresh remains an important indicator.

## Storage Tips
Store carrots in a chiller at 0–4°C with high humidity. Do not wash before storing because excess moisture triggers mold. For longer storage, carrots can be blanched and then frozen. For daily use, carrots should be stored in perforated plastic bags or ventilated containers so they can "breathe" and not sweat.

## Conclusion
Grade A carrots are not just about appearance, but a combination of color, texture, size, and freshness that directly impacts menu quality. By understanding the six criteria above, purchasing teams and chefs can select carrots truly worthy of a professional kitchen. CV Green Fresh Cipanas sorts carrots manually before delivery, ensuring only Grade A reaches your kitchen.
    `,
  },
  {
    slug: 'benefits-of-broccoli-for-healthy-menus',
    title: 'Benefits of Broccoli for Healthy Hotel & Restaurant Menus',
    excerpt: 'Broccoli is rich in fiber, vitamin C, and antioxidant compounds. Perfect as a signature menu for health-conscious guests.',
    category: 'Nutrition & Health',
    author: 'Green Fresh Team',
    date: '2025-01-08',
    readTime: 6,
    image: Brokoli_2,
    stats: [
      { label: 'Vitamin C', value: '89 mg/100g' },
      { label: 'Fiber', value: '2.6 g/100g' },
      { label: 'Calories', value: '34 kcal/100g' },
      { label: 'Sulforaphane', value: 'High' },
    ],
    diagram: {
      title: 'How to Blanch Broccoli Properly',
      steps: [
        { title: 'Wash thoroughly', desc: 'Soak in salt water for 5 minutes to kill small caterpillars.' },
        { title: 'Boil water', desc: 'Water + 1% salt, high heat.' },
        { title: 'Blanch 2–3 minutes', desc: 'No longer, to keep the color green.' },
        { title: 'Ice bath', desc: 'Soak in ice water for 2 minutes to stop the cooking process.' },
        { title: 'Drain', desc: 'Ready to cook or store in the chiller.' },
      ],
    },
    content: `
Broccoli has long been a star of healthy menus. For hotels and restaurants, this commodity is not just about nutrition, but also visual appeal on the plate. Its bright green color makes menus look fresher and more appetizing. This article discusses broccoli's nutritional content, why restaurants love it, proper cooking techniques, storage methods, and several popular menus that can be developed into signature dishes.

## Broccoli's Nutritional Content
Broccoli is rich in vitamin C, soluble fiber, folate, and vitamin K. The sulforaphane compound it contains is known as a powerful antioxidant. No wonder broccoli often appears on the superfood list recommended for healthy menus. In 100 grams of fresh broccoli, vitamin C content is nearly equivalent to an orange, while calories are very low, making it suitable for diet and detox menus.

## Why Restaurants Love It
Broccoli retains its bright green color after blanching, so plating looks fresh. Its texture is crisp and easy to pair with any protein, from chicken, fish, to beef. Additionally, broccoli is easy to turn into vegetarian menus that still look premium. For star-rated hotels, broccoli is often a safe choice for buffet menus because it holds up well in chafing dishes without drastically losing texture.

## Proper Cooking Method
Blanch for 2–3 minutes in boiling salted water, then immediately into an ice bath. This method preserves color and crispness without losing nutrients. Avoid boiling too long because broccoli will lose color and become mushy. For stir-frying, use high heat and short time, add a little water at the end so the broccoli cooks evenly without burning.

## Storage
Broccoli yellows quickly if stored uncovered. Wrap in perforated plastic in the chiller at 0–4°C and use within 3–4 days. Do not wash before storing because excess moisture triggers mold. If broccoli starts to yellow, it should be immediately processed into cream soup, where the yellow color is less noticeable.

## Popular Menus
Broccoli often appears in cream soup, garlic stir-fry, and vegetable steak. For hotel buffets, steamed broccoli with cheese sauce or olive oil is a safe choice loved by many guests. For fine dining menus, broccoli can be roasted with parmesan and almond slices to give a more complex texture and savory flavor.

## Conclusion
Broccoli is a versatile commodity with high value in professional kitchens. With proper blanching techniques and correct storage, broccoli can become a signature menu that is both healthy and visually appealing. Grade A broccoli supply from the Cipanas highlands has tight heads and consistent dark green color, suitable for professional kitchen needs.
    `,
  },
  {
    slug: 'why-cipanas-vegetables-are-fresher',
    title: 'Why Are Vegetables from Cipanas & Puncak Fresher?',
    excerpt: 'Elevation, temperature, and volcanic soil give Cipanas vegetables a distinctive taste and texture that is hard to replicate.',
    category: 'Agricultural Education',
    author: 'Green Fresh Team',
    date: '2025-01-10',
    readTime: 8,
    image: Selada_3,
    stats: [
      { label: 'Elevation', value: '1,100–1,500 m' },
      { label: 'Daily temp', value: '15–22°C' },
      { label: 'Soil type', value: 'Volcanic' },
      { label: 'Harvest–delivery', value: '< 12 hours' },
    ],
    diagram: {
      title: 'Cipanas Vegetable Supply Chain',
      steps: [
        { title: 'Dawn harvest', desc: '04:00–06:00, before the sun gets harsh.' },
        { title: 'Pre-cooling', desc: 'Temperature lowered to 4–8°C within 1 hour.' },
        { title: 'Sorting & packing', desc: 'Separated by grade, packed in ventilated containers.' },
        { title: 'Delivery', desc: 'Refrigerated vehicles to Greater Jakarta.' },
        { title: 'Arrival at kitchen', desc: 'Still chilled, ready to cook.' },
      ],
    },
    content: `
Cipanas and Puncak are known as highland vegetable centers in West Java. Many chefs insist on using vegetables from here. There are scientific and agronomic reasons behind why Cipanas vegetables taste different. This article discusses five main factors that make Cipanas vegetables fresher and tastier, and how a short supply chain maintains that quality all the way to professional kitchens.

## Ideal Temperature for Leafy Vegetables
An elevation of 1,100–1,500 meters with temperatures of 15–22°C slows the ripening process, so leafy vegetables grow slowly and stay crisp. This natural cool temperature prevents vegetables from bolting quickly and keeps texture firm. By comparison, vegetables grown in lowlands at 28–32°C tend to grow fast but have soft texture and wilt more quickly after harvest.

## Fertile Volcanic Soil
Volcanic soil rich in minerals produces vegetables with more intense flavor. Carrots and lettuce from Cipanas are known to be naturally sweeter. Mineral content such as potassium and magnesium helps form vegetable flavor and color. Volcanic soil also has good drainage, so vegetable roots do not rot easily even during the rainy season.

## Short Harvest-to-Delivery Distance
Because they are harvested in the morning and delivered the same day, Cipanas vegetables arrive in the kitchen in the freshest condition. The short time from harvest to delivery preserves moisture content and reduces shrinkage. Vegetables shipped from off-island or large storage warehouses usually have gone through 2–3 days before reaching the kitchen, so freshness is drastically reduced.

## Mountain Water for Irrigation
Irrigation from mountain springs keeps vegetable moisture optimal and clean. Clean water also reduces the risk of bacterial contamination on leafy vegetables. Natural minerals in mountain water also contribute to the "sweeter and fresher" taste compared to vegetables irrigated from drilled wells.

## Generational Farming
Local Cipanas farmers have been farming for generations and know exactly the best harvest time per commodity. This local knowledge cannot be replaced by technology alone, especially for determining ripeness at harvest. For example, carrots are harvested when diameter reaches 2.5 cm, lettuce when the 8th leaf has formed, and broccoli when the head is still tight before flowers bloom.

## Conclusion
The combination of climate, soil, water, and farmer knowledge makes Cipanas vegetables hard to replicate. For professional kitchens, consistency of taste and texture is the main reason to choose suppliers from the highlands. Green Fresh Cipanas partners directly with these farmers to keep the supply chain short and fresh, ensuring every commodity arrives at partner kitchens in optimal condition.
    `,
  },
  {
    slug: 'vegetable-stock-management-strategy-for-catering',
    title: 'Vegetable Stock Management Strategy for Factory Catering',
    excerpt: 'Catering with thousands of daily portions needs stable supply. Here are safe stock and delivery schedule strategies.',
    category: 'Kitchen Management',
    author: 'Green Fresh Team',
    date: '2025-01-12',
    readTime: 9,
    image: Bawang_Merah_4,
    stats: [
      { label: 'Leafy veg yield', value: '70–80%' },
      { label: 'Safe buffer', value: '10–15%' },
      { label: 'Waste target', value: '<5%' },
      { label: 'Order cycle', value: '2 days' },
    ],
    diagram: {
      title: 'Factory Catering Stock Flow',
      steps: [
        { title: 'Menu forecast', desc: 'Calculate portions from weekly production schedule.' },
        { title: 'Yield conversion', desc: 'Convert net weight ? gross weight (÷ 0.75).' },
        { title: 'Order from supplier', desc: 'Daily orders, perishables on 2-day cycle.' },
        { title: 'Receive & QC', desc: 'Check temperature, weight, and physical condition on arrival.' },
        { title: 'FIFO', desc: 'Label dates, use oldest stock first.' },
      ],
    },
    content: `
Factory catering demands volume consistency and schedule. Miscalculating stock can mean menus don't go according to plan, waste piles up, and costs swell. Here are strategies that have proven to help our partners reduce risk and keep margins healthy even while serving thousands of portions every day.

## Calculate Yield, Not Gross Weight
Leafy vegetables shrink 20–30% after cleaning. Use realistic yield figures when ordering. If a menu needs 10 kg of cleaned spinach, order 13–14 kg of uncleaned spinach. This figure must go into the stock planning system to avoid shortages. For commodities like carrots and potatoes, yield is higher (85–90%), while for spinach and water spinach it can be as low as 65–70% because many parts are discarded.

## Use the FIFO System
First In First Out is mandatory. Label receipt dates and arrange by arrival. Warehouse staff must be disciplined in taking the oldest stock first, not the easiest to reach. Without FIFO, old vegetables will keep piling up in the back and only be discovered when already spoiled. A simple weekly evaluation can reveal waste patterns that are not visible.

## Order Perishables on a 2-Day Cycle
Green leafy vegetables like water spinach and spinach spoil fastest. Order in small quantities and often. For large catering, daily delivery is safer even if it slightly adds logistics costs. For more durable commodities (carrots, potatoes, chayote), the ordering cycle can be 3–5 days.

## Leverage 7-Day Payment Terms for Cash Flow
B2B payment terms help catering maintain cash flow while still getting daily supply. This is especially important during order spikes that require more working capital. With reasonable terms, catering can allocate funds to other ingredients without having to withhold payment to suppliers.

## Prepare a 10–15% Buffer
Always keep a reserve for sudden order spikes or harvest cancellations. This buffer should preferably be durable commodities, such as carrots, potatoes, or chayote, so they don't spoil quickly if unused. Leafy vegetable buffers should not exceed 5% because of high waste risk.

## Weekly Evaluation
Record commodities that are often left over, then adjust order quantities the following week. This simple data gradually forms a very accurate pattern. With disciplined recording, many caterers have succeeded in reducing waste from 15% to below 5% within 2–3 months.

## Conclusion
Managing vegetable stock is not about feeling, but about systems. The combination of yield calculation, FIFO, buffer, and weekly evaluation will make catering operations much more stable and profitable. With this strategy, factory catering can reduce waste to below 5% and maintain client satisfaction.
    `,
  },
  {
    slug: 'guide-to-storing-vegetables-in-the-chiller',
    title: 'Guide to Storing Vegetables in the Chiller for Longer Shelf Life',
    excerpt: 'Temperature, humidity, and separating vegetable types are key. Here is a complete guide to chiller storage in the kitchen.',
    category: 'Kitchen Management',
    author: 'Green Fresh Team',
    date: '2025-01-15',
    readTime: 7,
    image: Pakcoy_10,
    stats: [
      { label: 'Leafy vegetables', value: '0–2°C' },
      { label: 'Root vegetables', value: '4–8°C' },
      { label: 'Mushrooms', value: '2–4°C' },
      { label: 'Tomatoes', value: '10–12°C' },
    ],
    diagram: {
      title: 'Ideal Chiller Zoning',
      steps: [
        { title: 'Top Zone (0–2°C)', desc: 'Leafy vegetables: lettuce, spinach, water spinach, pakcoy.' },
        { title: 'Middle Zone (2–4°C)', desc: 'Mushrooms, broccoli, cauliflower, corn.' },
        { title: 'Bottom Zone (4–8°C)', desc: 'Roots: carrots, potatoes, onions, chayote.' },
        { title: 'Special Zone (10–12°C)', desc: 'Tomatoes, eggplant, paprika — away from leaves.' },
        { title: 'Ethylene area', desc: 'Separate apples & tomatoes from leafy vegetables.' },
      ],
    },
    content: `
Improper storage can make Grade A vegetables spoil within 24 hours. Yet vegetable costs in professional kitchens are not small. Here is a practical guide that can be directly applied, from ideal temperature per vegetable type, ethylene separation, to disciplined daily rotation.

## Ideal Temperature per Type
Leafy vegetables are best stored at 0–2°C with 95% humidity. Root vegetables like potatoes and carrots are better at 4–8°C and must be kept away from excess moisture. Mushrooms should be stored at 2–4°C in paper bags. Tomatoes should not be stored too cold; 10–12°C is more ideal. Storing tomatoes in the chiller too cold causes their texture to become mealy and taste bland.

## Separate Ethylene
Tomatoes and apples produce ethylene which accelerates the ripening of other vegetables. Store separately. Leafy vegetables exposed to ethylene will quickly yellow and wilt. Besides tomatoes and apples, avocados, bananas, and melons also produce fairly high amounts of ethylene and must be kept away from leafy vegetables.

## Do Not Wash Before Storing
Excess moisture triggers mold. Wash when about to use. If you must wash, dry thoroughly before storing. For leafy vegetables, the best way is to store them dry and then wrap with kitchen paper that will absorb excess moisture.

## Use Perforated Containers
Air circulation is important for leafy vegetables. Do not close tightly. Perforated plastic or ventilated containers are the best choice. Leafy vegetables stored in tightly closed plastic will "sweat," and this moisture is what triggers mold growth and spoilage within hours.

## Daily Rotation
Check stock every morning and move anything starting to wilt to the priority use area. The responsible staff must record findings for evaluation. This simple daily rotation can extend average shelf life by 1–2 days per commodity, which has a big impact on monthly waste.

## Date Labeling
Attach receipt date labels on every container. This helps with FIFO implementation and makes stock audits easier. For large kitchens with many staff, date labels are a "universal language" that cannot be ignored. Without labels, FIFO will only be theory.

## Conclusion
Proper storage can extend vegetable shelf life up to 2x longer. With proper temperature zoning, ethylene separation, and disciplined daily rotation, professional kitchens can significantly reduce vegetable waste. This guide helps professional kitchens maintain quality all the way to the guest's plate.
    `,
  },
  {
    slug: 'oyster-mushroom-profitable-vegetarian-menu-opportunity',
    title: 'Oyster Mushrooms: A Profitable Vegetarian Menu Opportunity',
    excerpt: 'Oyster mushrooms have a meat-like texture, are cheap, and easy to prepare. Perfect for a classy vegetarian menu.',
    category: 'Nutrition & Health',
    author: 'Green Fresh Team',
    date: '2025-01-18',
    readTime: 6,
    image: Jamur_Tiram_7,
    stats: [
      { label: 'Protein', value: '3.3 g/100g' },
      { label: 'Calories', value: '33 kcal/100g' },
      { label: 'Fiber', value: '2.3 g/100g' },
      { label: 'Cost/portion', value: '±40% of meat' },
    ],
    diagram: {
      title: 'Turning Oyster Mushrooms into "Mock Meat"',
      steps: [
        { title: 'Shred', desc: 'Shred lengthwise following the mushroom fibers.' },
        { title: 'Press', desc: 'Press with kitchen paper to remove water.' },
        { title: 'Marinate', desc: 'Soy sauce, garlic, pepper, 15 minutes.' },
        { title: 'Sear', desc: 'High heat until browned, do not stir constantly.' },
        { title: 'Sauce', desc: 'Add sauce according to menu, cook 1 minute.' },
      ],
    },
    content: `
Demand for vegetarian menus in hotels and restaurants continues to rise. Oyster mushrooms are the answer for chefs who want plant-based menus with texture, without expensive ingredient costs. This article discusses why oyster mushrooms are suitable for vegetarian menus, their nutritional content, techniques to process them to resemble meat, and proper storage tips.

## Meat-Like Texture
Oyster mushrooms can be shredded and sautéed to resemble chicken texture. Many restaurants use them for "mock meat" menus. With the right seasoning, guests often don't realize the dish is completely plant-based. The main key is squeezing out water before marinating, then roasting or sautéing over high heat so the texture is chewy, not mushy.

## Affordable Price
Compared to meat, oyster mushrooms are much cheaper per portion, making menu margins healthier. This is important because vegetarian menus are often considered expensive by guests. With low ingredient costs but still premium plating, restaurants can offer vegetarian menus at competitive prices without sacrificing margins.

## Nutritional Content
Oyster mushrooms contain plant-based protein, beta-glucan fiber, B-complex vitamins, and are low in calories. This combination is suitable for health-conscious guests who don't want to sacrifice taste. The beta-glucan content in oyster mushrooms is also known to be good for the immune system and digestion.

## Popular Preparations
Crispy oyster mushrooms, oyster mushroom stir-fry with oyster sauce, stuffed mushrooms with seasoning, and mushroom soup. For fine dining menus, oyster mushrooms can be roasted with olive oil and herbs. In modern cafes, oyster mushrooms are often used as sandwich filling or pizza topping to give a "meat" texture to vegetarian menus.

## Storage
Store in paper bags in the chiller, use within 3 days. Do not wash before cooking because mushrooms absorb water and their texture changes. For longer storage, mushrooms can be briefly blanched and then frozen, although the texture will be slightly different after thawing.

## Cooking Tips
Cook over high heat and not too long so the mushrooms don't become watery. Add a little salt at the end so the texture stays chewy. To get a more "meaty" texture, mushrooms can be marinated with soy sauce and spices for 15–30 minutes before cooking.

## Conclusion
Oyster mushrooms are a big opportunity for restaurants wanting to develop classy vegetarian menus with low ingredient costs. With proper processing techniques, oyster mushrooms can become a signature menu that is profitable for business. Green Fresh Cipanas supplies fresh oyster mushrooms daily from partner farmers.
    `,
  },
  {
    slug: 'grade-a-standards-for-hotels',
    title: 'Grade A Standards: What Do Hotels Look for in Vegetable Suppliers?',
    excerpt: 'Five-star hotels have strict sorting standards. These are the Grade A criteria that suppliers must meet.',
    category: 'Quality Guide',
    author: 'Green Fresh Team',
    date: '2025-01-20',
    readTime: 8,
    image: Paprika_6,
    stats: [
      { label: 'Defect tolerance', value: '<2%' },
      { label: 'Receiving temp', value: '<8°C' },
      { label: 'Size uniformity', value: '±10%' },
      { label: 'Return guarantee', value: 'Yes' },
    ],
    diagram: {
      title: '7 QC Criteria for 5-Star Hotels',
      steps: [
        { title: '1. Uniform size', desc: 'Maximum deviation of 10% between items.' },
        { title: '2. Defect-free', desc: 'No wounds, scratches, or pest marks.' },
        { title: '3. Standard color', desc: 'According to commodity specifications.' },
        { title: '4. Freshness', desc: 'Leaves upright, stems not wilted.' },
        { title: '5. Chilled temperature', desc: 'Arrives in condition <8°C.' },
        { title: '6. QC documentation', desc: 'Batch, harvest date, QC team.' },
        { title: '7. Return guarantee', desc: 'Free returns for non-conforming goods.' },
      ],
    },
    content: `
Large hotels don't just accept vegetables. There are sorting standards that suppliers must meet, especially five-star hotels whose plating is part of the guest experience. Here are the main criteria usually requested, compiled from our experience supplying dozens of hotels and fine dining restaurants in Jakarta and surrounding areas.

## Size Uniformity
Hotel menus need consistent plating. Uniform size simplifies portioning. For paprika, uniform size simplifies stuffing; for carrots, simplifies cutting. In large hotel kitchens with dozens of chefs, size uniformity is key to maintaining consistency between shifts and between days.

## Free from Visual Defects
No visible wounds, scratches, or pest marks. Small defects are often considered trivial, but in a hotel kitchen they can cause an entire portion to be discarded. For five-star hotels, defect tolerance standards are usually below 2% of the total weight delivered.

## Color According to Commodity Standard
Red paprika must be evenly red, not blotchy. Lettuce must be bright green. Inconsistent color makes plating look untidy. For menu photography, vegetable color also greatly influences the visual appeal of menus on hotel websites and social media.

## Leaf and Stem Freshness
Leaves upright, stems not wilted, and no signs of yellowing. For leafy vegetables, visual freshness is the first thing assessed. Leafy vegetables that are wilted even slightly will immediately be visible on the plate and reduce guests' perception of quality.

## Temperature on Receiving
Vegetables must arrive in chilled condition, not room temperature. Delivery must use refrigerated vehicles or ice. Ideal temperature on receipt is below 8°C for leafy vegetables, and below 10°C for root vegetables.

## QC Documentation
Professional suppliers include QC records and harvest dates. This documentation is important for hotel internal audits and traceability. If a problem occurs with a guest, the hotel can quickly trace the origin of the vegetable and the delivery batch.

## Return Guarantee
Suppliers willing to provide a return guarantee show confidence in their product quality. This also protects the hotel from loss risk. In practice, a return guarantee also encourages suppliers to be more disciplined in the sorting process before delivery.

## Conclusion
Meeting hotel standards is not about one criterion, but a combination of the seven points above. With clear and consistent QC SOPs, suppliers can become long-term partners that five-star hotels rely on. Green Fresh Cipanas performs manual Grade A QC before delivery, ensuring hotel standards are met.
    `,
  },
  {
    slug: 'how-to-reduce-vegetable-waste-in-restaurants',
    title: 'How to Reduce Vegetable Waste in Restaurants by 40%',
    excerpt: 'Vegetable waste erodes margins. Here are practical steps to reduce waste from receiving to plating.',
    category: 'Kitchen Management',
    author: 'Green Fresh Team',
    date: '2025-01-22',
    readTime: 7,
    image: Kangkung_2,
    stats: [
      { label: 'Average waste', value: '15–25%' },
      { label: 'Realistic target', value: '<10%' },
      { label: 'Savings', value: 'Up to 40%' },
      { label: 'Evaluation time', value: 'Weekly' },
    ],
    diagram: {
      title: '6 Vegetable Waste Control Points',
      steps: [
        { title: '1. Receiving', desc: 'Reject non-standard goods on arrival.' },
        { title: '2. Storage', desc: 'Temperature & humidity per commodity.' },
        { title: '3. Preparation', desc: 'Efficient cutting techniques (yield +15%).' },
        { title: '4. Daily menu', desc: 'Specials based on fast-spoiling stock.' },
        { title: '5. Leftover processing', desc: 'Carrot tops ? pesto, stems ? soup.' },
        { title: '6. Waste data', desc: 'Record weekly, find patterns.' },
      ],
    },
    content: `
Vegetable waste in restaurants can reach 30–40% if not managed. This figure is very large and directly erodes margins. Here is how to reduce it systematically, from receiving point to plating, based on our experience assisting restaurants and caterers who successfully cut waste by 40% in 3 months.

## Receive with Strict Inspection
Reject or record vegetables that don't meet standards upon receiving. Don't let them enter stock. Once bad vegetables enter the warehouse, waste is almost certain. Create a simple checklist: temperature, color, texture, size, and smell. Receiving staff must have the authority to reject unsuitable goods without waiting for manager approval.

## Daily Menu Based on Stock
Create daily specials based on the fastest-spoiling commodities. This is a smart way to turn potential waste into revenue. For example, if spinach stock is piling up, create a "creamy spinach soup" or "spinach with cheese sauce" as a daily menu sold at an attractive price.

## Staff Cutting Training
Proper cutting techniques increase yield. Carrots cut incorrectly can lose 15% of their flesh. Brief but regular training has a big impact. Trained cutting staff are also more aware of which vegetable parts can still be used and which must be discarded.

## Utilize Leftover Parts
Carrot tops can become pesto, broccoli stems can become cream soup, and potato skins can become chips. Chef creativity plays a big role here. Some restaurants even make "zero waste menu" a unique attraction sought after by environmentally conscious guests.

## Weekly Waste Data
Record waste types and volumes each week, then find patterns. This data helps determine which commodities need to be ordered less. A simple spreadsheet is enough: date, commodity, waste weight, and cause (spoiled, cutting leftover, unsold).

## Choose Suppliers with Return Guarantees
Suppliers willing to provide return guarantees help restaurants reduce risk. This also encourages suppliers to be more disciplined in QC. In the long term, relationships with quality suppliers will reduce the frequency of problems and increase supply stability.

## Conclusion
Reducing waste is not about reducing portions, but about operational discipline. With the steps above, many kitchens have cut waste by 40% and significantly increased margins. Well-managed waste also reflects kitchen professionalism in the eyes of guests and business partners.
    `,
  },
  {
    slug: 'fresh-tomatoes-for-sauce-and-salad',
    title: 'Fresh Tomatoes for Sauce and Salad: A Selection Guide',
    excerpt: 'Tomatoes for sauce are different from tomatoes for salad. Know the right types and ripeness levels.',
    category: 'Quality Guide',
    author: 'Green Fresh Team',
    date: '2025-01-25',
    readTime: 6,
    image: Tomat_10,
    stats: [
      { label: 'Storage temp', value: '10–12°C' },
      { label: 'Water content (sauce)', value: 'Low' },
      { label: 'Ideal Brix', value: '5–7°Bx' },
      { label: 'Shelf life', value: '5–7 days' },
    ],
    diagram: {
      title: 'Tomato Ripeness Map',
      steps: [
        { title: 'Green', desc: 'For pickling, stir-fry, or processing into green sauce.' },
        { title: 'Half ripe', desc: 'For salads, sandwiches, and plating.' },
        { title: 'Fully ripe', desc: 'For sauces, soups, and pasta.' },
        { title: 'Overripe', desc: 'For quick sauces or drying (sun-dried).' },
        { title: 'Spoiled', desc: 'Discard, do not mix with others.' },
      ],
    },
    content: `
Tomatoes are a versatile ingredient, but not all tomatoes are suitable for all preparations. Choosing the right tomato can make sauces thicker and salads fresher. This article discusses tomato types for sauce, for salad, ideal ripeness levels, storage methods, and characteristics of fresh quality tomatoes.

## Tomatoes for Sauce
Choose fully ripe tomatoes with thick flesh and moderate water content. Plum or roma varieties are ideal because they have few seeds. Such tomatoes produce thicker sauce without needing much additional thickener. Too high water content will make the sauce runny and require longer reduction time, which means greater energy consumption.

## Tomatoes for Salad
Choose tomatoes that are still slightly firm, bright in color, and not too watery so they don't make the salad soggy. Cherry tomatoes or young beefsteak tomatoes are often the choice for premium salads. For plating, neat tomato cuts and uniform color greatly influence the perceived quality of the dish.

## Ripeness Levels
Green tomatoes are suitable for pickling or stir-frying. Half ripe is ideal for salad. Fully ripe for sauces and soups. Recognizing ripeness levels helps the kitchen order according to need. For restaurant needs, it's better to order half-ripe tomatoes and then "ripen" them in the kitchen according to daily needs.

## Storage
Do not store tomatoes in the chiller below 10°C because it damages texture. Store at room temperature until ripe, then use. Tomatoes stored too cold become mealy and lose flavor. To slow ripening, store in a cool place (15–18°C) with good air circulation.

## Characteristics of Fresh Tomatoes
Shiny skin, not wrinkled, and weight feels solid when held. The distinctive aroma of the tomato stem also indicates fresh tomatoes. Avoid tomatoes with brown spots, cracks, or soft parts, because they are usually already starting to rot from the inside.

## Conclusion
Choosing the right tomatoes for sauce and salad is not about preference, but about the final result on the plate. By understanding types, ripeness levels, and proper storage, the kitchen can consistently produce thick sauces and fresh salads. Green Fresh Cipanas supplies Grade A red tomatoes with ripeness levels according to kitchen needs.
    `,
  },
  {
    slug: 'kale-the-rising-premium-leafy-green',
    title: 'Kale: The Rising Premium Leafy Green in Healthy Menus',
    excerpt: 'Kale is rich in fiber and antioxidants. Here is how to process and select fresh kale for premium menus.',
    category: 'Nutrition & Health',
    author: 'Green Fresh Team',
    date: '2025-01-28',
    readTime: 6,
    image: Kale_1,
    stats: [
      { label: 'Vitamin K', value: '±700 µg/100g' },
      { label: 'Vitamin C', value: '120 mg/100g' },
      { label: 'Fiber', value: '4.1 g/100g' },
      { label: 'Calories', value: '49 kcal/100g' },
    ],
    diagram: {
      title: 'From Bitter Kale to Kale Salad',
      steps: [
        { title: 'Wash & dry', desc: 'Use a salad spinner, don\'t leave wet.' },
        { title: 'Remove stems', desc: 'Thick stems are bitter, remove or use for soup.' },
        { title: 'Massage', desc: 'Olive oil + salt, rub for 1–2 minutes.' },
        { title: 'Rest 5 minutes', desc: 'Fibers soften, bitterness reduces.' },
        { title: 'Dressing', desc: 'Lemon, honey, mustard — ready to serve.' },
      ],
    },
    content: `
Kale is known as a superfood and now appears frequently on healthy restaurant and hotel menus. Its popularity rose along with increased guest awareness of healthy eating. This article discusses kale's nutritional content, how to choose, popular preparations, techniques to reduce bitterness, and storage tips for professional kitchens.

## Nutritional Content
Kale is high in vitamin K, vitamin A, and vitamin C. Its fiber and antioxidant content is also high, while calories are low. This combination makes kale often used in diet and detox menus. In 100 grams of fresh kale, vitamin K content even reaches more than 600% of daily needs, making it one of the vegetables with the highest nutrient density.

## How to Choose Fresh Kale
Choose dark green leaves, tightly curled, and stems not too thick. Avoid yellowing or holey leaves. Leaves that are too thin usually wilt faster after harvest. For restaurant needs, kale with wide and thick leaves is preferred because yield is higher after stems are removed.

## Popular Preparations
Kale chips (baked), kale salad with lemon dressing, green smoothies, and kale stir-fry with garlic. For premium menus, kale is often paired with quinoa or salmon. Kale chips can also be a healthy snack alternative sold at retail or served as an amuse-bouche in fine dining restaurants.

## Technique to Reduce Bitterness
Massage kale leaves with olive oil and salt for 1–2 minutes before processing. Bitterness reduces, texture becomes softer. This technique is often used by chefs for raw kale salads. Massage helps break down coarse fibers and releases some bitter compounds, making kale more comfortable to consume raw.

## Storage
Wrap in perforated plastic in the chiller, use within 4 days. Do not wash before storing to avoid moisture. Kale that has been separated from its stems usually wilts faster, so stems should be removed when about to be processed.

## Conclusion
Kale is a premium vegetable that offers high nutritional value and preparation flexibility. With the right massage technique, kale can become a healthy menu that is delicious and still looks premium on the plate. Premium kale from the Cipanas highlands has thick curly leaves and deep green color, suitable for classy healthy menus.
    `,
  },
  {
    slug: 'red-chili-maintaining-stable-supply',
    title: 'Red Chili: Maintaining Stable Supply When Prices Rise',
    excerpt: 'Red chili price fluctuations often disrupt kitchens. Here are strategies to keep supply stable.',
    category: 'Kitchen Management',
    author: 'Green Fresh Team',
    date: '2025-02-01',
    readTime: 7,
    image: Cabai_Merah_4,
    stats: [
      { label: 'Price fluctuation', value: '±200%' },
      { label: 'Peak price', value: 'Dec–Feb' },
      { label: 'Frozen shelf life', value: '6 months' },
      { label: 'Dried moisture', value: '<12%' },
    ],
    diagram: {
      title: 'Red Chili Price Cycle',
      steps: [
        { title: 'Jan–Feb', desc: 'Rainy season, harvest drops, prices rise.' },
        { title: 'Mar–May', desc: 'Main harvest, prices drop — time to stock.' },
        { title: 'Jun–Aug', desc: 'Stable prices, normal supply.' },
        { title: 'Sep–Nov', desc: 'Approaching year-end, prices start rising.' },
        { title: 'Dec', desc: 'Peak holiday demand, high prices.' },
      ],
    },
    content: `
Red chili is the most volatile commodity. Prices can skyrocket during the rainy season or before holidays. Kitchens without a strategy will struggle to maintain ingredient costs. This article discusses practical strategies to keep red chili supply stable, from supplier relationships to long-term storage.

## Build Long-Term Relationships with Suppliers
Suppliers with direct access to farmers can offer more stable prices than markets. Long-term relationships also facilitate negotiation when prices are high. Suppliers who know your kitchen's needs will be more proactive in informing you if there is potential for price increases or supply disruptions.

## Store Dried or Frozen Chili
When prices are low, buy more and dry or freeze for reserve. Frozen chili can still be used for stir-fry and sambal menus. Dried chili can be made into powder, while frozen chili should be stored in vacuum bags to prevent freezer burn and stay fresh for up to 6 months.

## Use Chili Powder for Certain Menus
Menus that don't highlight fresh chili can use quality chili powder. This helps reduce dependence on fresh chili when prices soar. Chili powder with moisture content below 12% can be stored for up to 1 year in airtight containers, and the taste remains consistent.

## Monitor Seasonal Patterns
Red chili prices usually rise during the rainy season (December–February) and religious holidays. Purchasing plans can be adjusted according to this pattern. By understanding seasonal cycles, kitchens can "stock up" when prices are cheap and reduce purchases when prices peak.

## Supply Contracts
For large needs, short-term supply contracts with fixed prices can help. Contracts provide volume and price certainty for a certain period. Contracts usually last 1–3 months and are suitable for catering or restaurants with large volumes that need ingredient cost certainty.

## Conclusion
Red chili supply stability is not about guessing prices, but about building systems. With the strategies above, professional kitchens can stay calm when the market fluctuates. Green Fresh Cipanas helps B2B partners keep red chili supply stable with a network of partner farmers.
    `,
  },
  {
    slug: 'restaurant-style-garlic-stir-fried-pakcoy-recipe',
    title: 'Restaurant-Style Garlic Stir-Fried Pakcoy Recipe',
    excerpt: 'A simple menu with premium taste. Garlic stir-fried pakcoy recipe perfect for hotel daily menus.',
    category: 'Recipes & Preparations',
    author: 'Green Fresh Team',
    date: '2025-02-04',
    readTime: 5,
    image: Pakcoy_10,
    stats: [
      { label: 'Cooking time', value: '5 minutes' },
      { label: 'Servings', value: '2 portions' },
      { label: 'Calories', value: '80 kcal/portion' },
      { label: 'Difficulty', value: 'Easy' },
    ],
    diagram: {
      title: '5 Steps to Perfect Stir-Fried Pakcoy',
      steps: [
        { title: 'Prep', desc: 'Wash, cut, mince garlic.' },
        { title: 'Heat wok', desc: 'High heat, oil until lightly smoking.' },
        { title: 'Sauté garlic', desc: '30 seconds, don\'t let it burn.' },
        { title: 'Add pakcoy', desc: 'Stir quickly, only 2 minutes.' },
        { title: 'Seasoning & plating', desc: 'Oyster sauce, sesame oil, serve.' },
      ],
    },
    content: `
Pakcoy is a versatile vegetable that cooks quickly. Here is a restaurant-style garlic stir-fried pakcoy recipe that can be directly applied in professional kitchens. This article discusses ingredients, how to make, chef tips, menu variations, and plating techniques for consistent and appetizing results.

## Ingredients (2 portions)
300 grams fresh pakcoy, 4 cloves minced garlic, 1 tbsp oyster sauce, ½ tsp salt, ½ tsp sugar, 1 tbsp sesame oil, and 100 ml water. These ingredients are simple and easy to find. For best results, choose pakcoy with thick stems and bright green leaves, because the texture is crispier after stir-frying.

## How to Make
Wash pakcoy and cut as desired. Heat oil, sauté garlic until fragrant. Add pakcoy and stir quickly. Add oyster sauce, salt, sugar, and water. Cook for 2 minutes, not too long to keep it crispy. Remove and serve with sesame oil. For large portions, cook in small batches so the wok temperature stays high and pakcoy doesn't become watery.

## Chef Tips
Use high heat and short cooking time to maintain bright green color and crispy texture. Do not cover the wok while cooking because steam makes pakcoy mushy. If you want to add protein, add chicken or shrimp that has been marinated first, then add pakcoy at the end.

## Menu Variations
For hotel menus, pakcoy can be added with shiitake mushrooms or chicken pieces. For vegetarian menus, replace oyster sauce with mushroom sauce. For fine dining menus, pakcoy can be blanched then stir-fried with butter and garlic, served with cream sauce as a steak side.

## Plating
Serve pakcoy on a white plate so the green color contrasts well. Add toasted sesame seeds on top for a visual touch. For restaurant plating, arrange pakcoy with stems facing inward and leaves facing outward, then pour sauce on top.

## Conclusion
Garlic stir-fried pakcoy is a simple menu that can look premium with the right technique. High heat, short time, and neat plating are the main keys. Grade A pakcoy from Cipanas has thick stems and bright green leaves, perfect for this menu.
    `,
  },
  {
    slug: 'fresh-ginger-for-drinks-and-seasoning',
    title: 'Fresh Ginger: From Kitchen Spice to Trendy Drinks',
    excerpt: 'Fresh ginger has a distinctive aroma and health benefits. Here is how to choose and process it.',
    category: 'Nutrition & Health',
    author: 'Green Fresh Team',
    date: '2025-02-07',
    readTime: 6,
    image: Jahe_1,
    stats: [
      { label: 'Gingerol', value: 'High' },
      { label: 'Shelf life', value: '3–4 weeks' },
      { label: 'Storage temp', value: 'Dry room temp' },
      { label: 'Aroma', value: 'Sharp' },
    ],
    diagram: {
      title: 'From Fresh Ginger to Signature Drink',
      steps: [
        { title: 'Choose ginger', desc: 'Shiny skin, not wrinkled, sharp aroma.' },
        { title: 'Peel', desc: 'Use a spoon to minimize wasted flesh.' },
        { title: 'Smash/slice', desc: 'Smash for drinks, slice for stir-fry.' },
        { title: 'Extract', desc: 'Boil 10 minutes or blend for juice.' },
        { title: 'Combine', desc: 'Lemon, honey, lemongrass, or oat milk.' },
      ],
    },
    content: `
Ginger is a mandatory spice in professional kitchens, as well as a healthy drink ingredient that is currently rising in popularity. Its distinctive aroma makes ginger hard to replace with other ingredients. This article discusses how to choose fresh ginger, health benefits, popular preparations, storage, and processing tips for professional kitchens.

## How to Choose Fresh Ginger
Choose ginger with shiny skin and not wrinkled. A sharp aroma when cut indicates the ginger is still fresh. The texture should be firm and not watery. Avoid ginger with signs of mold or black spots. Old ginger usually has a sharper aroma compared to young ginger, making it more suitable for drinks.

## Health Benefits
Ginger is known to relieve nausea, warm the body, and is a natural anti-inflammatory. Ginger also aids digestion, so it is often used in after-meal drinks. The gingerol content in ginger is the main active compound that provides the distinctive spicy taste and anti-inflammatory benefits.

## Popular Preparations
Ginger tea, ginger lemon honey, basic stir-fry seasoning, and meat marinade. In modern cafes, ginger is often paired with lemon, lemongrass, or honey for signature drinks. For fine dining menus, ginger can be made into foam or gel as a modern plating element.

## Storage
Store ginger in a dry place at room temperature, or freeze in sliced form for quick use. Frozen ginger retains its aroma when cooked. For long-term storage, ginger can be thinly sliced then dried, then stored in an airtight container.

## Processing Tips
Peel ginger with a spoon so not much is wasted. For drinks, smash ginger so the aroma comes out maximally. When stir-frying, add ginger at the beginning with garlic so the aroma comes out before other ingredients are added.

## Conclusion
Ginger is a versatile ingredient with high value in professional kitchens, from basic seasoning to signature drinks. With proper selection and storage, ginger can become a reliable commodity that adds value to every menu. Green Fresh Cipanas supplies fresh ginger from highland gardens with a distinctive sharp aroma.
    `,
  },
  {
    slug: 'curly-lettuce-for-burgers-and-salad',
    title: 'Curly Lettuce for Burgers and Salad: Selection Tips',
    excerpt: 'Curly lettuce is the backbone of burgers and salads. Know the characteristics of fresh quality lettuce.',
    category: 'Quality Guide',
    author: 'Green Fresh Team',
    date: '2025-02-10',
    readTime: 6,
    image: Selada_3,
    stats: [
      { label: 'Storage temp', value: '0–2°C' },
      { label: 'Shelf life', value: '3–4 days' },
      { label: 'Calories', value: '15 kcal/100g' },
      { label: 'Water content', value: '95%' },
    ],
    diagram: {
      title: 'Proper Lettuce Washing Process',
      steps: [
        { title: 'Separate leaves', desc: 'Remove one by one, discard damaged ones.' },
        { title: 'Running water wash', desc: 'Cold running water, don\'t soak too long.' },
        { title: 'Ice water soak', desc: '5 minutes to restore crispness.' },
        { title: 'Spinner', desc: 'Dry with a salad spinner.' },
        { title: 'Store', desc: 'Wrap in paper + perforated plastic, 0–2°C.' },
      ],
    },
    content: `
Curly lettuce often determines the quality of burgers and salads. Soft leaves can ruin the dining experience, while crispy leaves make the dish feel fresher. This article discusses fresh lettuce characteristics, storage, washing techniques, use for burgers and salads, and practical conclusions for professional kitchens.

## Fresh Lettuce Characteristics
Choose lettuce with bright green leaves and tightly curled. Stems should not be slimy, and there should be no brown spots on leaf edges. The weight should feel solid when held. Lettuce that is too light has usually lost moisture and will wilt quickly after use.

## Storage
Wrap with kitchen paper and perforated plastic, store in the chiller at 0–2°C. Paper helps absorb excess moisture that triggers spoilage. For professional kitchens, lettuce should be stored in ventilated containers with a paper base that is changed daily.

## Washing Technique
Wash with cold running water, then soak in ice water for 5 minutes to make leaves crispy. Dry with a salad spinner. Lettuce that is still wet will wilt quickly when stored. For best results, wash lettuce in small batches so the water stays cold and the washing process doesn't damage the leaves.

## For Burgers
Use the inner leaves which are softer. These leaves are easier to fold and don't tear easily when the burger is assembled. For premium burgers, lettuce can be "dried" with kitchen paper before assembly, so it doesn't make the burger bun soggy.

## For Salad
Cut by hand, not with a knife, so it doesn't wilt quickly. Metal knives accelerate oxidation on leaf edges. For salads served several hours later, dressing should be added when about to be served so the leaves don't wilt.

## Conclusion
Curly lettuce is a small component with a big impact on the dining experience. With proper selection, washing, and storage, lettuce can appear prime in every dish. Curly lettuce from Cipanas has thick leaves and bright green color that lasts long, suitable for premium burgers and daily salads.
    `,
  },
  {
    slug: 'dieng-potatoes-for-fries-menu',
    title: 'Dieng Potatoes for Fries Menu: Why Are They Different?',
    excerpt: 'Dieng potatoes have low water content and floury texture ideal for crispy fries.',
    category: 'Quality Guide',
    author: 'Green Fresh Team',
    date: '2025-02-13',
    readTime: 6,
    image: Kentang_2,
    stats: [
      { label: 'Water content', value: 'Low' },
      { label: 'Starch content', value: 'High' },
      { label: 'Fry temp 1', value: '160°C' },
      { label: 'Fry temp 2', value: '190°C' },
    ],
    diagram: {
      title: 'Double Frying Dieng Potatoes',
      steps: [
        { title: 'Cut', desc: '8–10 mm thickness, uniform.' },
        { title: 'Soak', desc: 'Cold water 30 minutes to remove surface starch.' },
        { title: 'Blanch', desc: '80°C water for 3 minutes, then dry.' },
        { title: 'Freeze', desc: 'Freeze 2 hours for optimal texture.' },
        { title: 'Fry 1', desc: '160°C for 3 minutes (cook inside).' },
        { title: 'Fry 2', desc: '190°C for 2 minutes (brown outside).' },
      ],
    },
    content: `
Dieng potatoes are known as one of the best potatoes for fries. There are agronomic reasons behind this, not just market claims. This article discusses why Dieng potatoes are different, how to cook perfect fries, storage, and tips from professional kitchens that have long used Dieng potatoes as their main ingredient.

## Low Water Content
Dieng potatoes grow in highlands with cold temperatures, producing lower water content. This makes fries crispier and not soggy after frying. Low water content also means frying oil doesn't spoil quickly because less water comes out of the potatoes.

## Floury Texture
High starch content gives a floury texture inside and crispy outside. This texture is what is sought for french fries and wedges. Potatoes with high starch are also easier to shape into smooth mashed potatoes, making them versatile for various menus.

## Natural Yellow Color
No coloring needed, fries from Dieng potatoes are already naturally golden yellow. This color makes plating look more premium. Natural yellow color also indicates sufficient beta-carotene content, which is good for eye and skin health.

## How to Cook Perfect Fries
Cut lengthwise and soak in cold water for 30 minutes. Blanch for 3 minutes in 80°C water. Dry and freeze for 2 hours. Fry twice: 160°C then 190°C. The double frying technique is the key to crispness. Make sure the oil is always clean and the temperature is stable, because temperature fluctuations can make fries greasy.

## Storage
Store in a dark, cool, and ventilated place. Do not refrigerate because starch turns into sugar and fries will burn quickly. Potatoes exposed to light can also turn green and produce solanine, which is harmful to consume.

## Conclusion
Dieng potatoes are the best choice for premium fries with crispy texture and natural yellow color. With the right double frying technique, results are consistent and ready to compete with major fast-food restaurants. Green Fresh Cipanas supplies Grade A Dieng potatoes with uniform size for fries needs.
    `,
  },
  {
    slug: 'green-okra-premium-fiber-rich-vegetable',
    title: 'Green Okra: A Premium Fiber-Rich Vegetable for Healthy Menus',
    excerpt: 'Green okra is rich in natural mucilage beneficial for digestion. Here is how to process it without excessive sliminess.',
    category: 'Nutrition & Health',
    author: 'Green Fresh Team',
    date: '2025-02-16',
    readTime: 6,
    image: Okra_1,
    stats: [
      { label: 'Soluble fiber', value: 'High' },
      { label: 'Calories', value: '33 kcal/100g' },
      { label: 'Vitamin C', value: '23 mg/100g' },
      { label: 'Shelf life', value: '3 days' },
    ],
    diagram: {
      title: '4 Ways to Reduce Okra Sliminess',
      steps: [
        { title: 'Roast', desc: 'Cut lengthwise, roast at 200°C for 15 minutes.' },
        { title: 'High-heat stir-fry', desc: 'Don\'t stir too often, let it caramelize.' },
        { title: 'Add acid', desc: 'Vinegar or lemon suppresses sliminess.' },
        { title: 'Blanch whole', desc: 'Boil whole, cut after half-cooked.' },
      ],
    },
    content: `
Green okra is a premium vegetable rich in fiber and often appears on healthy and international menus. Its unique shape is easy to recognize on the plate. This article discusses nutritional content, fresh okra characteristics, how to reduce sliminess, popular preparations, and storage tips for professional kitchens.

## Nutritional Content
Okra contains high soluble fiber, vitamin C, vitamin K, and antioxidants. Calories are low making it suitable for diet menus. Soluble fiber in okra helps maintain blood sugar levels and provides longer satiety, making it a popular choice for healthy menus and diabetes-friendly menus.

## Fresh Okra Characteristics
Bright green color, firm texture, and tips not blackened. Small to medium sizes are softer compared to large okra which tends to be coarsely fibrous. Okra that is too large has usually passed optimal harvest time and will be harder after cooking.

## Reducing Sliminess
Okra's natural mucilage is beneficial, but if disliked, cut lengthwise and roast. Stir-frying over high heat also reduces sliminess. Add a little vinegar or lemon to suppress sliminess. For menus that highlight okra texture, such as crispy okra, okra should be cut whole or halved lengthwise only, not cut into small pieces.

## Popular Preparations
Garlic stir-fried okra, roasted okra, okra in curry, and crispy okra. In Middle Eastern menus, okra is often cooked with tomatoes. In modern restaurants, okra is also often used as a garnish or topping for warm salads.

## Storage
Store in paper bags in the chiller, use within 3 days. Do not wash before storing. Okra that has become soft should not be stored long, because the mucilage will increase and the texture will change.

## Conclusion
Green okra is a premium vegetable that offers nutritional value and preparation flexibility. With proper processing techniques, okra can become a healthy menu that is delicious and still looks attractive on the plate. Grade A green okra from Cipanas is harvested young for the best texture.
    `,
  },
  {
    slug: 'moringa-leaves-local-superfood',
    title: 'Moringa Leaves: The Local Superfood Going Global',
    excerpt: 'Moringa leaves are nutrient-rich and easy to process. Here is how to choose and process moringa for healthy menus.',
    category: 'Nutrition & Health',
    author: 'Green Fresh Team',
    date: '2025-02-19',
    readTime: 6,
    image: Daun_Kelor_10,
    stats: [
      { label: 'Vitamin A', value: '±4x carrots' },
      { label: 'Calcium', value: '±4x milk' },
      { label: 'Protein', value: '±9x yogurt' },
      { label: 'Iron', value: 'High' },
    ],
    diagram: {
      title: 'Moringa: from Garden to Menu',
      steps: [
        { title: 'Morning harvest', desc: 'Young leaves picked before the sun gets harsh.' },
        { title: 'Separate leaves', desc: 'From stems, wash under running water.' },
        { title: 'Quick cook', desc: '2–3 minutes, don\'t overcook.' },
        { title: 'Drying alternative', desc: 'Dry at <50°C, make into powder.' },
        { title: 'Store', desc: 'Perforated plastic, 2–3 days in chiller.' },
      ],
    },
    content: `
Moringa leaves are called a superfood because of their extraordinary nutritional content. This plant grows easily in Indonesia, but its benefits are recognized worldwide. This article discusses nutritional content, fresh moringa characteristics, popular preparations, processing tips, and storage for professional kitchens.

## Nutritional Content
Moringa leaves are high in vitamin A, vitamin C, calcium, and iron. Their plant-based protein content is also quite high compared to other leafy vegetables. Antioxidants help protect cells from damage. In powder form, moringa is often used as a natural supplement because of its high nutrient density.

## Fresh Moringa Characteristics
Small bright green leaves, stems easily broken, and no yellowing leaves. The distinctive fresh aroma indicates freshly harvested moringa. Moringa leaves that have yellowed have usually lost most of their vitamin content and are not suitable for premium menus.

## Popular Preparations
Moringa clear soup, moringa stir-fry, crispy moringa, and green smoothies. Moringa leaves can also be dried and made into powder for food mixes. In healthy cafes, moringa is often used as the main ingredient for smoothie bowls or energy bars.

## Processing Tips
Cook moringa briefly (2–3 minutes) to preserve nutrition and color. Young leaves are softer and less bitter. Avoid cooking too long because the leaves will break down. For soup, add moringa at the end of the cooking process so the texture stays soft and the color stays bright green.

## Storage
Store in perforated plastic in the chiller, use within 2–3 days. Can also be dried for reserve. Drying should be done at temperatures below 50°C to preserve vitamin content, then stored in an airtight container.

## Conclusion
Moringa leaves are a local superfood with high value and easy to process. With proper processing, moringa can become a healthy menu that is delicious and nutritious for all groups. Green Fresh Cipanas supplies fresh moringa leaves from partner gardens in the highlands.
    `,
  },
  {
    slug: 'long-beans-economical-daily-menu',
    title: 'Long Beans: Economical Daily Menu with High Nutrition',
    excerpt: 'Long beans are cheap, easy to process, and rich in fiber. Perfect for daily catering and restaurant menus.',
    category: 'Recipes & Preparations',
    author: 'Green Fresh Team',
    date: '2025-02-22',
    readTime: 5,
    image: Kacang_Panjang_10,
    stats: [
      { label: 'Calories', value: '47 kcal/100g' },
      { label: 'Fiber', value: '2.7 g/100g' },
      { label: 'Cooking time', value: '3–5 minutes' },
      { label: 'Yield', value: '90%' },
    ],
    diagram: {
      title: 'Long Bean Flow in Catering',
      steps: [
        { title: 'Receive', desc: 'Check bright green color & crispy texture.' },
        { title: 'Wash', desc: 'Running water, cut ends.' },
        { title: 'Cut', desc: '4–5 cm length, uniform for plating.' },
        { title: 'Cook', desc: 'High heat, 3–5 minutes, don\'t overcook.' },
        { title: 'Serve', desc: 'Immediately, don\'t leave long in bain-marie.' },
      ],
    },
    content: `
Long beans are a staple vegetable in Indonesian kitchens. The price is friendly, nutrition is high, and they are easy to process. No wonder this commodity is always on daily catering menus. This article discusses nutritional content, fresh long bean characteristics, popular preparations, cooking tips, and proper storage.

## Nutritional Content
Long beans are high in fiber, vitamin A, vitamin C, vitamin K, and folate. Their plant-based protein content is also sufficient for simple vegetarian menus. With a relatively low price, long beans are one of the most efficient vegetables for meeting daily nutritional needs in large quantities.

## Fresh Long Bean Characteristics
Bright green color, crispy texture when snapped, no brown spots, and uniform size. Long beans that are soft have usually been stored long. For catering, choose long beans that are not too old so the texture stays tender after cooking.

## Popular Preparations
Stir-fried long beans with tempeh, long bean lodeh, pecel, and crispy long beans. For catering menus, stir-fried long beans with tempeh is an economical choice loved by many. Long beans can also be used as omelet filling or mixed into capcay vegetables.

## Cooking Tips
Cut short and cook quickly over high heat to keep them crispy. Don't overcook so the color stays green. Adding a little baking soda when boiling can help maintain color. For mass catering, cook in small batches so the wok temperature stays high and results are consistent.

## Storage
Store in perforated plastic bags in the chiller, use within 3–4 days. Long beans that have been cut should be cooked immediately, because the cut surface quickly loses moisture and becomes soft.

## Conclusion
Long beans are an economical vegetable with high nutrition suitable for daily catering and restaurant menus. With proper cooking techniques, long beans can look attractive and stay crispy on the plate. Grade A long beans from Cipanas are harvested young for optimal crispy texture.
    `,
  },
  {
    slug: 'sweet-corn-for-hotel-breakfast-menu',
    title: 'Sweet Corn for Hotel Breakfast Menus',
    excerpt: 'Fresh sweet corn has a naturally sweet taste and tender texture. Perfect for buffet breakfast menus.',
    category: 'Recipes & Preparations',
    author: 'Green Fresh Team',
    date: '2025-02-25',
    readTime: 5,
    image: Jagung_1,
    stats: [
      { label: 'Natural sugar', value: '6 g/100g' },
      { label: 'Boiling time', value: '5–7 minutes' },
      { label: 'Calories', value: '86 kcal/100g' },
      { label: 'Shelf life', value: '2–3 days' },
    ],
    diagram: {
      title: 'From Husk to Buffet Plate',
      steps: [
        { title: 'Select', desc: 'Green husk, moist silk, plump kernels.' },
        { title: 'Peel', desc: 'Leave some husk for boiling.' },
        { title: 'Boil', desc: 'Water + sugar + salt, 5–7 minutes.' },
        { title: 'Cut', desc: 'Cut 3–4 cm for buffet.' },
        { title: 'Serve', desc: 'With butter, herbs, or cheese sauce.' },
      ],
    },
    content: `
Sweet corn is a versatile commodity for hotel breakfast menus, from buffet to à la carte. Its naturally sweet taste is loved by almost all guests. This article discusses fresh sweet corn characteristics, popular breakfast preparations, cooking tips, storage, and added value for hotels.

## Fresh Sweet Corn Characteristics
Fresh green husk, corn silk still moist, bright yellow and plump kernels, and no wrinkled kernels. Corn stored too long will lose its sweet taste. For hotels, corn should be selected with uniform cobs so plating looks neat.

## Popular Breakfast Preparations
Boiled corn, grilled corn, corn with milk and cheese, creamy corn soup, and corn pancakes. For buffets, boiled corn cut into small pieces is easy to serve and loved by children. For à la carte, sweet corn can be used as a topping for omelets, salads, or premium chicken porridge.

## Cooking Tips
Boil corn with a little sugar and salt for 5–7 minutes for maximum sweetness. Don't overcook so the kernels don't become hard. After cooking, immediately remove and drain. For grilled corn, brush with butter and grill briefly so the smoky aroma comes out.

## Storage
Store with husk in the chiller, use within 2–3 days. Corn quickly loses its sweet taste after harvest because sugar turns into starch. For longer storage, corn can be blanched and then frozen, although the texture will change slightly.

## Added Value for Hotels
Sweet corn can be a signature breakfast menu that differentiates the hotel from competitors. Serving with butter and herbs gives a premium impression. For buffets, sweet corn can also be served as part of a live cooking station, where guests can choose their own toppings.

## Conclusion
Sweet corn is a versatile commodity suitable for hotel breakfast menus, from buffet to à la carte. With proper selection and processing, sweet corn can become a menu loved by all groups. Green Fresh Cipanas supplies fresh sweet corn daily from highland gardens.
    `,
  },
  {
    slug: 'green-spinach-daily-supply-for-professional-kitchens',
    title: 'Green Spinach: Maintaining Daily Supply for Professional Kitchens',
    excerpt: 'Spinach wilts quickly, but is the most frequently ordered. Here is how to keep daily supply fresh.',
    category: 'Kitchen Management',
    author: 'Green Fresh Team',
    date: '2025-02-28',
    readTime: 6,
    image: Bayam_Hijau_6,
    stats: [
      { label: 'Cleaned yield', value: '70%' },
      { label: 'Shelf life', value: '1–2 days' },
      { label: 'Storage temp', value: '0–2°C' },
      { label: 'Ideal buffer', value: '10%' },
    ],
    diagram: {
      title: 'Daily Spinach Cycle',
      steps: [
        { title: 'Morning order', desc: 'Small quantity, same-day delivery.' },
        { title: 'Receive', desc: 'Check temperature & leaf condition on arrival.' },
        { title: 'Store', desc: 'Chiller 0–2°C, perforated plastic.' },
        { title: 'Use', desc: 'Within 24–48 hours, FIFO mandatory.' },
        { title: 'Buffer', desc: 'Prepare 10% for order spikes.' },
      ],
    },
    content: `
Green spinach is the most frequently ordered vegetable in professional kitchens, but also the fastest to wilt. Without proper management, spinach can spoil within hours. This article discusses fresh spinach characteristics, supply challenges, supply strategies, popular preparations, and cooking tips for professional kitchens.

## Fresh Spinach Characteristics
Bright green and upright leaves, stems not soft, no yellowing leaves, and roots still fresh if present. Wilted spinach usually changes to a darker color and the stems become limp. For hotel kitchens, spinach with small leaves and thin stems is usually preferred because the texture is softer after cooking.

## Supply Challenges
Spinach shrinks up to 30% after cleaning and wilts quickly at room temperature. This makes stock planning critical. A small mistake in storage can result in waste. For large catering, a 1 kg mistake can mean 10 portions of menu cannot be served.

## Supply Strategy
Order daily in small quantities. Receive in chilled condition. Store in the chiller at 0–2°C with perforated plastic. Use within 24–48 hours. Prepare a 10% buffer for order spikes. For large kitchens, create a spinach receiving schedule in the morning so it can be directly used for the lunch menu.

## Popular Preparations
Spinach clear soup, garlic stir-fried spinach, creamy spinach, and spinach soup. Spinach can also be made into green smoothies for healthy menus. In modern cafes, spinach is often used as the main ingredient for green juice or smoothie bowls rich in nutrients.

## Cooking Tips
Cook spinach briefly (2–3 minutes) to preserve color and nutrition. Don't cover the pot when cooking so the color stays green. For soup, add spinach at the end of the cooking process so the texture stays tender and doesn't break down.

## Conclusion
Green spinach is an important commodity with unique supply challenges. With the right supply strategy, professional kitchens can maintain spinach quality all the way to the guest's plate. Green Fresh Cipanas delivers green spinach daily from partner gardens, ensuring maximum freshness.
    `,
  },
  {
    slug: 'chayote-low-calorie-menu',
    title: 'Chayote: A Low-Calorie Menu That Is Budget-Friendly',
    excerpt: 'Chayote is cheap, low in calories, and easy to process. Perfect for diet menus and mass catering.',
    category: 'Nutrition & Health',
    author: 'Green Fresh Team',
    date: '2025-03-03',
    readTime: 5,
    image: Labu_Siam_4,
    stats: [
      { label: 'Calories', value: '19 kcal/100g' },
      { label: 'Fiber', value: '1.7 g/100g' },
      { label: 'Water', value: '94%' },
      { label: 'Shelf life', value: '7 days' },
    ],
    diagram: {
      title: 'From Chayote to Diet Menu',
      steps: [
        { title: 'Peel', desc: 'Remove sap by soaking in salt water.' },
        { title: 'Cut', desc: 'According to menu: sticks, cubes, or shredded.' },
        { title: 'Soak', desc: 'Salt water 10 minutes to reduce sap.' },
        { title: 'Cook', desc: 'Stir-fry or lodeh, don\'t overcook.' },
        { title: 'Serve', desc: 'As a substitute for rice or potatoes.' },
      ],
    },
    content: `
Chayote is a staple vegetable for low-calorie menus. The price is friendly and easy to process, making it suitable for mass catering and restaurant diet menus. This article discusses nutritional content, fresh chayote characteristics, popular preparations, processing tips, and proper storage.

## Nutritional Content
Chayote is low in calories, high in fiber, and contains vitamin C and potassium. Its water content is high so it provides a feeling of fullness without many calories. For diet menus, chayote is often used as a substitute for potatoes or rice because of its very low calories while still providing volume on the plate.

## Fresh Chayote Characteristics
Bright light green skin, firm texture, not soft, no brown spots, and uniform size. Chayote that is too old has coarse fibers and less sweet taste. For catering, choose chayote with uniform size so the peeling and cutting process is more efficient.

## Popular Preparations
Stir-fried chayote, chayote lodeh, crispy chayote, and stuffed chayote. For diet menus, chayote is often used as a substitute for potatoes or rice. Chayote can also be used as the main ingredient for "vegetable rice" menus that are low in carbohydrates and high in fiber.

## Processing Tips
Peel and cut, then soak in salt water briefly to reduce sap. Cook until tender but not mushy. Adding a little acid (tomato or lime) helps reduce sap. For stuffed chayote, choose young chayote so the texture is tender when baked.

## Storage
Store in a cool and dry place. Chayote lasts up to 1 week at room temperature. For longer storage, chayote can be stored in the chiller, although the texture will change slightly. Avoid storing chayote in damp places because it molds easily.

## Conclusion
Chayote is a low-calorie vegetable that is budget-friendly and easy to process. With proper processing, chayote can become a diet menu that is delicious and filling. Grade A chayote from Cipanas is harvested young for tender texture and natural sweet taste.
    `,
  },
];
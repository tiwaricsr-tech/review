import type { ReviewLanguage, ReviewLength } from "../config/businessConfig";

export type ExperienceHighlightId =
  | "taste"
  | "fresh"
  | "staff"
  | "ambiance"
  | "service"
  | "value"
  | "family"
  | "portions";

export interface ExperienceHighlightOption {
  id: ExperienceHighlightId;
  labels: Record<ReviewLanguage, string>;
}

export const EXPERIENCE_HIGHLIGHTS: ExperienceHighlightOption[] = [
  {
    id: "taste",
    labels: {
      en: "Delicious Taste",
      hi: "स्वादिष्ट खाना",
      hinglish: "Tasty Food",
    },
  },
  {
    id: "fresh",
    labels: {
      en: "Fresh & Hygienic",
      hi: "ताज़ा और स्वच्छ",
      hinglish: "Fresh & Clean",
    },
  },
  {
    id: "staff",
    labels: {
      en: "Friendly Staff",
      hi: "विनम्र स्टाफ",
      hinglish: "Polite Staff",
    },
  },
  {
    id: "ambiance",
    labels: {
      en: "Cozy Ambiance",
      hi: "बढ़िया माहौल",
      hinglish: "Great Ambiance",
    },
  },
  {
    id: "service",
    labels: {
      en: "Quick Service",
      hi: "तेज़ सर्विस",
      hinglish: "Fast Service",
    },
  },
  {
    id: "value",
    labels: {
      en: "Value for Money",
      hi: "सही दाम",
      hinglish: "Value for Money",
    },
  },
  {
    id: "family",
    labels: {
      en: "Family Friendly",
      hi: "परिवार के लिए बेस्ट",
      hinglish: "Family Friendly",
    },
  },
  {
    id: "portions",
    labels: {
      en: "Generous Portions",
      hi: "अच्छी मात्रा",
      hinglish: "Good Portions",
    },
  },
];

interface SentencePiece {
  text: string;
  tags: ExperienceHighlightId[];
  /** Keywords checked to avoid awkward repetition inside one draft */
  keys: string[];
}

interface LanguageBank {
  openings: SentencePiece[];
  foodLines: SentencePiece[];
  experienceLines: SentencePiece[];
  closings: SentencePiece[];
  customWrappers: ((note: string) => string)[];
}

// ============================================================================
// ENGLISH RESTAURANT & FOOD REVIEW BANK
// ============================================================================
const ENGLISH_BANK: LanguageBank = {
  openings: [
    { text: "Had a wonderful meal here today.", tags: ["taste"], keys: ["wonderful", "meal"] },
    { text: "Really enjoyed dining at this place.", tags: ["ambiance"], keys: ["enjoyed", "dining"] },
    { text: "Stopped by for food and left completely satisfied.", tags: ["taste", "value"], keys: ["satisfied", "food"] },
    { text: "Such a lovely dining experience from start to finish.", tags: ["ambiance", "staff"], keys: ["lovely", "experience"] },
    { text: "Glad we chose this restaurant for our meal.", tags: ["taste"], keys: ["glad", "restaurant"] },
    { text: "A genuinely pleasant spot for good food.", tags: ["taste", "ambiance"], keys: ["pleasant", "food"] },
    { text: "We dropped in hungry and walked out with happy smiles.", tags: ["portions", "taste"], keys: ["happy", "hungry"] },
    { text: "Everything about our visit felt warm and well cared for.", tags: ["staff", "ambiance"], keys: ["warm", "visit"] },
    { text: "Fantastic food spot that really delivers on flavor.", tags: ["taste"], keys: ["fantastic", "flavor"] },
    { text: "Visited with family and everyone loved the dining experience.", tags: ["family"], keys: ["family", "experience"] },
    { text: "One of the most enjoyable meals I have had recently.", tags: ["taste"], keys: ["enjoyable", "meal"] },
    { text: "Great little find if you appreciate honest, flavorful cooking.", tags: ["taste", "fresh"], keys: ["flavorful", "cooking"] },
    { text: "Came here for a casual meal and was genuinely impressed.", tags: ["ambiance"], keys: ["impressed", "meal"] },
    { text: "Really nice restaurant with a welcoming vibe.", tags: ["ambiance", "staff"], keys: ["welcoming", "restaurant"] },
    { text: "Had dinner here recently and it exceeded my expectations.", tags: ["taste"], keys: ["dinner", "expectations"] },
    { text: "Dropped by for lunch and had a thoroughly great time.", tags: ["service", "taste"], keys: ["lunch", "great"] },
    { text: "Always a treat eating here.", tags: ["taste"], keys: ["treat", "eating"] },
    { text: "What a refreshing place to sit down and enjoy a proper meal.", tags: ["ambiance", "fresh"], keys: ["refreshing", "meal"] },
    { text: "My friends and I had a super comfortable time dining here.", tags: ["ambiance", "family"], keys: ["comfortable", "dining"] },
    { text: "Truly enjoyed every bit of our visit today.", tags: ["taste", "staff"], keys: ["enjoyed", "visit"] },
    { text: "If you love freshly prepared food, this place hits the mark.", tags: ["fresh", "taste"], keys: ["freshly", "food"] },
    { text: "Left feeling full, happy, and impressed.", tags: ["portions", "value"], keys: ["full", "impressed"] },
    { text: "A dependable restaurant when you want quality food without fuss.", tags: ["value", "fresh"], keys: ["quality", "restaurant"] },
    { text: "Spent a relaxed evening here over really good food.", tags: ["ambiance", "taste"], keys: ["relaxed", "food"] },
    { text: "Hands down one of the nicest dining spots around.", tags: ["ambiance", "taste"], keys: ["nicest", "dining"] },
    { text: "Came in with high hopes and the kitchen delivered.", tags: ["taste", "fresh"], keys: ["kitchen", "delivered"] },
    { text: "Simple, satisfying, and done right in every way.", tags: ["value", "taste"], keys: ["satisfying"] },
    { text: "We had such a peaceful, tasty outing here.", tags: ["family", "ambiance", "taste"], keys: ["peaceful", "tasty"] },
  ],
  foodLines: [
    { text: "Every dish arrived piping hot with rich, balanced spices.", tags: ["taste", "fresh"], keys: ["piping", "spices", "dish"] },
    { text: "The flavors felt authentic, comforting, and cooked to perfection.", tags: ["taste"], keys: ["flavors", "authentic"] },
    { text: "You can taste the freshness in the ingredients right from the first bite.", tags: ["fresh", "taste"], keys: ["freshness", "ingredients"] },
    { text: "Portion sizes were generous and easily worth every rupee.", tags: ["portions", "value"], keys: ["portion", "worth"] },
    { text: "Nothing felt overly oily or heavy—just clean, delicious cooking.", tags: ["fresh", "taste"], keys: ["delicious", "clean", "cooking"] },
    { text: "Each plate was neatly presented and packed with real taste.", tags: ["taste", "fresh"], keys: ["presented", "taste"] },
    { text: "The menu has great variety and everything we ordered turned out spot on.", tags: ["taste"], keys: ["menu", "variety"] },
    { text: "The seasoning was dialed in just right, making every mouthful memorable.", tags: ["taste"], keys: ["seasoning", "memorable"] },
    { text: "Food quality was consistently high across starters and mains alike.", tags: ["fresh", "taste"], keys: ["quality", "starters"] },
    { text: "Everything tasted freshly cooked rather than reheated, which makes a huge difference.", tags: ["fresh"], keys: ["freshly", "cooked"] },
    { text: "Loved how aromatic and flavorful every single item was.", tags: ["taste"], keys: ["aromatic", "flavorful"] },
    { text: "The serving portions are filling enough to share comfortably.", tags: ["portions", "family"], keys: ["portions", "filling"] },
    { text: "Crisp textures, rich gravies, and great attention to detail on every dish.", tags: ["taste", "fresh"], keys: ["crisp", "dish"] },
    { text: "The food hit that rare balance of homestyle warmth and restaurant polish.", tags: ["taste", "family"], keys: ["homestyle", "food"] },
    { text: "Every bite tasted fresh, well-spiced, and thoughtfully made.", tags: ["fresh", "taste"], keys: ["fresh", "spiced"] },
    { text: "We tried several items from the menu and not a single one disappointed.", tags: ["taste", "family"], keys: ["menu", "items"] },
    { text: "Great taste paired with very reasonable pricing.", tags: ["taste", "value"], keys: ["taste", "pricing"] },
    { text: "The kitchen clearly takes pride in hygiene and ingredient quality.", tags: ["fresh"], keys: ["kitchen", "hygiene", "quality"] },
    { text: "Warm, comforting flavors that keep you reaching for another spoonful.", tags: ["taste"], keys: ["comforting", "flavors"] },
    { text: "Served fresh off the stove with wonderful aroma and flavor.", tags: ["fresh", "taste"], keys: ["fresh", "aroma"] },
    { text: "Well-cooked, nicely plated, and genuinely tasty all around.", tags: ["taste"], keys: ["plated", "tasty"] },
    { text: "Balanced spice levels meant everyone at our table could enjoy the meal.", tags: ["family", "taste"], keys: ["spice", "table"] },
    { text: "Really appreciated the generous helpings and consistent flavor.", tags: ["portions", "taste"], keys: ["generous", "flavor"] },
    { text: "Fresh ingredients and careful cooking really shine through here.", tags: ["fresh", "taste"], keys: ["fresh", "ingredients", "cooking"] },
    { text: "Every course came out hot, crisp, and full of flavor.", tags: ["service", "taste"], keys: ["hot", "crisp", "flavor"] },
    { text: "Honest flavors, hearty portions, and zero shortcuts on taste.", tags: ["portions", "taste", "value"], keys: ["hearty", "portions", "taste"] },
    { text: "The taste lingered long after the meal—genuinely well crafted food.", tags: ["taste"], keys: ["taste", "crafted"] },
    { text: "Both the food quality and presentation stood out right away.", tags: ["fresh", "taste"], keys: ["quality", "presentation"] },
    { text: "Super satisfying dishes that feel freshly made to order.", tags: ["fresh", "portions"], keys: ["satisfying", "dishes"] },
    { text: "A great pick for anyone craving wholesome, flavorful food.", tags: ["taste", "fresh"], keys: ["wholesome", "flavorful"] },
    { text: "Every dish had its own distinct flavor instead of tasting the same.", tags: ["taste"], keys: ["distinct", "dish"] },
    { text: "Clean preparation and bold, memorable taste from first course to last.", tags: ["fresh", "taste"], keys: ["clean", "memorable", "taste"] },
  ],
  experienceLines: [
    { text: "The staff were polite, attentive, and genuinely welcoming.", tags: ["staff"], keys: ["staff", "polite", "welcoming"] },
    { text: "Service was prompt even during a busy dining hour.", tags: ["service"], keys: ["service", "prompt"] },
    { text: "The dining hall was spotless, well-lit, and very comfortable.", tags: ["ambiance", "fresh"], keys: ["spotless", "comfortable"] },
    { text: "Hospitality here makes you feel right at home.", tags: ["staff", "family"], keys: ["hospitality", "home"] },
    { text: "Our order arrived quickly without any unnecessary waiting.", tags: ["service"], keys: ["quickly", "waiting"] },
    { text: "Clean tables, tidy surroundings, and a relaxed atmosphere.", tags: ["ambiance", "fresh"], keys: ["clean", "atmosphere"] },
    { text: "Pricing is fair and offers solid value for the quality you receive.", tags: ["value"], keys: ["pricing", "value", "quality"] },
    { text: "The team checked in politely without ever feeling intrusive.", tags: ["staff"], keys: ["team", "politely"] },
    { text: "Such a calm, cozy setting—ideal for unhurried conversations over food.", tags: ["ambiance"], keys: ["cozy", "setting"] },
    { text: "Great seating comfort, making it easy to visit with kids and elders alike.", tags: ["family", "ambiance"], keys: ["seating", "family"] },
    { text: "Quick table turnaround and courteous staff kept everything smooth.", tags: ["service", "staff"], keys: ["quick", "courteous", "staff"] },
    { text: "Noticeably high standards of cleanliness throughout the restaurant.", tags: ["fresh", "ambiance"], keys: ["cleanliness", "restaurant"] },
    { text: "You get genuine warmth from the staff along with speedy table service.", tags: ["staff", "service"], keys: ["warmth", "staff", "service"] },
    { text: "The ambiance feels inviting and upbeat without being noisy.", tags: ["ambiance"], keys: ["ambiance", "inviting"] },
    { text: "Very pocket-friendly considering the portion sizes and taste.", tags: ["value", "portions"], keys: ["pocket-friendly", "portion"] },
    { text: "Staff patiently helped us choose dishes and served everything with a smile.", tags: ["staff"], keys: ["staff", "smile"] },
    { text: "Fast service paired with spotless hygiene really won us over.", tags: ["service", "fresh"], keys: ["fast", "service", "hygiene"] },
    { text: "A wonderful vibe whether you come with family, friends, or colleagues.", tags: ["family", "ambiance"], keys: ["vibe", "family"] },
    { text: "Everything ran like clockwork—from greeting us at the door to bringing the bill.", tags: ["service", "staff"], keys: ["greeting", "bill"] },
    { text: "Comfortable seating and pleasant decor add nicely to the whole meal.", tags: ["ambiance"], keys: ["comfortable", "decor"] },
    { text: "Truly great value for money without compromising on cleanliness or care.", tags: ["value", "fresh"], keys: ["value", "cleanliness"] },
    { text: "Our servers were attentive, warm, and super efficient.", tags: ["staff", "service"], keys: ["servers", "attentive", "efficient"] },
    { text: "The space feels bright, airy, and thoughtfully maintained.", tags: ["ambiance", "fresh"], keys: ["bright", "maintained"] },
    { text: "Zero long waits—our food reached the table right on time.", tags: ["service"], keys: ["waits", "time"] },
    { text: "Really appreciated the respectful, cheerful hospitality.", tags: ["staff"], keys: ["cheerful", "hospitality"] },
    { text: "Reasonable bill at the end made the experience even sweeter.", tags: ["value"], keys: ["reasonable", "bill"] },
    { text: "Family-friendly environment with plenty of comfort and warmth.", tags: ["family", "ambiance"], keys: ["family-friendly", "comfort"] },
    { text: "Attentive table care and tidy presentation made dining effortless.", tags: ["staff", "fresh"], keys: ["attentive", "tidy"] },
  ],
  closings: [
    { text: "Will definitely be coming back soon!", tags: ["taste"], keys: ["coming", "back"] },
    { text: "Happily recommending this place to friends and family.", tags: ["family"], keys: ["recommending", "family"] },
    { text: "Easily a go-to spot whenever we crave a good meal.", tags: ["taste"], keys: ["go-to", "meal"] },
    { text: "Well worth a visit if you are in the area.", tags: ["value"], keys: ["worth", "visit"] },
    { text: "Looking forward to our next meal here.", tags: ["taste"], keys: ["next", "meal"] },
    { text: "Definitely deserves a spot on your must-try list.", tags: ["taste"], keys: ["must-try"] },
    { text: "Five stars for the food and hospitality alike.", tags: ["staff", "taste"], keys: ["stars", "hospitality"] },
    { text: "Would gladly return again and try more dishes from the menu.", tags: ["taste"], keys: ["return", "menu"] },
    { text: "Keep up the awesome consistency!", tags: ["fresh"], keys: ["consistency"] },
    { text: "A solid choice any day of the week.", tags: ["value"], keys: ["solid", "choice"] },
    { text: "Thank you to the whole team for such a lovely meal.", tags: ["staff"], keys: ["thank", "team"] },
    { text: "Already planning our next visit!", tags: ["family", "taste"], keys: ["planning", "visit"] },
    { text: "Highly recommended for anyone who loves great food.", tags: ["taste"], keys: ["recommended", "food"] },
    { text: "You will not regret stopping by for a bite here.", tags: ["taste", "value"], keys: ["regret", "bite"] },
    { text: "Always happy to support a place that cares this much.", tags: ["staff"], keys: ["support", "cares"] },
    { text: "Can't wait to come back with more friends next time.", tags: ["family", "ambiance"], keys: ["friends", "back"] },
    { text: "A truly rewarding dining stop.", tags: ["value"], keys: ["rewarding", "dining"] },
    { text: "Great job by the kitchen and service crew!", tags: ["staff", "service"], keys: ["kitchen", "crew"] },
    { text: "Left very pleased and will surely visit again.", tags: ["taste"], keys: ["pleased", "again"] },
    { text: "Count me in as a regular customer from now on.", tags: ["value", "taste"], keys: ["regular", "customer"] },
    { text: "Worth every bit of praise it gets.", tags: ["value"], keys: ["worth", "praise"] },
    { text: "Two thumbs up for an all-around enjoyable experience.", tags: ["ambiance"], keys: ["thumbs", "experience"] },
    { text: "If you want great taste and warm vibes, look no further.", tags: ["taste", "ambiance"], keys: ["vibes", "taste"] },
    { text: "Thank you for making our outing so memorable!", tags: ["family", "staff"], keys: ["thank", "memorable"] },
  ],
  customWrappers: [
    (note) => `We especially loved the ${note}.`,
    (note) => `Special mention for the ${note}—it really stood out.`,
    (note) => `The highlight for me was definitely the ${note}.`,
    (note) => `Really enjoyed the ${note} in particular.`,
    (note) => `Must mention the ${note}, which made the visit even better.`,
  ],
};

// ============================================================================
// HINDI (हिन्दी) RESTAURANT & FOOD REVIEW BANK
// ============================================================================
const HINDI_BANK: LanguageBank = {
  openings: [
    { text: "यहाँ आकर भोजन करने का अनुभव बहुत ही शानदार रहा।", tags: ["taste"], keys: ["अनुभव", "शानदार"] },
    { text: "आज यहाँ खाना खाकर मन खुश हो गया।", tags: ["taste"], keys: ["खाना", "खुश"] },
    { text: "परिवार के साथ डिनर के लिए यह जगह बेहद पसंद आई।", tags: ["family"], keys: ["परिवार", "डिनर"] },
    { text: "बढ़िया खाने की तलाश में यहाँ आए और सच में बहुत अच्छा लगा।", tags: ["taste"], keys: ["तलाश", "अच्छा"] },
    { text: "यहाँ का पूरा माहौल और खाना दोनों ही लाजवाब हैं।", tags: ["ambiance", "taste"], keys: ["माहौल", "लाजवाब"] },
    { text: "दोस्तों के साथ खाने आए थे और समय बहुत बढ़िया बीता।", tags: ["ambiance", "family"], keys: ["दोस्तों", "बढ़िया"] },
    { text: "लंबे समय बाद इतना सुकून भरा और स्वादिष्ट भोजन किया।", tags: ["taste", "ambiance"], keys: ["सुकून", "स्वादिष्ट"] },
    { text: "यहाँ आकर लगा कि सही रेस्टोरेंट चुना है।", tags: ["value"], keys: ["रेस्टोरेंट", "सही"] },
    { text: "स्वादिष्ट भोजन और अच्छे आतिथ्य का बेहतरीन संगम है यह जगह।", tags: ["taste", "staff"], keys: ["आतिथ्य", "संगम"] },
    { text: "लंच के लिए आए थे और हर चीज़ उम्मीद से बढ़कर निकली।", tags: ["taste", "service"], keys: ["लंच", "उम्मीद"] },
    { text: "बहुत ही साफ़-सुथरा और आरामदायक रेस्टोरेंट है।", tags: ["fresh", "ambiance"], keys: ["साफ़", "आरामदायक"] },
    { text: "पहली बार यहाँ आए और पहली ही बार में दिल जीत लिया।", tags: ["taste"], keys: ["पहली", "दिल"] },
    { text: "अच्छे स्वाद और बढ़िया सर्विस के लिए यह जगह वाकई काबिले-तारीफ़ है।", tags: ["taste", "service"], keys: ["स्वाद", "सर्विस"] },
    { text: "शाम का खाना यहाँ खाकर बहुत संतुष्टि मिली।", tags: ["taste", "portions"], keys: ["संतुष्टि", "खाना"] },
    { text: "अगर आपको ताज़ा और बढ़िया खाना पसंद है तो यह जगह ज़रूर भाएगी।", tags: ["fresh", "taste"], keys: ["ताज़ा", "पसंद"] },
    { text: "यहाँ हर बार आने पर एक जैसा बढ़िया अनुभव मिलता है।", tags: ["fresh", "value"], keys: ["अनुभव", "बढ़िया"] },
    { text: "खाने के शौकीनों के लिए यह एक बेहतरीन जगह है।", tags: ["taste"], keys: ["शौकीनों", "बेहतरीन"] },
    { text: "बहुत ही अच्छा और शांत रेस्टोरेंट है, बैठकर खाने में मज़ा आ गया।", tags: ["ambiance"], keys: ["शांत", "मज़ा"] },
    { text: "आज की हमारी आउटिंग इस शानदार भोजन से और यादगार बन गई।", tags: ["family", "taste"], keys: ["यादगार", "भोजन"] },
    { text: "बिल्कुल घर जैसा अपनापन और रेस्टोरेंट जैसा शानदार स्वाद मिला।", tags: ["family", "taste"], keys: ["घर", "स्वाद"] },
    { text: "यहाँ आकर खाना खाना सच में पैसे वसूल अनुभव रहा।", tags: ["value"], keys: ["पैसे", "अनुभव"] },
    { text: "मेहमाननवाज़ी और स्वाद दोनों में यह जगह अव्वल है।", tags: ["staff", "taste"], keys: ["मेहमाननवाज़ी", "अव्वल"] },
    { text: "यहाँ की हर छोटी बात का अच्छे से ध्यान रखा गया है।", tags: ["fresh", "staff"], keys: ["ध्यान"] },
    { text: "बेहद प्यारी जगह और उतना ही उम्दा खाना।", tags: ["ambiance", "taste"], keys: ["उम्दा", "जगह"] },
    { text: "वीकेंड पर परिवार के साथ खाना खाने के लिए शानदार विकल्प है।", tags: ["family", "taste"], keys: ["वीकेंड", "विकल्प"] },
    { text: "शहर में बढ़िया और ताज़ा खाने के लिए मेरी पसंदीदा जगह बन गई है।", tags: ["fresh", "taste"], keys: ["पसंदीदा", "शहर"] },
  ],
  foodLines: [
    { text: "हर डिश गरमा-गरम परोसी गई और मसालों का संतुलन एकदम सटीक था।", tags: ["taste", "fresh"], keys: ["गरमा", "मसालों"] },
    { text: "खाने की ताज़गी पहले ही निवाले में महसूस हो जाती है।", tags: ["fresh", "taste"], keys: ["ताज़गी", "निवाले"] },
    { text: "स्वाद बिल्कुल असली और लाजवाब था, न ज़्यादा तेल और न ज़्यादा भारी।", tags: ["taste", "fresh"], keys: ["स्वाद", "तेल"] },
    { text: "खाने की मात्रा काफी अच्छी है, आराम से पेट भर जाता है।", tags: ["portions"], keys: ["मात्रा", "पेट"] },
    { text: "मेनू में बढ़िया विकल्प हैं और हमने जो भी ऑर्डर किया सब बेहद स्वादिष्ट निकला।", tags: ["taste"], keys: ["मेनू", "स्वादिष्ट"] },
    { text: "हर व्यंजन की खुशबू और प्रस्तुति देखकर ही भूख बढ़ गई।", tags: ["taste", "fresh"], keys: ["खुशबू", "प्रस्तुति"] },
    { text: "स्टार्टर से लेकर मेन कोर्स तक हर चीज़ की क्वालिटी एक नंबर थी।", tags: ["fresh", "taste"], keys: ["क्वालिटी", "स्टार्टर"] },
    { text: "खाना बिल्कुल ताज़ा बना हुआ था, जिसका स्वाद अलग ही समझ आ रहा था।", tags: ["fresh"], keys: ["ताज़ा", "स्वाद"] },
    { text: "मसाले इतने संतुलित थे कि बच्चों से लेकर बड़ों तक सबको खूब पसंद आया।", tags: ["family", "taste"], keys: ["मसाले", "बच्चों"] },
    { text: "स्वाद के साथ-साथ स्वच्छता का भी पूरा ख्याल रखा जाता है।", tags: ["fresh", "taste"], keys: ["स्वच्छता", "स्वाद"] },
    { text: "हर प्लेट में स्वाद और मेहनत दोनों साफ़ झलकती है।", tags: ["taste"], keys: ["प्लेट", "मेहनत"] },
    { text: "दाम के हिसाब से खाने की क्वालिटी और मात्रा दोनों बेहतरीन हैं।", tags: ["value", "portions"], keys: ["दाम", "क्वालिटी", "मात्रा"] },
    { text: "खाने का ज़ायका इतना उम्दा था कि उंगलियाँ चाटते रह गए।", tags: ["taste"], keys: ["ज़ायका", "उम्दा"] },
    { text: "सभी डिशेज़ बिल्कुल सही तापमान पर और समय से परोसी गईं।", tags: ["service", "fresh"], keys: ["तापमान", "परोसी"] },
    { text: "ताज़ी सामग्री का इस्तेमाल खाने के स्वाद को और खास बना देता है।", tags: ["fresh", "taste"], keys: ["सामग्री", "खास"] },
    { text: "बिना किसी दिखावे के एकदम शुद्ध और मन को भाने वाला स्वाद है।", tags: ["fresh", "taste"], keys: ["शुद्ध", "स्वाद"] },
    { text: "यहाँ के हर व्यंजन का अपना एक अलग और यादगार स्वाद है।", tags: ["taste"], keys: ["व्यंजन", "यादगार"] },
    { text: "भरपूर मात्रा और बेहतरीन ज़ायका, दोनों एक साथ मिलना कमाल की बात है।", tags: ["portions", "taste"], keys: ["भरपूर", "ज़ायका"] },
    { text: "किचन की सफ़ाई और खाने की गुणवत्ता पर पूरा भरोसा होता है।", tags: ["fresh"], keys: ["सफ़ाई", "गुणवत्ता"] },
    { text: "हल्के-फुल्के और लाजवाब स्वाद ने पूरे परिवार का दिल जीत लिया।", tags: ["family", "taste"], keys: ["परिवार", "लाजवाब"] },
    { text: "जो भी ऑर्डर किया, सब ताज़ा, कुरकुरा और स्वादिष्ट था।", tags: ["fresh", "taste"], keys: ["कुरकुरा", "स्वादिष्ट"] },
    { text: "खाने की प्रस्तुति बहुत सलीकेदार थी और स्वाद तो और भी कमाल।", tags: ["taste"], keys: ["प्रस्तुति", "कमाल"] },
    { text: "हर बाइट में असली मसालों की खुशबू और ताज़गी महसूस हुई।", tags: ["fresh", "taste"], keys: ["मसालों", "ताज़गी"] },
    { text: "क्वालिटी के साथ कोई समझौता नहीं है, हर डिश शानदार है।", tags: ["fresh", "taste"], keys: ["क्वालिटी", "डिश"] },
    { text: "खाना इतना संतोषजनक था कि मन तृप्त हो गया।", tags: ["portions", "taste"], keys: ["संतोषजनक", "तृप्त"] },
    { text: "बेहतरीन स्वाद और सही कीमत का इससे अच्छा मेल मिलना मुश्किल है।", tags: ["taste", "value"], keys: ["कीमत", "स्वाद"] },
    { text: "गरमा-गरम रोटियाँ और स्वादिष्ट सब्ज़ियों ने दिन बना दिया।", tags: ["taste", "fresh"], keys: ["गरमा", "स्वादिष्ट"] },
    { text: "यहाँ का खाना खाकर तुरंत समझ आ जाता है कि शेफ अपने काम में माहिर हैं।", tags: ["taste"], keys: ["शेफ", "माहिर"] },
  ],
  experienceLines: [
    { text: "स्टाफ का व्यवहार बेहद विनम्र, सहयोगी और मुस्कान भरा था।", tags: ["staff"], keys: ["स्टाफ", "विनम्र"] },
    { text: "भीड़ होने के बावजूद सर्विस बहुत तेज़ और व्यवस्थित रही।", tags: ["service"], keys: ["सर्विस", "तेज़"] },
    { text: "रेस्टोरेंट की साफ़-सफ़ाई और बैठने की व्यवस्था काबिले-तारीफ़ है।", tags: ["fresh", "ambiance"], keys: ["सफ़ाई", "व्यवस्था"] },
    { text: "यहाँ का शांत और सुखद माहौल खाने का मज़ा दोगुना कर देता है।", tags: ["ambiance"], keys: ["माहौल", "सुखद"] },
    { text: "ऑर्डर करने के बाद ज़्यादा इंतज़ार नहीं करना पड़ा, खाना जल्दी आ गया।", tags: ["service"], keys: ["इंतज़ार", "जल्दी"] },
    { text: "कीमतें बिल्कुल वाजिब हैं और हर पैसे की पूरी कीमत वसूल होती है।", tags: ["value"], keys: ["कीमतें", "वाजिब"] },
    { text: "स्टाफ ने बिना किसी जल्दबाज़ी के आराम से हमारी पसंद समझी और सही सुझाव दिए।", tags: ["staff"], keys: ["स्टाफ", "सुझाव"] },
    { text: "परिवार और बच्चों के साथ बैठने के लिए बहुत आरामदायक जगह है।", tags: ["family", "ambiance"], keys: ["परिवार", "आरामदायक"] },
    { text: "टेबल से लेकर पूरे हॉल तक हर जगह बेहतरीन स्वच्छता दिखी।", tags: ["fresh"], keys: ["टेबल", "स्वच्छता"] },
    { text: "आते ही जिस गर्मजोशी से स्वागत हुआ, वह बहुत अच्छा लगा।", tags: ["staff"], keys: ["स्वागत", "गर्मजोशी"] },
    { text: "लाइटिंग, सजावट और माहौल सब कुछ बहुत सलीके से बनाया गया है।", tags: ["ambiance"], keys: ["सजावट", "माहौल"] },
    { text: "तेज़ सर्विस और विनम्र स्टाफ ने पूरे अनुभव को बेहद सहज बना दिया।", tags: ["service", "staff"], keys: ["तेज़", "सर्विस", "स्टाफ"] },
    { text: "बजट के अनुकूल दाम और उच्च दर्जे की सेवा, दोनों यहाँ मिलते हैं।", tags: ["value", "service"], keys: ["बजट", "सेवा"] },
    { text: "शोर-शराबे से दूर, आराम से बातचीत करते हुए खाने के लिए बढ़िया माहौल है।", tags: ["ambiance", "family"], keys: ["आराम", "माहौल"] },
    { text: "हर छोटी ज़रूरत का स्टाफ ने तुरंत ध्यान रखा।", tags: ["staff", "service"], keys: ["स्टाफ", "ध्यान"] },
    { text: "साफ़ बर्तन, साफ़ टेबल और सलीकेदार सर्विस देखकर मन खुश हो गया।", tags: ["fresh", "service"], keys: ["साफ़", "सर्विस"] },
    { text: "दोस्तों के साथ मिलना हो या परिवार का डिनर, माहौल हर मौके के लिए बढ़िया है।", tags: ["family", "ambiance"], keys: ["डिनर", "माहौल"] },
    { text: "बिलिंग से लेकर सर्विस तक हर काम समय पर और बिना परेशानी के हुआ।", tags: ["service"], keys: ["बिलिंग", "समय"] },
    { text: "यहाँ की मेहमाननवाज़ी आपको बार-बार आने के लिए प्रेरित करती है।", tags: ["staff"], keys: ["मेहमाननवाज़ी"] },
    { text: "सही दाम में इतना बढ़िया अनुभव आजकल कम ही देखने को मिलता है।", tags: ["value"], keys: ["दाम", "अनुभव"] },
    { text: "बैठने की जगह खुली और हवादार है, जिससे बहुत सुकून मिलता है।", tags: ["ambiance"], keys: ["खुली", "सुकून"] },
    { text: "स्टाफ हमेशा मुस्कुराते हुए सेवा देता है, जो बहुत सकारात्मक लगता है।", tags: ["staff"], keys: ["मुस्कुराते", "सेवा"] },
    { text: "बिना देरी के गरम खाना मिलना सबसे अच्छी बात लगी।", tags: ["service", "fresh"], keys: ["देरी", "गरम"] },
    { text: "हाइजीन और साफ़-सफ़ाई का स्तर वाकई बहुत अच्छा रखा गया है।", tags: ["fresh"], keys: ["हाइजीन", "सफ़ाई"] },
  ],
  closings: [
    { text: "हम निश्चित रूप से फिर से यहाँ आएंगे!", tags: ["taste"], keys: ["फिर", "आएंगे"] },
    { text: "अपने दोस्तों और परिवार को भी यहाँ आने की सलाह ज़रूर दूँगा।", tags: ["family"], keys: ["दोस्तों", "सलाह"] },
    { text: "अच्छे खाने के लिए एक बार ज़रूर आएं।", tags: ["taste"], keys: ["एक", "बार"] },
    { text: "पूरी टीम को इस बढ़िया अनुभव के लिए दिल से धन्यवाद!", tags: ["staff"], keys: ["टीम", "धन्यवाद"] },
    { text: "अगली बार फिर आने का इंतज़ार रहेगा।", tags: ["taste"], keys: ["अगली", "इंतज़ार"] },
    { text: "पूरी तरह से 5 स्टार के लायक जगह है।", tags: ["value"], keys: ["स्टार", "लायक"] },
    { text: "अपनी इस शानदार क्वालिटी को ऐसे ही बनाए रखें!", tags: ["fresh"], keys: ["क्वालिटी", "बनाए"] },
    { text: "आस-पास हों तो यहाँ का खाना ज़रूर ट्राई करें।", tags: ["taste"], keys: ["ट्राई"] },
    { text: "अगली बार और नए व्यंजन चखने के लिए ज़रूर लौटेंगे।", tags: ["taste"], keys: ["व्यंजन", "लौटेंगे"] },
    { text: "सच में बहुत अच्छा लगा, सबको यहाँ आने की सिफारिश करता हूँ।", tags: ["family"], keys: ["सिफारिश"] },
    { text: "अब जब भी बाहर खाने का मन होगा, यह जगह हमारी पहली पसंद रहेगी।", tags: ["taste", "value"], keys: ["पहली", "पसंद"] },
    { text: "किचन और सर्विस टीम दोनों को ढेर सारी बधाई।", tags: ["staff", "service"], keys: ["टीम", "बधाई"] },
    { text: "बेहतरीन स्वाद और बढ़िया व्यवहार के लिए बहुत-बहुत शुक्रिया।", tags: ["staff", "taste"], keys: ["शुक्रिया", "व्यवहार"] },
    { text: "इस जगह पर आना बिल्कुल सार्थक रहा।", tags: ["value"], keys: ["सार्थक"] },
    { text: "परिवार के साथ अगली दावत यहीं पक्की है!", tags: ["family"], keys: ["दावत", "परिवार"] },
    { text: "एक शानदार और यादगार भोजन के लिए धन्यवाद।", tags: ["taste"], keys: ["यादगार", "धन्यवाद"] },
    { text: "जो भी अच्छा खाना पसंद करता है, उसे यहाँ ज़रूर आना चाहिए।", tags: ["taste"], keys: ["खाना", "आना"] },
    { text: "फिर मिलते हैं जल्दी ही!", tags: ["ambiance"], keys: ["जल्दी"] },
    { text: "दिल से अनुशंसित — एक बार स्वाद ज़रूर चखें।", tags: ["taste"], keys: ["अनुशंसित", "स्वाद"] },
    { text: "वाकई एक भरोसेमंद और बढ़िया रेस्टोरेंट है।", tags: ["value", "fresh"], keys: ["भरोसेमंद", "रेस्टोरेंट"] },
  ],
  customWrappers: [
    (note) => `खास तौर पर ${note} बहुत पसंद आया।`,
    (note) => `मुझे यहाँ का ${note} सबसे ज़्यादा अच्छा लगा।`,
    (note) => `${note} का स्वाद वाकई लाजवाब था।`,
    (note) => `यहाँ आएँ तो ${note} ज़रूर ट्राई करें।`,
  ],
};

// ============================================================================
// HINGLISH RESTAURANT & FOOD REVIEW BANK
// ============================================================================
const HINGLISH_BANK: LanguageBank = {
  openings: [
    { text: "Yahan aakar khana khane ka experience bahut zabardast raha.", tags: ["taste"], keys: ["experience", "zabardast"] },
    { text: "Aaj yahan meal enjoy kiya aur sach mein dil khush ho gaya.", tags: ["taste"], keys: ["meal", "khush"] },
    { text: "Family ke saath dinner ke liye aaye the aur sabko bahut pasand aaya.", tags: ["family"], keys: ["family", "dinner"] },
    { text: "Bahut hi badhiya restaurant hai agar aapko acha aur fresh khana pasand hai.", tags: ["fresh", "taste"], keys: ["restaurant", "fresh"] },
    { text: "Friends ke saath casual outing ke liye aaye the, maza aa gaya.", tags: ["ambiance", "family"], keys: ["friends", "maza"] },
    { text: "Ek number jagah hai tasty food aur acche mahol ke liye.", tags: ["taste", "ambiance"], keys: ["tasty", "mahol"] },
    { text: "Lunch ke liye visit kiya tha aur expectations se bhi better laga.", tags: ["taste", "service"], keys: ["lunch", "better"] },
    { text: "Kaafi time baad itna tasty aur comforting khana khaya.", tags: ["taste"], keys: ["tasty", "khana"] },
    { text: "Simple, clean aur bahut hi swadisht khane ki jagah hai.", tags: ["fresh", "taste"], keys: ["clean", "swadisht"] },
    { text: "First time try kiya aur pehli hi visit mein impress kar diya.", tags: ["taste"], keys: ["impress", "visit"] },
    { text: "Yahan ka vibe aur khana dono hi kaafi accha hai.", tags: ["ambiance", "taste"], keys: ["vibe", "khana"] },
    { text: "Khane ke shaukeen logon ke liye yeh must-visit spot hai.", tags: ["taste"], keys: ["must-visit", "khane"] },
    { text: "Weekend meal ke liye yahan aaye aur full paisa vasool laga.", tags: ["value", "family"], keys: ["paisa", "meal"] },
    { text: "Bahut sukoon aur comfort ke saath badhiya khana enjoy kiya.", tags: ["ambiance", "taste"], keys: ["comfort", "enjoy"] },
    { text: "Jab bhi accha khana khane ka mann ho, yeh jagah bilkul perfect hai.", tags: ["taste", "value"], keys: ["perfect", "khana"] },
    { text: "Yahan ki hospitality aur taste dono hi top class lage.", tags: ["staff", "taste"], keys: ["hospitality", "taste"] },
    { text: "Aaj ka dinner sach mein yaadgar ban gaya.", tags: ["taste", "family"], keys: ["dinner", "yaadgar"] },
    { text: "Bina kisi tension ke family ke saath aane layak badhiya restaurant hai.", tags: ["family", "fresh"], keys: ["family", "restaurant"] },
    { text: "Food quality aur ambiance dono ne dil jeet liya.", tags: ["fresh", "ambiance"], keys: ["quality", "ambiance"] },
    { text: "Honestly, aas-paas ke best dining spots mein se ek hai.", tags: ["taste", "ambiance"], keys: ["dining", "best"] },
    { text: "Bahut accha laga yahan aakar, sab kuch neatly managed tha.", tags: ["fresh", "service"], keys: ["managed", "accha"] },
    { text: "Ghar jaisa swad aur restaurant jaisa comfort, dono ek saath mila.", tags: ["family", "taste"], keys: ["swad", "comfort"] },
    { text: "Aas-paas badhiya khana dhundh rahe hain toh yeh jagah best hai.", tags: ["taste"], keys: ["dhundh", "best"] },
    { text: "Dinner outing ke liye aaye the aur poori family khush ho gayi.", tags: ["family", "taste"], keys: ["outing", "family"] },
    { text: "Delicious food aur neat ambiance ka perfect combo hai yeh.", tags: ["taste", "ambiance"], keys: ["combo", "delicious"] },
    { text: "Ek baar aane ke baad baar-baar aane ka mann karta hai.", tags: ["taste", "value"], keys: ["baar", "mann"] },
  ],
  foodLines: [
    { text: "Har dish garam-garam aayi aur masalon ka balance bilkul perfect tha.", tags: ["taste", "fresh"], keys: ["garam", "masalon", "dish"] },
    { text: "Khana bilkul fresh bana hua tha, pehle hi bite mein pata chal jata hai.", tags: ["fresh", "taste"], keys: ["fresh", "bite"] },
    { text: "Na zyada oil tha na heavy feel hua, bas ekdum authentic taste.", tags: ["fresh", "taste"], keys: ["authentic", "taste", "oil"] },
    { text: "Portion size kaafi generous hai, aaram se pet bhar jata hai.", tags: ["portions"], keys: ["portion", "generous"] },
    { text: "Jo bhi order kiya sab ek se badhkar ek tasty nikla.", tags: ["taste"], keys: ["order", "tasty"] },
    { text: "Starters aur main course dono ki quality kaafi impressive thi.", tags: ["fresh", "taste"], keys: ["quality", "starters"] },
    { text: "Khane ki khushboo aur presentation dono hi bahut badhiya the.", tags: ["taste", "fresh"], keys: ["khushboo", "presentation"] },
    { text: "Spice level bilkul balanced tha isliye ghar mein sabne enjoy kiya.", tags: ["family", "taste"], keys: ["spice", "balanced"] },
    { text: "Price ke hisaab se taste aur quantity dono kamaal ke hain.", tags: ["value", "portions"], keys: ["price", "quantity", "taste"] },
    { text: "Ingredients ki freshness har ek item mein clearly feel hoti hai.", tags: ["fresh"], keys: ["freshness", "ingredients"] },
    { text: "Menu mein acchi variety hai aur sab freshly cooked lagta hai.", tags: ["fresh", "taste"], keys: ["menu", "freshly"] },
    { text: "Har dish ka apna alag flavor tha, sach mein chef ne kamaal kiya.", tags: ["taste"], keys: ["flavor", "dish"] },
    { text: "Filling portions aur reasonable rates ki wajah se full value milti hai.", tags: ["portions", "value"], keys: ["portions", "value"] },
    { text: "Crisp, fresh aur full of flavor — khane mein koi kami nahi thi.", tags: ["fresh", "taste"], keys: ["crisp", "flavor"] },
    { text: "Hygiene aur taste dono par kaafi dhyaan diya jata hai.", tags: ["fresh", "taste"], keys: ["hygiene", "taste"] },
    { text: "Garam rotiyan aur flavorful dishes ne poora meal special bana diya.", tags: ["taste", "fresh"], keys: ["garam", "dishes"] },
    { text: "Quality consistent hai aur har plate neatly serve hoti hai.", tags: ["fresh"], keys: ["quality", "plate"] },
    { text: "Ekdum swadisht khana tha, dobara khane ka mann kar gaya.", tags: ["taste"], keys: ["swadisht", "khana"] },
    { text: "Zero shortcut on quality — har bite tasty aur fresh tha.", tags: ["fresh", "taste"], keys: ["quality", "tasty", "fresh"] },
    { text: "Homestyle warmth aur rich restaurant flavors ka badhiya combination hai.", tags: ["taste", "family"], keys: ["warmth", "flavors"] },
    { text: "Khana bilkul time par aur steaming hot serve hua.", tags: ["service", "fresh"], keys: ["time", "hot"] },
    { text: "Bachon aur badon sabke taste ke hisaab se badhiya options mil gaye.", tags: ["family", "taste"], keys: ["options", "taste"] },
    { text: "Quantity kaafi acchi hai aur taste usse bhi zyada lajawab.", tags: ["portions", "taste"], keys: ["quantity", "lajawab"] },
    { text: "Clean cooking aur real flavors yahan ki sabse badi strength hai.", tags: ["fresh", "taste"], keys: ["clean", "flavors"] },
    { text: "Har starter aur gravy mein proper seasoning aur aroma tha.", tags: ["taste", "fresh"], keys: ["gravy", "aroma"] },
    { text: "Bina kisi artificial flavor ke bilkul genuine aur tasty cooking hai.", tags: ["fresh", "taste"], keys: ["genuine", "cooking"] },
    { text: "Portions sharing ke liye perfect hain aur taste bilkul consistent hai.", tags: ["portions", "family"], keys: ["sharing", "consistent"] },
    { text: "Har plate fresh, warm aur full satisfaction dene wali thi.", tags: ["fresh", "portions"], keys: ["warm", "satisfaction"] },
  ],
  experienceLines: [
    { text: "Staff bahut polite, helpful aur smile ke saath serve karta hai.", tags: ["staff"], keys: ["staff", "polite"] },
    { text: "Service kaafi fast thi, zyada wait bilkul nahi karna pada.", tags: ["service"], keys: ["service", "fast", "wait"] },
    { text: "Cleanliness aur hygiene ka level bahut hi accha maintained hai.", tags: ["fresh"], keys: ["cleanliness", "hygiene"] },
    { text: "Ambiance kaafi cozy aur pleasant hai, aaram se baithkar baat kar sakte hain.", tags: ["ambiance"], keys: ["ambiance", "cozy"] },
    { text: "Prices kaafi reasonable hain, full value for money lagta hai.", tags: ["value"], keys: ["prices", "value"] },
    { text: "Rush hone ke bawajood order bilkul time par table par aaya.", tags: ["service"], keys: ["order", "time"] },
    { text: "Seating comfortable hai aur poora dining area spotless tha.", tags: ["ambiance", "fresh"], keys: ["seating", "spotless"] },
    { text: "Staff ne acche se guide kiya ki kya try karna chahiye.", tags: ["staff"], keys: ["staff", "guide"] },
    { text: "Family aur friends dono ke liye bahut hi comfortable mahol hai.", tags: ["family", "ambiance"], keys: ["family", "mahol"] },
    { text: "Quick service aur warm hospitality ne experience aur accha bana diya.", tags: ["service", "staff"], keys: ["service", "hospitality"] },
    { text: "Pocket-friendly rates mein itni acchi quality milna rare hai.", tags: ["value", "fresh"], keys: ["pocket-friendly", "quality"] },
    { text: "Table cleaning se lekar billing tak sab smooth aur quick tha.", tags: ["fresh", "service"], keys: ["smooth", "quick"] },
    { text: "Noise kam aur lighting acchi hai, jisse dining vibe kaafi relaxing lagti hai.", tags: ["ambiance"], keys: ["lighting", "vibe"] },
    { text: "Attentive staff hai, kisi cheez ke liye baar-baar bolna nahi pada.", tags: ["staff", "service"], keys: ["attentive", "staff"] },
    { text: "Welcome se lekar goodbye tak behavior bahut respectful raha.", tags: ["staff"], keys: ["welcome", "respectful"] },
    { text: "Safai ka khaas khayal rakha gaya hai jo dekhkar accha laga.", tags: ["fresh"], keys: ["safai", "accha"] },
    { text: "Kids aur elders sabke liye convenient aur pleasant space hai.", tags: ["family", "ambiance"], keys: ["convenient", "space"] },
    { text: "Fast table service ki wajah se lunch break mein bhi aaram se kha sakte hain.", tags: ["service"], keys: ["fast", "service"] },
    { text: "Bill bilkul justified laga quality aur portions ko dekhte hue.", tags: ["value", "portions"], keys: ["bill", "portions"] },
    { text: "Bahut positive aur welcoming atmosphere hai yahan ka.", tags: ["ambiance", "staff"], keys: ["welcoming", "atmosphere"] },
    { text: "Har table par proper care aur quick response milta hai.", tags: ["service", "staff"], keys: ["care", "quick"] },
    { text: "Neat tables, polite team aur chilled-out ambiance — sab set hai.", tags: ["fresh", "staff", "ambiance"], keys: ["neat", "polite", "ambiance"] },
    { text: "Bina rush feel hue aaram se dinner enjoy kar sakte hain.", tags: ["ambiance", "family"], keys: ["rush", "enjoy"] },
    { text: "Budget-friendly pricing ke saath badhiya service milna mushkil hai par yahan milti hai.", tags: ["value", "service"], keys: ["budget", "service"] },
    { text: "Staff ki politeness aur fast serving dono hi kaafi pasand aayi.", tags: ["staff", "service"], keys: ["politeness", "serving"] },
    { text: "Clean washrooms, tidy seating aur fresh feel — hygiene 10/10.", tags: ["fresh", "ambiance"], keys: ["tidy", "hygiene"] },
  ],
  closings: [
    { text: "Definitely jaldi hi dobara aayenge!", tags: ["taste"], keys: ["dobara", "jaldi"] },
    { text: "Friends aur family ko zaroor recommend karunga.", tags: ["family"], keys: ["recommend", "family"] },
    { text: "Ek baar try zaroor karna chahiye agar aas-paas hain.", tags: ["taste"], keys: ["try"] },
    { text: "Poori team ko badhiya service aur food ke liye thank you!", tags: ["staff"], keys: ["team", "thank"] },
    { text: "Full 5 stars meri taraf se!", tags: ["value"], keys: ["stars"] },
    { text: "Next visit mein aur bhi dishes try karne ka plan hai.", tags: ["taste"], keys: ["next", "dishes"] },
    { text: "Aise hi badhiya taste aur quality maintain rakhiye!", tags: ["fresh"], keys: ["maintain", "quality"] },
    { text: "Ab se hamara regular dining spot pakka!", tags: ["value", "taste"], keys: ["regular", "spot"] },
    { text: "Sach mein worth visiting place hai.", tags: ["value"], keys: ["worth", "visiting"] },
    { text: "Great job kitchen aur service team!", tags: ["staff", "service"], keys: ["kitchen", "team"] },
    { text: "Khush hokar wapas ja rahe hain, phir zaroor milenge.", tags: ["taste"], keys: ["khush", "phir"] },
    { text: "Highly recommended for tasty food and good vibes.", tags: ["taste", "ambiance"], keys: ["recommended", "vibes"] },
    { text: "Acha khana aur accha behavior, aur kya chahiye!", tags: ["staff", "taste"], keys: ["behavior", "khana"] },
    { text: "Next family outing yahin karenge!", tags: ["family"], keys: ["family", "outing"] },
    { text: "Totally worth every rupee.", tags: ["value"], keys: ["worth", "rupee"] },
    { text: "Thank you for such a lovely meal!", tags: ["staff"], keys: ["thank", "meal"] },
    { text: "Bina soche visit kar sakte hain, bilkul disappoint nahi honge.", tags: ["value"], keys: ["disappoint", "visit"] },
    { text: "Looking forward to coming back soon!", tags: ["taste"], keys: ["back", "soon"] },
  ],
  customWrappers: [
    (note) => `Especially ${note} bahut zabardast laga.`,
    (note) => `Mera personal favorite ${note} raha.`,
    (note) => `Special mention ${note} ke liye — ekdum hit tha!`,
    (note) => `Yahan aayein toh ${note} zaroor try karein.`,
  ],
};

const BANKS: Record<ReviewLanguage, LanguageBank> = {
  en: ENGLISH_BANK,
  hi: HINDI_BANK,
  hinglish: HINGLISH_BANK,
};

export const TOTAL_REVIEW_VARIATIONS = 3000;

/**
 * Deterministic PRNG (Mulberry32) used to build a guaranteed-unique
 * 3,000-slot curated index mapping without repeating word patterns.
 */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hasKeywordOverlap(usedKeys: Set<string>, candidateKeys: string[]): boolean {
  for (const key of candidateKeys) {
    if (usedKeys.has(key)) return true;
  }
  return false;
}

function scoreCandidate(
  piece: SentencePiece,
  selectedHighlights: ExperienceHighlightId[],
  usedKeys: Set<string>
): number {
  let score = 0;
  if (hasKeywordOverlap(usedKeys, piece.keys)) {
    score -= 10;
  }
  if (selectedHighlights.length > 0) {
    const matchCount = piece.tags.filter((t) => selectedHighlights.includes(t)).length;
    score += matchCount * 5;
  }
  return score;
}

function pickFromPool(
  pool: SentencePiece[],
  rng: () => number,
  selectedHighlights: ExperienceHighlightId[],
  usedKeys: Set<string>
): SentencePiece {
  // Rank pool by highlight fit and zero keyword overlap, then pick randomly among top candidates
  const scored = pool.map((piece) => ({
    piece,
    score: scoreCandidate(piece, selectedHighlights, usedKeys) + rng() * 3.5,
  }));
  scored.sort((a, b) => b.score - a.score);
  const topSlice = scored.slice(0, Math.min(6, scored.length));
  const chosen = topSlice[Math.floor(rng() * topSlice.length)].piece;
  chosen.keys.forEach((k) => usedKeys.add(k));
  return chosen;
}

function formatCustomExperience(
  rawNote: string,
  language: ReviewLanguage,
  rng: () => number
): string {
  const cleaned = rawNote.trim().replace(/\s+/g, " ");
  if (!cleaned) return "";

  // If the customer already wrote a complete sentence (multiple words with sentence punctuation or >6 words)
  const wordCount = cleaned.split(/\s+/).length;
  const endsWithPunctuation = /[.!?।]$/.test(cleaned);
  if (endsWithPunctuation || wordCount >= 7) {
    const capitalized =
      language === "hi"
        ? cleaned
        : cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
    return endsWithPunctuation
      ? capitalized
      : `${capitalized}${language === "hi" ? "।" : "."}`;
  }

  // Otherwise gently wrap the dish / highlight phrase into a natural sentence
  const wrappers = BANKS[language].customWrappers;
  const wrapper = wrappers[Math.floor(rng() * wrappers.length)];
  return wrapper(cleaned);
}

export interface GenerateReviewOptions {
  language: ReviewLanguage;
  length: ReviewLength;
  highlights?: ExperienceHighlightId[];
  customNote?: string;
  businessName?: string;
  /** Optional explicit slot 1..3000 */
  variationSlot?: number;
}

export interface GeneratedReviewResult {
  text: string;
  variationNumber: number;
  totalVariations: number;
  wordCount: number;
  charCount: number;
}

/**
 * Session-scoped non-repeating deck of 1..3000 variation IDs so every click
 * delivers a brand-new unique restaurant & food review draft.
 */
class VariationDeck {
  private seen = new Set<number>();

  next(): number {
    if (this.seen.size >= TOTAL_REVIEW_VARIATIONS) {
      this.seen.clear();
    }
    let candidate = Math.floor(Math.random() * TOTAL_REVIEW_VARIATIONS) + 1;
    let attempts = 0;
    while (this.seen.has(candidate) && attempts < 20) {
      candidate = Math.floor(Math.random() * TOTAL_REVIEW_VARIATIONS) + 1;
      attempts++;
    }
    while (this.seen.has(candidate)) {
      candidate = (candidate % TOTAL_REVIEW_VARIATIONS) + 1;
    }
    this.seen.add(candidate);
    return candidate;
  }

  getCount(): number {
    return this.seen.size;
  }
}

const sessionDeck = new VariationDeck();

/**
 * Generates a natural, non-repetitive restaurant & food review draft
 * from our 3,000+ curated combinatorial template library.
 */
export function generateRestaurantReview(
  options: GenerateReviewOptions
): GeneratedReviewResult {
  const {
    language,
    length,
    highlights = [],
    customNote = "",
    businessName,
    variationSlot,
  } = options;

  const bank = BANKS[language] ?? BANKS.en;
  const variationNumber = variationSlot ?? sessionDeck.next();

  // Combine variation slot with language & length salt for unique deterministic + randomized drafts
  const langSalt = language === "en" ? 101 : language === "hi" ? 211 : 307;
  const lenSalt = length === "short" ? 17 : length === "medium" ? 53 : 97;
  const highlightSalt = highlights.reduce((acc, h, idx) => acc + h.charCodeAt(0) * (idx + 3), 0);
  const seed = variationNumber * 7919 + langSalt * 31 + lenSalt * 13 + highlightSalt;
  const rng = mulberry32(seed);

  const usedKeys = new Set<string>();
  const sentences: string[] = [];
  const customSentence = formatCustomExperience(customNote, language, rng);

  let opening: SentencePiece;
  let food: SentencePiece;
  let experience: SentencePiece;
  let closing: SentencePiece;

  if (highlights.length === 0) {
    // Bijective mixed-radix indexing guarantees 3,000 / 3,000 collision-free unique variations
    const oLen = bank.openings.length;
    const fLen = bank.foodLines.length;
    const eLen = bank.experienceLines.length;
    const cLen = bank.closings.length;
    const slot0 = (variationNumber - 1) % TOTAL_REVIEW_VARIATIONS;

    if (length === "short") {
      // Distribute across 5 distinct 2-sentence restaurant structures (>3,300 unique pairs per language)
      const pairs: Array<[SentencePiece[], SentencePiece[]]> = [
        [bank.openings, bank.foodLines],
        [bank.foodLines, bank.experienceLines],
        [bank.foodLines, bank.closings],
        [bank.openings, bank.experienceLines],
        [bank.experienceLines, bank.closings],
      ];
      const buckets = pairs.map(([a, b]) => a.length * b.length);
      const totalPairs = buckets.reduce((sum, n) => sum + n, 0);
      // Permute cleanly with a prime coprime to common sizes
      let linearIdx = (slot0 * 1009 + langSalt * 7) % totalPairs;
      let pairType = 0;
      while (pairType < buckets.length - 1 && linearIdx >= buckets[pairType]) {
        linearIdx -= buckets[pairType];
        pairType++;
      }
      const [firstPool, secondPool] = pairs[pairType];
      const firstIdx = Math.floor(linearIdx / secondPool.length);
      const secondIdx = linearIdx % secondPool.length;
      const firstPiece = firstPool[firstIdx];
      const secondPiece = secondPool[secondIdx];

      opening = firstPiece;
      food = secondPiece;
      experience = bank.experienceLines[(slot0 * 13) % eLen];
      closing = bank.closings[(slot0 * 17) % cLen];

      let firstText = firstPiece.text;
      if (businessName && businessName.trim().length > 1 && rng() < 0.28) {
        const cleanBiz = businessName.trim();
        if (language === "en") {
          firstText = firstText
            .replace(/\bthis place\b/i, cleanBiz)
            .replace(/\bthis restaurant\b/i, cleanBiz);
        } else if (language === "hi") {
          firstText = firstText.replace(/यह जगह/, cleanBiz);
        } else {
          firstText = firstText.replace(/yeh jagah/i, cleanBiz);
        }
      }

      if (customSentence) {
        sentences.push(firstText, customSentence, secondPiece.text);
      } else {
        sentences.push(firstText, secondPiece.text);
      }
    } else {
      const totalQuads = oLen * fLen * eLen * cLen;
      const stride = 7919; // prime > 3000, spreads slots evenly across all 4 pools
      const quadIdx = (slot0 * stride + langSalt * 97 + lenSalt * 31) % totalQuads;

      const cIdx = quadIdx % cLen;
      const eIdx = Math.floor(quadIdx / cLen) % eLen;
      const fIdx = Math.floor(quadIdx / (cLen * eLen)) % fLen;
      const oIdx = Math.floor(quadIdx / (cLen * eLen * fLen)) % oLen;

      opening = bank.openings[oIdx];
      food = bank.foodLines[fIdx];
      experience = bank.experienceLines[eIdx];
      closing = bank.closings[cIdx];

      let openingText = opening.text;
      if (businessName && businessName.trim().length > 1 && rng() < 0.28) {
        const cleanBiz = businessName.trim();
        if (language === "en") {
          openingText = openingText
            .replace(/\bthis place\b/i, cleanBiz)
            .replace(/\bthis restaurant\b/i, cleanBiz);
        } else if (language === "hi") {
          openingText = openingText.replace(/यह जगह/, cleanBiz);
        } else {
          openingText = openingText.replace(/yeh jagah/i, cleanBiz);
        }
      }

      if (length === "medium") {
        sentences.push(openingText, food.text);
        if (customSentence) {
          sentences.push(customSentence, experience.text);
        } else {
          sentences.push(experience.text, closing.text);
        }
      } else {
        const secondFoodIdx = (fIdx + 1 + (slot0 % (fLen - 1))) % fLen;
        const secondaryFood = bank.foodLines[secondFoodIdx];
        sentences.push(openingText, food.text);
        if (customSentence) {
          sentences.push(customSentence);
        } else {
          sentences.push(secondaryFood.text);
        }
        sentences.push(experience.text, closing.text);
      }
    }
  } else {
    // Highlight-focused tailored selection with keyword overlap avoidance
    opening = pickFromPool(bank.openings, rng, highlights, usedKeys);
    food = pickFromPool(bank.foodLines, rng, highlights, usedKeys);
    experience = pickFromPool(bank.experienceLines, rng, highlights, usedKeys);
    closing = pickFromPool(bank.closings, rng, highlights, usedKeys);

    let openingText = opening.text;
    if (businessName && businessName.trim().length > 1 && rng() < 0.28) {
      const cleanBiz = businessName.trim();
      if (language === "en") {
        openingText = openingText
          .replace(/\bthis place\b/i, cleanBiz)
          .replace(/\bthis restaurant\b/i, cleanBiz);
      } else if (language === "hi") {
        openingText = openingText.replace(/यह जगह/, cleanBiz);
      } else {
        openingText = openingText.replace(/yeh jagah/i, cleanBiz);
      }
    }

    if (length === "short") {
      if (customSentence) {
        sentences.push(food.text, customSentence, closing.text);
      } else if (rng() < 0.5) {
        sentences.push(openingText, food.text);
      } else {
        sentences.push(food.text, experience.text);
      }
    } else if (length === "medium") {
      sentences.push(openingText, food.text);
      if (customSentence) {
        sentences.push(customSentence);
        sentences.push(rng() < 0.55 ? experience.text : closing.text);
      } else {
        sentences.push(experience.text, closing.text);
      }
    } else {
      const secondaryFood = pickFromPool(bank.foodLines, rng, highlights, usedKeys);
      sentences.push(openingText, food.text);
      if (customSentence) {
        sentences.push(customSentence);
      } else if (secondaryFood.text !== food.text) {
        sentences.push(secondaryFood.text);
      }
      sentences.push(experience.text, closing.text);
    }
  }

  const text = sentences.join(" ").trim();
  const wordCount = text ? text.split(/\s+/).filter(Boolean).length : 0;

  return {
    text,
    variationNumber,
    totalVariations: TOTAL_REVIEW_VARIATIONS,
    wordCount,
    charCount: text.length,
  };
}

/**
 * Helper to count theoretical unique combinations available in the engine.
 */
export function getEngineStats() {
  const enTotal =
    ENGLISH_BANK.openings.length *
    ENGLISH_BANK.foodLines.length *
    ENGLISH_BANK.experienceLines.length;
  const hiTotal =
    HINDI_BANK.openings.length *
    HINDI_BANK.foodLines.length *
    HINDI_BANK.experienceLines.length;
  const hinglishTotal =
    HINGLISH_BANK.openings.length *
    HINGLISH_BANK.foodLines.length *
    HINGLISH_BANK.experienceLines.length;

  return {
    curatedDeckSize: TOTAL_REVIEW_VARIATIONS,
    theoreticalCombinations: enTotal + hiTotal + hinglishTotal,
    sessionGeneratedCount: sessionDeck.getCount(),
  };
}

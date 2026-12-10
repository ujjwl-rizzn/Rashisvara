/*  Explanations in four languages: what a thing is, who or what it stands for, why it matters, what it can look like
    in life, and how it may connect with the person's past and present. Used by the Understand tab, the "what is this?"
    boxes and the "why this result" lists.
    Every sentence here is a traditional meaning for reflection. None of it is a fact about a particular person's life.
    The Hindi, Bengali and Hinglish were written by an AI (Claude) and have not been checked by native speakers.
    Each key is written once for all four languages, in the order: English, Hindi, Bengali, Hinglish. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) factory(require('./i18n.js'));
  else factory(root.RsvI18n);
})(typeof self !== 'undefined' ? self : this, function (I) {
  'use strict';

  const LANGS = ['en', 'hi', 'bn', 'hn'];
  const X = { en: {}, hi: {}, bn: {}, hn: {} };
  // K(key, en, hi, bn, hn): one text in four languages. Arrays are allowed (lists of 9 planets, 12 signs and so on).
  const K = (key, en, hi, bn, hn) => { X.en[key] = en; X.hi[key] = hi; X.bn[key] = bn; X.hn[key] = hn; };

  // ---- Understand tab: frame ------------------------------------------------
  K('tabUnderstand', 'Understand', 'समझें', 'বুঝুন', 'Samjhein');
  K('xTitle', 'Understand your chart', 'अपनी कुंडली को समझें', 'আপনার কুণ্ডলী বুঝুন', 'Apni kundali ko samjhein');
  K('xIntro',
    'This page explains your chart in plain words: what each part is, who or what it stands for, why it matters, and how it may connect with your life so far and your life now. These are traditional meanings meant for reflection. They are not facts about your life, and some will not fit you.',
    'यह पन्ना आपकी कुंडली को सरल शब्दों में समझाता है: हर हिस्सा क्या है, किसका या किस चीज़ का प्रतिनिधि है, क्यों मायने रखता है, और आपके अब तक के जीवन और आज के जीवन से कैसे जुड़ सकता है। ये परंपरागत अर्थ हैं जो सोच-विचार के लिए हैं। ये आपके जीवन के तथ्य नहीं हैं, और कुछ बातें आप पर लागू नहीं भी होंगी।',
    'এই পাতা আপনার কুণ্ডলী সহজ ভাষায় বোঝায়: প্রতিটি অংশ কী, কার বা কীসের প্রতিনিধি, কেন গুরুত্বপূর্ণ, এবং আপনার এখন পর্যন্ত ও বর্তমান জীবনের সঙ্গে কীভাবে মিলতে পারে। এগুলি চিন্তাভাবনার জন্য ঐতিহ্যগত অর্থ। এগুলি আপনার জীবনের তথ্য নয়, কিছু কথা আপনার সঙ্গে নাও মিলতে পারে।',
    'Yeh panna aapki kundali ko saral shabdon mein samjhata hai: har hissa kya hai, kiska ya kis cheez ka pratinidhi hai, kyon matlab rakhta hai, aur aapke ab tak ke jeevan aur aaj ke jeevan se kaise jud sakta hai. Yeh paramparik arth hain jo soch-vichar ke liye hain. Yeh aapke jeevan ke tathya nahi hain, aur kuch baatein aap par lagu nahi bhi hongi.');
  K('xNeedChart', 'Add your birth details first. Then this page explains your own chart.', 'पहले अपने जन्म विवरण भरें। फिर यह पन्ना आपकी अपनी कुंडली समझाएगा।', 'আগে আপনার জন্ম বিবরণ দিন। তারপর এই পাতা আপনার নিজের কুণ্ডলী বোঝাবে।', 'Pehle apne janm vivaran bharein. Phir yeh panna aapki apni kundali samjhayega.');
  K('xSecWho', 'Your chart in plain words', 'आपकी कुंडली सरल शब्दों में', 'আপনার কুণ্ডলী সহজ ভাষায়', 'Aapki kundali saral shabdon mein');
  K('xSecPlanets', 'The nine planets in your chart', 'आपकी कुंडली के नौ ग्रह', 'আপনার কুণ্ডলীর নয়টি গ্রহ', 'Aapki kundali ke nau graha');
  K('xSecTimeline', 'Your life periods: past, now and next', 'आपके जीवन के कालखंड: बीता, अभी और आगे', 'আপনার জীবনের সময়কাল: অতীত, এখন ও আগামী', 'Aapke jeevan ke kaalkhand: beeta, abhi aur aage');
  K('xSecNow', 'Why now: what is active in your life', 'अभी ही क्यों: आपके जीवन में क्या सक्रिय है', 'এখনই কেন: আপনার জীবনে কী সক্রিয়', 'Abhi hi kyon: aapke jeevan mein kya sakriya hai');
  K('xSecEvents', 'Connect your own life events', 'अपने जीवन की घटनाओं को जोड़ें', 'আপনার জীবনের ঘটনা মেলান', 'Apne jeevan ki ghatnaon ko jodein');

  // ---- Rashi (Moon sign) banner ---------------------------------------------
  K('xRashiTitle', 'Your Moon sign and birth star', 'आपकी चंद्र राशि और जन्म नक्षत्र', 'আপনার চন্দ্র রাশি ও জন্ম নক্ষত্র', 'Aapki Chandra Rashi aur Janm Nakshatra');
  K('xRashiLine',
    'Your Moon is in {sign}, in the star {nak} (pada {pada}). In Indian astrology the Moon sign (Janma Rashi) is the base for daily, weekly and yearly rashifal, so every prediction here is counted from {sign}, together with your birth star, your running dasha and your birth chart. It is not a Sun-sign horoscope.',
    'आपका चंद्रमा {sign} राशि में, {nak} नक्षत्र (चरण {pada}) में है। भारतीय ज्योतिष में चंद्र राशि (जन्म राशि) ही दैनिक, साप्ताहिक और वार्षिक राशिफल का आधार है, इसलिए यहाँ की हर भविष्यवाणी {sign} से गिनी गई है, आपके जन्म नक्षत्र, चल रही दशा और जन्म कुंडली के साथ। यह सूर्य राशि वाला राशिफल नहीं है।',
    'আপনার চন্দ্র {sign} রাশিতে, {nak} নক্ষত্রে (পাদ {pada})। ভারতীয় জ্যোতিষে চন্দ্র রাশি (জন্ম রাশি) দৈনিক, সাপ্তাহিক ও বার্ষিক রাশিফলের ভিত্তি, তাই এখানকার প্রতিটি ভবিষ্যদ্বাণী {sign} থেকে গোনা হয়েছে, সঙ্গে আপনার জন্ম নক্ষত্র, চলমান দশা ও জন্মকুণ্ডলী। এটি সূর্য রাশির রাশিফল নয়।',
    'Aapka Chandrama {sign} rashi mein, {nak} nakshatra (charan {pada}) mein hai. Bharatiya jyotish mein Chandra Rashi (Janma Rashi) hi daink, saptahik aur varshik rashifal ka aadhaar hai, isliye yahan ki har bhavishyavani {sign} se ginee gayi hai, aapke janm nakshatra, chal rahi dasha aur janm kundali ke saath. Yeh Surya rashi wala rashifal nahi hai.');
  K('xRashiNoTime',
    'Your birth time is unknown, so the Lagna and houses are not used. Everything comes from the Moon sign, which is also how most newspaper rashifal works.',
    'आपका जन्म समय पता नहीं है, इसलिए लग्न और भाव इस्तेमाल नहीं हुए। सब कुछ चंद्र राशि से निकला है, ज़्यादातर अख़बारी राशिफल भी इसी तरह बनते हैं।',
    'আপনার জন্মসময় জানা নেই, তাই লগ্ন ও ভাব ব্যবহার হয়নি। সবকিছু চন্দ্র রাশি থেকে এসেছে, বেশিরভাগ সংবাদপত্রের রাশিফলও এভাবেই হয়।',
    'Aapka janm samay pata nahi hai, isliye lagna aur bhav istemal nahi hue. Sab kuch Chandra rashi se nikla hai, zyadatar akhbaari rashifal bhi isi tarah bante hain.');
  K('xNakLine',
    'Your birth star {nak} is ruled by {planet}. That is why your dasha periods began with {planet}.',
    'आपका जन्म नक्षत्र {nak} का स्वामी {planet} है। इसीलिए आपकी दशाएँ {planet} से शुरू हुईं।',
    'আপনার জন্ম নক্ষত্র {nak}-এর অধিপতি {planet}। সেজন্যই আপনার দশা {planet} দিয়ে শুরু হয়েছিল।',
    'Aapke janm nakshatra {nak} ka swami {planet} hai. Isiliye aapki dashayein {planet} se shuru huin.');
  K('xRashiTraitLine', 'People with a {sign} Moon are traditionally described as {trait}', '{sign} चंद्र राशि वालों को परंपरा में ऐसा बताया गया है: {trait}', '{sign} চন্দ্র রাশির মানুষদের ঐতিহ্যগতভাবে এভাবে বর্ণনা করা হয়: {trait}', '{sign} Chandra rashi walon ko parampara mein aisa bataya gaya hai: {trait}');
  K('xRashiTrait',
    ['quick, brave and direct; the mind moves fast and dislikes waiting.', 'steady, patient and comfort-loving; values security, food, money and loyalty.', 'curious, talkative and adaptable; the mind likes variety, learning and conversation.', 'caring, emotional and protective; strongly attached to home, family and memories.', 'proud, warm and generous; wants respect and likes to lead.', 'careful, practical and analytical; notices details and likes to be useful.', 'balanced, fair and sociable; looks for harmony and dislikes conflict.', 'intense, private and determined; feels deeply and keeps its own counsel.', 'hopeful, honest and freedom-loving; drawn to learning, travel and meaning.', 'disciplined, ambitious and patient; works steadily towards long-term goals.', 'independent, thoughtful and unconventional; cares about ideas and friends.', 'gentle, imaginative and sensitive; intuitive and quick to absorb the mood around.'],
    ['तेज़, साहसी और सीधे; मन जल्दी चलता है और इंतज़ार पसंद नहीं।', 'स्थिर, धैर्यवान और आराम-पसंद; सुरक्षा, भोजन, धन और वफ़ादारी को महत्व देते हैं।', 'जिज्ञासु, बातूनी और ढलने वाले; मन को विविधता, सीखना और बातचीत पसंद है।', 'देखभाल करने वाले, भावुक और रक्षक; घर, परिवार और यादों से गहरा जुड़ाव।', 'गर्वीले, गर्मजोशी वाले और उदार; सम्मान चाहते हैं और नेतृत्व पसंद है।', 'सावधान, व्यावहारिक और विश्लेषक; बारीकियाँ देखते हैं और उपयोगी बनना चाहते हैं।', 'संतुलित, न्यायप्रिय और मिलनसार; सामंजस्य ढूँढते हैं और टकराव नापसंद है।', 'तीव्र, गोपनीय और दृढ़; गहराई से महसूस करते हैं और अपनी बात अपने पास रखते हैं।', 'आशावादी, ईमानदार और स्वतंत्रता-प्रेमी; सीखने, यात्रा और अर्थ की ओर खिंचाव।', 'अनुशासित, महत्वाकांक्षी और धैर्यवान; लंबे लक्ष्यों की ओर लगातार काम करते हैं।', 'स्वतंत्र, विचारशील और अलग सोच वाले; विचारों और मित्रों की परवाह करते हैं।', 'कोमल, कल्पनाशील और संवेदनशील; सहज-बोध वाले और आसपास का माहौल जल्दी महसूस करते हैं।'],
    ['দ্রুত, সাহসী ও সরাসরি; মন দ্রুত চলে, অপেক্ষা পছন্দ করে না।', 'স্থির, ধৈর্যশীল ও আরামপ্রিয়; নিরাপত্তা, খাবার, অর্থ ও বিশ্বস্ততাকে মূল্য দেয়।', 'কৌতূহলী, বাকপটু ও মানিয়ে নিতে পারে; মন বৈচিত্র্য, শেখা ও কথাবার্তা ভালোবাসে।', 'যত্নশীল, আবেগপ্রবণ ও রক্ষাকারী; ঘর, পরিবার ও স্মৃতির সঙ্গে গভীর টান।', 'গর্বিত, উষ্ণ ও উদার; সম্মান চায় এবং নেতৃত্ব ভালোবাসে।', 'সতর্ক, ব্যবহারিক ও বিশ্লেষণধর্মী; খুঁটিনাটি লক্ষ্য করে, কাজে লাগতে চায়।', 'সুষম, ন্যায়পরায়ণ ও মিশুকে; সামঞ্জস্য খোঁজে, দ্বন্দ্ব অপছন্দ করে।', 'তীব্র, গোপনীয় ও দৃঢ়; গভীরভাবে অনুভব করে এবং নিজের কথা নিজের কাছে রাখে।', 'আশাবাদী, সৎ ও স্বাধীনতাপ্রিয়; শেখা, ভ্রমণ ও অর্থের দিকে টান।', 'শৃঙ্খলাপরায়ণ, উচ্চাকাঙ্ক্ষী ও ধৈর্যশীল; দীর্ঘমেয়াদি লক্ষ্যে ধীরে ধীরে এগোয়।', 'স্বাধীন, চিন্তাশীল ও ব্যতিক্রমী; ধারণা ও বন্ধুদের কথা ভাবে।', 'কোমল, কল্পনাপ্রবণ ও সংবেদনশীল; অন্তর্দৃষ্টিসম্পন্ন, আশপাশের মেজাজ দ্রুত টের পায়।'],
    ['tez, saahsi aur seedhe; man jaldi chalta hai aur intezaar pasand nahi.', 'sthir, dhairyavaan aur aaram-pasand; suraksha, bhojan, dhan aur wafadari ko mahatva dete hain.', 'jigyasu, baatuni aur dhalne wale; man ko vividhta, seekhna aur baatcheet pasand hai.', 'dekhbhal karne wale, bhaavuk aur rakshak; ghar, parivar aur yaadon se gehra judaav.', 'garveele, garmjoshi wale aur udaar; samman chahte hain aur netritva pasand hai.', 'saavdhan, vyavaharik aur vishleshak; baariqiyan dekhte hain aur upyogi banna chahte hain.', 'santulit, nyaypriya aur milansaar; saamanjasya dhundhte hain aur takraav napasand hai.', 'teevra, gopniya aur dridh; gehrayi se mehsoos karte hain aur apni baat apne paas rakhte hain.', 'aashavadi, imaandar aur swatantrata-premi; seekhne, yatra aur arth ki or khinchav.', 'anushasit, mahatvakanshi aur dhairyavaan; lambe lakshyon ki or lagatar kaam karte hain.', 'swatantra, vicharsheel aur alag soch wale; vicharon aur mitron ki parwah karte hain.', 'komal, kalpanasheel aur samvedansheel; sahaj-bodh wale aur aaspaas ka mahaul jaldi mehsoos karte hain.']);

  // ---- Moon today (Chandra gochara), Tara bala, Chandrashtama ---------------
  K('xMoonTodayTitle', 'Your Moon today', 'आज आपका चंद्रमा', 'আজ আপনার চন্দ্র', 'Aaj aapka Chandrama');
  K('xMoonToday',
    'Today the Moon moves through {sign}, which is house {h} counted from your Moon sign. Traditionally this brings: {result}',
    'आज चंद्रमा {sign} में है, जो आपकी चंद्र राशि से {h}वाँ भाव है। परंपरा के अनुसार इसका फल: {result}',
    'আজ চন্দ্র {sign} রাশিতে, যা আপনার চন্দ্র রাশি থেকে {h} নম্বর ভাব। ঐতিহ্য অনুযায়ী এর ফল: {result}',
    'Aaj Chandrama {sign} mein hai, jo aapki Chandra rashi se {h}va bhav hai. Parampara ke anusar iska phal: {result}');
  K('xMoonPeriod',
    'In this period the Moon changes sign about every two and a quarter days, so its effect is a daily background and not the main story. The slow planets set the main tone.',
    'इस अवधि में चंद्रमा लगभग सवा दो दिन में राशि बदलता है, इसलिए उसका असर रोज़ का पृष्ठभूमि है, मुख्य कहानी नहीं। मुख्य स्वर धीमे ग्रह तय करते हैं।',
    'এই সময়ে চন্দ্র প্রায় সওয়া দুই দিনে রাশি বদলায়, তাই তার প্রভাব প্রতিদিনের পটভূমি, মূল গল্প নয়। মূল সুর ঠিক করে ধীরগতির গ্রহেরা।',
    'Is avadhi mein Chandrama lagbhag sawa do din mein rashi badalta hai, isliye uska asar roz ki prishthbhoomi hai, mukhya kahani nahi. Mukhya swar dheemi gati ke graha tay karte hain.');
  K('xChandra',
    ['comfort, good food and good company.', 'small money leaks and careless speech; think before you speak.', 'quick small wins and help from brothers, sisters or neighbours.', 'a restless mind and unease at home; keep things simple.', 'plans may hit snags and spirits can dip; stay patient with children and studies.', 'better health and rivals lose their edge.', 'warmth with partners and shared meals.', 'Chandrashtama: an uneasy mind, a risk of quarrels and accidents; avoid new starts and big decisions.', 'tiredness and minor setbacks; luck needs more effort.', 'work goes smoothly and seniors are receptive.', 'gains and good news; among the happiest days.', 'rising expenses and a tired mind; save energy and money.'],
    ['आराम, अच्छा भोजन और अच्छा साथ।', 'छोटे खर्च और बेपरवाह बोल; बोलने से पहले सोचें।', 'छोटी-छोटी जीतें और भाई-बहनों या पड़ोसियों से मदद।', 'बेचैन मन और घर में असहजता; बातें सरल रखें।', 'योजनाओं में अड़चन और मन उदास हो सकता है; बच्चों और पढ़ाई के मामले में धैर्य रखें।', 'सेहत बेहतर और विरोधी कमज़ोर।', 'साथी के साथ गर्मजोशी और साथ भोजन।', 'चंद्राष्टम: बेचैन मन, झगड़े और दुर्घटना का जोखिम; नई शुरुआत और बड़े फैसले टालें।', 'थकान और छोटी रुकावटें; भाग्य के लिए ज़्यादा मेहनत चाहिए।', 'काम सहज चलता है और बड़े लोग अनुकूल रहते हैं।', 'लाभ और अच्छी खबर; सबसे अच्छे दिनों में से एक।', 'खर्च बढ़ते हैं और मन थका रहता है; ऊर्जा और पैसा बचाएँ।'],
    ['আরাম, ভালো খাবার ও ভালো সঙ্গ।', 'ছোটখাটো খরচ ও অসতর্ক কথা; বলার আগে ভাবুন।', 'ছোট ছোট সাফল্য এবং ভাইবোন বা প্রতিবেশীর সাহায্য।', 'অস্থির মন ও ঘরে অস্বস্তি; সবকিছু সহজ রাখুন।', 'পরিকল্পনায় বাধা আসতে পারে, মন খারাপ হতে পারে; সন্তান ও পড়াশোনায় ধৈর্য রাখুন।', 'স্বাস্থ্য ভালো এবং শত্রু দুর্বল।', 'সঙ্গীর সঙ্গে উষ্ণতা ও একসঙ্গে খাওয়া।', 'চন্দ্রাষ্টম: অস্থির মন, ঝগড়া ও দুর্ঘটনার ঝুঁকি; নতুন শুরু ও বড় সিদ্ধান্ত এড়ান।', 'ক্লান্তি ও ছোট বাধা; ভাগ্যের জন্য বেশি পরিশ্রম লাগে।', 'কাজ মসৃণ চলে এবং বড়রা অনুকূল থাকেন।', 'লাভ ও ভালো খবর; সবচেয়ে ভালো দিনগুলির একটি।', 'খরচ বাড়ে ও মন ক্লান্ত থাকে; শক্তি ও টাকা বাঁচান।'],
    ['aaram, achha bhojan aur achha saath.', 'chhote kharch aur beparwah bol; bolne se pehle sochein.', 'chhoti-chhoti jeet aur bhai-behnon ya padosiyon se madad.', 'bechain man aur ghar mein asahajta; baatein saral rakhein.', 'yojanaon mein adchan aur man udaas ho sakta hai; bachchon aur padhai mein dhairya rakhein.', 'sehat behtar aur virodhi kamzor.', 'saathi ke saath garmjoshi aur saath bhojan.', 'Chandrashtama: bechain man, jhagde aur durghatna ka jokhim; nayi shuruaat aur bade faisle taalein.', 'thakaan aur chhoti rukawatein; bhagya ke liye zyada mehnat chahiye.', 'kaam sahaj chalta hai aur bade log anukool rehte hain.', 'laabh aur achhi khabar; sabse achhe dinon mein se ek.', 'kharch badhte hain aur man thaka rehta hai; urja aur paisa bachayein.']);
  K('xChandraFlag',
    'Chandrashtama: the Moon is in the 8th house from your Moon sign. Tradition advises avoiding new beginnings, long journeys, signing contracts and heated arguments. Routine work can go on.',
    'चंद्राष्टम: चंद्रमा आपकी चंद्र राशि से आठवें भाव में है। परंपरा नई शुरुआत, लंबी यात्रा, अनुबंध पर हस्ताक्षर और गरम बहस से बचने को कहती है। रोज़ का काम चल सकता है।',
    'চন্দ্রাষ্টম: চন্দ্র আপনার চন্দ্র রাশি থেকে অষ্টম ভাবে। ঐতিহ্য নতুন শুরু, দীর্ঘ যাত্রা, চুক্তিতে সই ও উত্তপ্ত তর্ক এড়াতে বলে। নিত্যকাজ চলতে পারে।',
    'Chandrashtama: Chandrama aapki Chandra rashi se aathven bhav mein hai. Parampara nayi shuruaat, lambi yatra, anubandh par hastakshar aur garam bahas se bachne ko kehti hai. Roz ka kaam chal sakta hai.');
  K('xChandraDays', ' This falls on about {days} day(s) of this period.', ' यह इस अवधि के लगभग {days} दिन पड़ता है।', ' এটি এই সময়ের প্রায় {days} দিন পড়ে।', ' Yeh is avadhi ke lagbhag {days} din padta hai.');
  K('xTaraMeaning',
    ['Janma: mixed; look after your health and keep the day simple.', 'Sampat: good for money matters and gains.', 'Vipat: obstacles are likely; postpone risky tasks.', 'Kshema: peaceful and safe; good for health and home.', 'Pratyari: hurdles and opposition; avoid conflicts.', 'Sadhana: good for finishing work and for success.', 'Naidhana (Vadha): the hardest star; avoid starting anything important.', 'Mitra: helpful people and good relationships.', 'Parama Mitra: very supportive; good for important work.'],
    ['जन्म: मिश्रित; सेहत का ध्यान रखें और दिन सरल रखें।', 'संपत: धन के मामलों और लाभ के लिए अच्छा।', 'विपत: रुकावटें संभव; जोखिम वाले काम टालें।', 'क्षेम: शांत और सुरक्षित; सेहत और घर के लिए अच्छा।', 'प्रत्यरि: अड़चनें और विरोध; टकराव से बचें।', 'साधना: काम पूरा करने और सफलता के लिए अच्छा।', 'नैधन (वध): सबसे कठिन तारा; कोई महत्वपूर्ण काम शुरू न करें।', 'मित्र: मददगार लोग और अच्छे रिश्ते।', 'परम मित्र: बहुत सहयोगी; ज़रूरी काम के लिए अच्छा।'],
    ['জন্ম: মিশ্র; স্বাস্থ্যের যত্ন নিন, দিনটি সরল রাখুন।', 'সম্পৎ: অর্থ ও লাভের জন্য ভালো।', 'বিপৎ: বাধা সম্ভব; ঝুঁকির কাজ পিছিয়ে দিন।', 'ক্ষেম: শান্ত ও নিরাপদ; স্বাস্থ্য ও ঘরের জন্য ভালো।', 'প্রত্যরি: বাধা ও বিরোধ; সংঘাত এড়ান।', 'সাধনা: কাজ শেষ করা ও সাফল্যের জন্য ভালো।', 'নৈধন (বধ): সবচেয়ে কঠিন তারা; গুরুত্বপূর্ণ কিছু শুরু করবেন না।', 'মিত্র: সহায়ক মানুষ ও ভালো সম্পর্ক।', 'পরম মিত্র: খুব সহায়ক; জরুরি কাজের জন্য ভালো।'],
    ['Janma: mishrit; sehat ka dhyan rakhein aur din saral rakhein.', 'Sampat: dhan ke maamlon aur laabh ke liye achha.', 'Vipat: rukawatein sambhav; jokhim wale kaam taalein.', 'Kshema: shaant aur surakshit; sehat aur ghar ke liye achha.', 'Pratyari: adchane aur virodh; takraav se bachein.', 'Sadhana: kaam poora karne aur safalta ke liye achha.', 'Naidhana (Vadha): sabse kathin tara; koi mahatvapurn kaam shuru na karein.', 'Mitra: madadgaar log aur achhe rishte.', 'Parama Mitra: bahut sahyogi; zaroori kaam ke liye achha.']);
  K('xTaraToday', 'Tara bala today: {name}', 'आज का तारा बल: {name}', 'আজকের তারা বল: {name}', 'Aaj ka Tara bal: {name}');
  K('xBgDay', "Today's Moon and Tara bala (see \"Your Moon today\") add the same background to every area. The differences between areas come from the planets that stand for each area.", 'आज का चंद्रमा और तारा बल ("आज आपका चंद्रमा" देखें) हर क्षेत्र को वही पृष्ठभूमि देते हैं। क्षेत्रों के बीच अंतर हर क्षेत्र के कारक ग्रहों से आता है।', 'আজকের চন্দ্র ও তারা বল ("আজ আপনার চন্দ্র" দেখুন) সব ক্ষেত্রে একই পটভূমি দেয়। ক্ষেত্রগুলির মধ্যে পার্থক্য আসে প্রতিটি ক্ষেত্রের কারক গ্রহ থেকে।', 'Aaj ka Chandrama aur Tara bal ("Aaj aapka Chandrama" dekhein) har kshetra ko wahi prishthbhoomi dete hain. Kshetron ke beech antar har kshetra ke karak grahon se aata hai.');
  K('xBgLong', 'The slow planets (Jupiter, Saturn, Rahu and Ketu) set the background for this period. The differences between areas come from the planets that stand for each area.', 'इस अवधि की पृष्ठभूमि धीमे ग्रह (गुरु, शनि, राहु, केतु) तय करते हैं। क्षेत्रों के बीच अंतर हर क्षेत्र के कारक ग्रहों से आता है।', 'এই সময়ের পটভূমি ঠিক করে ধীরগতির গ্রহ (বৃহস্পতি, শনি, রাহু, কেতু)। ক্ষেত্রগুলির মধ্যে পার্থক্য আসে প্রতিটি ক্ষেত্রের কারক গ্রহ থেকে।', 'Is avadhi ki prishthbhoomi dheeme graha (Guru, Shani, Rahu, Ketu) tay karte hain. Kshetron ke beech antar har kshetra ke karak grahon se aata hai.');

  // ---- Reasons: what each planet stands for and what it can bring ------------
  K('xTr',
    '{planet} (stands for {sig}) is in house {h} from your Moon: {fav}.{bav}{role} {effect}',
    '{planet} ({sig} का कारक) आपकी चंद्र राशि से {h}वें भाव में है: {fav}।{bav}{role} {effect}',
    '{planet} ({sig}-এর কারক) আপনার চন্দ্র রাশি থেকে {h} নম্বর ভাবে: {fav}।{bav}{role} {effect}',
    '{planet} ({sig} ka karak) aapki Chandra rashi se {h}ve bhav mein hai: {fav}.{bav}{role} {effect}');
  K('xTrBav', ' It holds {bav} of its own Ashtakavarga points in that sign.', ' उस राशि में इसके अपने अष्टकवर्ग के {bav} अंक हैं।', ' ওই রাশিতে এর নিজের অষ্টকবর্গের {bav} পয়েন্ট আছে।', ' Us rashi mein iske apne Ashtakavarga ke {bav} ank hain.');
  K('xRole_karaka', ' It is a natural significator of {area}, so it counts most here.', ' यह {area} का प्राकृतिक कारक है, इसलिए यहाँ सबसे ज़्यादा गिना जाता है।', ' এটি {area}-এর স্বাভাবিক কারক, তাই এখানে সবচেয়ে বেশি গুরুত্ব পায়।', ' Yeh {area} ka prakritik karak hai, isliye yahan sabse zyada ginaa jaata hai.');
  K('xRole_ruler', ' It rules a house linked to {area}, so it counts more here.', ' यह {area} से जुड़े भाव का स्वामी है, इसलिए यहाँ ज़्यादा गिना जाता है।', ' এটি {area}-এর সঙ্গে যুক্ত ভাবের অধিপতি, তাই এখানে বেশি গুরুত্ব পায়।', ' Yeh {area} se jude bhav ka swami hai, isliye yahan zyada ginaa jaata hai.');
  K('xRole_moves', ' It is passing through a house linked to {area}, so it counts more here.', ' यह {area} से जुड़े भाव से गुज़र रहा है, इसलिए यहाँ ज़्यादा गिना जाता है।', ' এটি {area}-এর সঙ্গে যুক্ত ভাব দিয়ে যাচ্ছে, তাই এখানে বেশি গুরুত্ব পায়।', ' Yeh {area} se jude bhav se guzar raha hai, isliye yahan zyada ginaa jaata hai.');
  K('xRole_general', ' It touches every area a little.', ' यह हर क्षेत्र को थोड़ा-थोड़ा छूता है।', ' এটি সব ক্ষেত্রকে অল্প অল্প ছোঁয়।', ' Yeh har kshetra ko thoda-thoda chhoota hai.');
  K('xEffGood', 'What this can bring: {text}.', 'इसका संभावित फल: {text}।', 'এর সম্ভাব্য ফল: {text}।', 'Iska sambhavit phal: {text}.');
  K('xEffBad', 'What this can bring: {text}.', 'इसका संभावित फल: {text}।', 'এর সম্ভাব্য ফল: {text}।', 'Iska sambhavit phal: {text}.');
  K('xPGood',
    ['confidence, recognition and help from people in authority', 'a calm mind, good moods and support from women and the public', 'energy, courage and the push to get things done', 'clear thinking, good talks and smart deals', 'wise advice, growth, luck and help from teachers or elders', 'affection, comfort, charm and pleasant company', 'steady progress through patience and hard work', 'unexpected openings and chances through new or foreign contacts', 'clarity through letting go, and quiet insight'],
    ['आत्मविश्वास, पहचान और बड़े लोगों से मदद', 'शांत मन, अच्छा मिज़ाज और स्त्रियों व जनता का साथ', 'ऊर्जा, साहस और काम निपटाने की ताकत', 'साफ़ सोच, अच्छी बातचीत और समझदारी भरे सौदे', 'सही सलाह, वृद्धि, भाग्य और गुरुजनों या बड़ों की मदद', 'स्नेह, आराम, आकर्षण और सुखद साथ', 'धैर्य और मेहनत से स्थिर प्रगति', 'नए या विदेशी संपर्कों से अनपेक्षित अवसर', 'छोड़ देने से स्पष्टता और शांत अंतर्दृष्टि'],
    ['আত্মবিশ্বাস, স্বীকৃতি ও ক্ষমতাবানদের সাহায্য', 'শান্ত মন, ভালো মেজাজ এবং নারী ও জনসাধারণের সমর্থন', 'শক্তি, সাহস ও কাজ শেষ করার জোর', 'পরিষ্কার চিন্তা, ভালো আলাপ ও বুদ্ধিমান লেনদেন', 'সঠিক পরামর্শ, বৃদ্ধি, ভাগ্য এবং গুরু বা বড়দের সাহায্য', 'স্নেহ, আরাম, আকর্ষণ ও মনোরম সঙ্গ', 'ধৈর্য ও পরিশ্রমে ধীর স্থির অগ্রগতি', 'নতুন বা বিদেশি যোগাযোগে অপ্রত্যাশিত সুযোগ', 'ছেড়ে দেওয়ার মাধ্যমে স্পষ্টতা ও শান্ত অন্তর্দৃষ্টি'],
    ['aatmvishwas, pehchan aur bade logon se madad', 'shaant man, achha mizaaj aur striyon va janta ka saath', 'urja, saahas aur kaam nipatane ki taakat', 'saaf soch, achhi baatcheet aur samajhdaari bhare saude', 'sahi salaah, vriddhi, bhagya aur gurujanon ya badon ki madad', 'sneh, aaram, aakarshan aur sukhad saath', 'dhairya aur mehnat se sthir pragati', 'naye ya videshi samparkon se anapekshit avsar', 'chhod dene se spashtata aur shaant antardrishti']);
  K('xPBad',
    ['ego clashes, pressure from people in authority and low energy', 'a restless mind, mood swings and worry about family or health', 'anger, haste, arguments and a risk of minor injury', 'confusion, miscommunication and careless mistakes', 'over-promising, delays in advice or help, and weight gain or overspending', 'overspending, mixed feelings in relationships and laziness', 'delays, heavy responsibility, tiredness and a feeling of being stuck', 'confusion, sudden turns and scattered focus', 'loss of interest, hidden worries and a feeling of distance'],
    ['अहं का टकराव, बड़े लोगों का दबाव और कम ऊर्जा', 'बेचैन मन, मिज़ाज में उतार-चढ़ाव और परिवार या सेहत की चिंता', 'गुस्सा, जल्दबाज़ी, बहस और मामूली चोट का जोखिम', 'उलझन, ग़लतफ़हमी और लापरवाही की ग़लतियाँ', 'बढ़ा-चढ़ाकर वादे, सलाह या मदद में देरी, और वज़न या खर्च बढ़ना', 'ज़्यादा खर्च, रिश्तों में उलझे भाव और आलस', 'देरी, भारी ज़िम्मेदारी, थकान और अटके होने का एहसास', 'उलझन, अचानक मोड़ और बिखरा ध्यान', 'रुचि घटना, छिपी चिंताएँ और दूरी का एहसास'],
    ['অহংকারের সংঘাত, ক্ষমতাবানদের চাপ ও কম শক্তি', 'অস্থির মন, মেজাজের ওঠানামা এবং পরিবার বা স্বাস্থ্য নিয়ে দুশ্চিন্তা', 'রাগ, তাড়াহুড়ো, তর্ক ও ছোট আঘাতের ঝুঁকি', 'বিভ্রান্তি, ভুল বোঝাবুঝি ও অসতর্ক ভুল', 'বেশি প্রতিশ্রুতি, পরামর্শ বা সাহায্যে দেরি এবং ওজন বা খরচ বাড়া', 'অতিরিক্ত খরচ, সম্পর্কে মিশ্র অনুভূতি ও আলস্য', 'দেরি, ভারী দায়িত্ব, ক্লান্তি এবং আটকে থাকার অনুভূতি', 'বিভ্রান্তি, হঠাৎ মোড় ও ছড়ানো মনোযোগ', 'আগ্রহ কমা, লুকানো দুশ্চিন্তা ও দূরত্বের অনুভূতি'],
    ['aham ka takraav, bade logon ka dabaav aur kam urja', 'bechain man, mizaaj mein utaar-chadhaav aur parivar ya sehat ki chinta', 'gussa, jaldbaazi, bahas aur maamuli chot ka jokhim', 'uljhan, galatfehmi aur laparwahi ki galtiyan', 'badha-chadhakar vaade, salaah ya madad mein deri, aur vazan ya kharch badhna', 'zyada kharch, rishton mein uljhe bhaav aur aalas', 'deri, bhaari zimmedaari, thakaan aur atke hone ka ehsaas', 'uljhan, achanak mod aur bikhra dhyan', 'ruchi ghatna, chhipi chintayein aur doori ka ehsaas']);
  K('xDayLordVara',
    'Today is {weekday}, so {planet} rules the day. In your chart {planet} is {state}.{link}',
    'आज {weekday} है, इसलिए दिन का स्वामी {planet} है। आपकी कुंडली में {planet} {state}।{link}',
    'আজ {weekday}, তাই দিনের অধিপতি {planet}। আপনার কুণ্ডলীতে {planet} {state}।{link}',
    'Aaj {weekday} hai, isliye din ka swami {planet} hai. Aapki kundali mein {planet} {state}.{link}');
  K('xDayLordNak',
    'The Moon is in the star {nak}, which is ruled by {planet}. In your chart {planet} is {state}.{link}',
    'चंद्रमा {nak} नक्षत्र में है, जिसका स्वामी {planet} है। आपकी कुंडली में {planet} {state}।{link}',
    'চন্দ্র {nak} নক্ষত্রে, যার অধিপতি {planet}। আপনার কুণ্ডলীতে {planet} {state}।{link}',
    'Chandrama {nak} nakshatra mein hai, jiska swami {planet} hai. Aapki kundali mein {planet} {state}.{link}');
  K('xStateGood', 'well placed (it tends to help)', 'अच्छी स्थिति में है (सहायक रहता है)', 'ভালো অবস্থানে (সাহায্য করে)', 'achhi sthiti mein hai (sahayak rehta hai)');
  K('xStateBad', 'under strain (it tends to bring friction)', 'दबाव में है (रुकावट लाता है)', 'চাপে আছে (বাধা আনে)', 'dabaav mein hai (rukawat laata hai)');
  K('xStateMid', 'neither strong nor weak', 'न बहुत मज़बूत, न कमज़ोर', 'খুব শক্তিশালীও নয়, দুর্বলও নয়', 'na bahut mazboot, na kamzor');
  K('xLinkYes', ' It rules or signifies this area, so it counts more here.', ' यह इस क्षेत्र का स्वामी या कारक है, इसलिए यहाँ ज़्यादा गिना जाता है।', ' এটি এই ক্ষেত্রের অধিপতি বা কারক, তাই এখানে বেশি গুরুত্ব পায়।', ' Yeh is kshetra ka swami ya karak hai, isliye yahan zyada ginaa jaata hai.');
  K('xLinkNo', ' It has only a general influence on this area.', ' इस क्षेत्र पर इसका केवल सामान्य प्रभाव है।', ' এই ক্ষেত্রে এর প্রভাব কেবল সাধারণ।', ' Is kshetra par iska sirf saamanya prabhav hai.');

  // ---- "What this can look like" (one for each area and mood) ---------------
  K('xExHead', 'What this can look like (a tendency, not a promise):', 'यह कैसा दिख सकता है (प्रवृत्ति, वादा नहीं):', 'এটি কেমন দেখাতে পারে (প্রবণতা, প্রতিশ্রুতি নয়):', 'Yeh kaisa dikh sakta hai (pravritti, vaada nahi):');
  // each: [supportive, mixed, testing]
  K('xEx_career',
    ['a task gets noticed, a senior backs your idea, or a good offer or opening comes up.', 'some days go smoothly and others stall; a delay or a mixed reply is possible, so keep records and double-check before you commit.', 'a project may run slower than planned, a boss or client may be hard to please, or an offer may need a closer look before you say yes.'],
    ['कोई काम सराहा जाता है, कोई वरिष्ठ आपके विचार का साथ देता है, या अच्छा प्रस्ताव या अवसर आता है।', 'कुछ दिन आसानी से जाते हैं और कुछ अटकते हैं; देरी या मिला-जुला जवाब संभव है, इसलिए रिकॉर्ड रखें और हाँ कहने से पहले दोबारा जाँचें।', 'कोई प्रोजेक्ट योजना से धीमा चल सकता है, बॉस या ग्राहक को खुश करना कठिन हो सकता है, या हाँ कहने से पहले किसी प्रस्ताव को ध्यान से परखना पड़ सकता है।'],
    ['কোনো কাজ প্রশংসা পায়, কোনো ঊর্ধ্বতন আপনার ধারণার পাশে দাঁড়ান, অথবা ভালো প্রস্তাব বা সুযোগ আসে।', 'কিছু দিন মসৃণ যায়, কিছু দিন আটকে থাকে; দেরি বা মিশ্র উত্তর সম্ভব, তাই রেকর্ড রাখুন এবং হ্যাঁ বলার আগে আবার দেখে নিন।', 'কোনো প্রকল্প পরিকল্পনার চেয়ে ধীরে চলতে পারে, বস বা ক্লায়েন্টকে খুশি করা কঠিন হতে পারে, অথবা হ্যাঁ বলার আগে কোনো প্রস্তাব ভালো করে দেখতে হতে পারে।'],
    ['koi kaam saraha jaata hai, koi varishth aapke vichar ka saath deta hai, ya achha prastav ya avsar aata hai.', 'kuch din aasani se jaate hain aur kuch atakte hain; deri ya mila-jula jawab sambhav hai, isliye record rakhein aur haan kehne se pehle dobara jaanchein.', 'koi project yojana se dheema chal sakta hai, boss ya customer ko khush karna kathin ho sakta hai, ya haan kehne se pehle kisi prastav ko dhyan se parakhna pad sakta hai.']);
  K('xEx_wealth',
    ['income arrives on time, a payment gets cleared, or a saving plan works.', 'money comes and goes in similar amounts; track your spending before any big purchase.', 'unexpected expenses, delayed payments or a tempting but risky money idea; keep a buffer and avoid lending or borrowing.'],
    ['आय समय पर आती है, कोई भुगतान निपटता है, या बचत की योजना काम करती है।', 'पैसा आता और जाता लगभग बराबर है; बड़ी खरीद से पहले खर्च का हिसाब रखें।', 'अचानक खर्च, भुगतान में देरी या लुभावना पर जोखिम भरा पैसे का विचार; कुछ पैसा सुरक्षित रखें और उधार देने-लेने से बचें।'],
    ['আয় সময়মতো আসে, কোনো পাওনা মেটে, বা সঞ্চয় পরিকল্পনা কাজ করে।', 'টাকা আসে-যায় প্রায় সমান; বড় কেনাকাটার আগে খরচের হিসাব রাখুন।', 'হঠাৎ খরচ, পাওনা পেতে দেরি বা লোভনীয় কিন্তু ঝুঁকিপূর্ণ টাকার ধারণা; কিছু টাকা জমা রাখুন, ধার দেওয়া-নেওয়া এড়ান।'],
    ['aay samay par aati hai, koi bhugtan nipatta hai, ya bachat ki yojana kaam karti hai.', 'paisa aata aur jaata lagbhag barabar hai; badi kharid se pehle kharch ka hisaab rakhein.', 'achanak kharch, bhugtan mein deri ya lubhavna par jokhim bhara paise ka vichar; kuch paisa surakshit rakhein aur udhaar dene-lene se bachein.']);
  K('xEx_love',
    ['warm conversations, a message from someone special, or an easy meeting.', 'affection is there but moods change; clear and kind talk helps.', 'small misunderstandings, silence or mood swings; speak gently and avoid arguing over messages.'],
    ['गर्मजोशी भरी बातें, किसी ख़ास का संदेश, या आसान मुलाक़ात।', 'स्नेह है पर मिज़ाज बदलता है; साफ़ और प्यार भरी बात मदद करती है।', 'छोटी ग़लतफ़हमियाँ, चुप्पी या मिज़ाज का उतार-चढ़ाव; नरमी से बोलें और संदेशों पर बहस से बचें।'],
    ['উষ্ণ কথাবার্তা, বিশেষ কারও বার্তা, বা সহজ দেখা।', 'স্নেহ আছে কিন্তু মেজাজ বদলায়; পরিষ্কার ও মিষ্টি কথা সাহায্য করে।', 'ছোট ভুল বোঝাবুঝি, নীরবতা বা মেজাজের ওঠানামা; নরমভাবে বলুন এবং বার্তা নিয়ে তর্ক এড়ান।'],
    ['garmjoshi bhari baatein, kisi khaas ka sandesh, ya aasaan mulaqaat.', 'sneh hai par mizaaj badalta hai; saaf aur pyaar bhari baat madad karti hai.', 'chhoti galatfehmiyan, chuppi ya mizaaj ka utaar-chadhaav; narmi se bolein aur sandeshon par bahas se bachein.']);
  K('xEx_marriage',
    ['understanding with your partner grows, or a serious talk or proposal goes well.', 'support and disagreement both appear; patience over small matters keeps things calm.', 'differences or delays in decisions about marriage or partnership; avoid ultimatums and listen first.'],
    ['साथी के साथ समझ बढ़ती है, या गंभीर बातचीत या प्रस्ताव अच्छा जाता है।', 'सहयोग और असहमति दोनों दिखते हैं; छोटी बातों में धैर्य से माहौल शांत रहता है।', 'विवाह या साझेदारी के फैसलों में मतभेद या देरी; अल्टीमेटम से बचें और पहले सुनें।'],
    ['সঙ্গীর সঙ্গে বোঝাপড়া বাড়ে, বা গুরুত্বপূর্ণ আলোচনা বা প্রস্তাব ভালো যায়।', 'সমর্থন ও মতভেদ দুটোই দেখা যায়; ছোট বিষয়ে ধৈর্য রাখলে পরিবেশ শান্ত থাকে।', 'বিবাহ বা অংশীদারি সিদ্ধান্তে মতভেদ বা দেরি; চূড়ান্ত দাবি এড়ান, আগে শুনুন।'],
    ['saathi ke saath samajh badhti hai, ya gambhir baatcheet ya prastav achha jaata hai.', 'sahyog aur asahmati dono dikhte hain; chhoti baaton mein dhairya se mahaul shaant rehta hai.', 'vivah ya saajhedaari ke faislon mein matbhed ya deri; ultimatum se bachein aur pehle sunein.']);
  K('xEx_family',
    ['time with family is peaceful and a home matter gets settled.', 'some warmth and some friction; small household decisions may need a second talk.', 'family tension, an elder\'s worry or a home repair cost; keep your tone soft and avoid old arguments.'],
    ['परिवार के साथ समय शांत रहता है और घर का कोई मामला सुलझता है।', 'कुछ अपनापन और कुछ खटपट; घर के छोटे फैसलों पर दूसरी बार बात करनी पड़ सकती है।', 'पारिवारिक तनाव, किसी बड़े की चिंता या घर की मरम्मत का खर्च; लहजा नरम रखें और पुरानी बहस न छेड़ें।'],
    ['পরিবারের সঙ্গে সময় শান্তিতে কাটে এবং ঘরের কোনো বিষয় মেটে।', 'কিছু আপনজনের উষ্ণতা, কিছু খটমট; ঘরের ছোট সিদ্ধান্তে দ্বিতীয়বার কথা বলতে হতে পারে।', 'পারিবারিক টানাপোড়েন, কোনো বড়র দুশ্চিন্তা বা ঘর মেরামতের খরচ; সুর নরম রাখুন, পুরনো তর্ক তুলবেন না।'],
    ['parivar ke saath samay shaant rehta hai aur ghar ka koi maamla suljhta hai.', 'kuch apnapan aur kuch khatpat; ghar ke chhote faislon par doosri baar baat karni pad sakti hai.', 'parivarik tanaav, kisi bade ki chinta ya ghar ki marammat ka kharch; lehja narm rakhein aur purani bahas na chhedein.']);
  K('xEx_health',
    ['energy is steady and routines are easy to keep.', 'energy goes up and down; regular sleep and meals matter.', 'tiredness, stress or small aches are more likely; slow down, rest, and see a doctor for anything that worries you.'],
    ['ऊर्जा स्थिर रहती है और दिनचर्या निभाना आसान होता है।', 'ऊर्जा ऊपर-नीचे होती है; नियमित नींद और भोजन ज़रूरी है।', 'थकान, तनाव या छोटे दर्द ज़्यादा संभव हैं; रफ़्तार घटाएँ, आराम करें, और जो चिंता दे उसके लिए डॉक्टर को दिखाएँ।'],
    ['শক্তি স্থির থাকে এবং নিয়ম মানা সহজ হয়।', 'শক্তি ওঠানামা করে; নিয়মিত ঘুম ও খাওয়া জরুরি।', 'ক্লান্তি, চাপ বা ছোট ব্যথা বেশি হতে পারে; গতি কমান, বিশ্রাম নিন, দুশ্চিন্তার কিছু হলে ডাক্তার দেখান।'],
    ['urja sthir rehti hai aur dincharya nibhana aasaan hota hai.', 'urja upar-neeche hoti hai; niyamit neend aur bhojan zaroori hai.', 'thakaan, tanaav ya chhote dard zyada sambhav hain; raftaar ghatayein, aaram karein, aur jo chinta de uske liye doctor ko dikhayein.']);
  K('xEx_education',
    ['study flows, concentration is good, and results or a skill test go well.', 'good days and distracted days; short, regular study sessions work better than long ones.', 'focus slips or a topic feels heavy; revise earlier work, ask for help and avoid last-minute cramming.'],
    ['पढ़ाई बहती है, एकाग्रता अच्छी रहती है, और नतीजे या कौशल परीक्षा अच्छे जाते हैं।', 'अच्छे दिन और भटके दिन; लंबे सत्रों से छोटे नियमित सत्र बेहतर हैं।', 'ध्यान फिसलता है या कोई विषय भारी लगता है; पुराना दोहराएँ, मदद माँगें और आख़िरी वक़्त की रटाई से बचें।'],
    ['পড়াশোনা এগোয়, মনোযোগ ভালো থাকে এবং ফল বা দক্ষতার পরীক্ষা ভালো যায়।', 'ভালো দিন ও অমনোযোগী দিন; লম্বা সেশনের চেয়ে ছোট নিয়মিত সেশন ভালো।', 'মনোযোগ সরে যায় বা কোনো বিষয় ভারী লাগে; আগের পড়া ঝালিয়ে নিন, সাহায্য চান, শেষ মুহূর্তের মুখস্থ এড়ান।'],
    ['padhai behti hai, ekagrata achhi rehti hai, aur nateeje ya kaushal pariksha achhe jaate hain.', 'achhe din aur bhatke din; lambe satron se chhote niyamit satra behtar hain.', 'dhyan phisalta hai ya koi vishay bhaari lagta hai; purana dohrayein, madad maangein aur aakhri waqt ki ratai se bachein.']);
  K('xEx_foreign',
    ['a trip, visa step, move or contact abroad goes ahead smoothly.', 'plans for travel or living away move in small steps; keep your papers ready.', 'delays in travel plans or paperwork, or feeling far from home; recheck dates and documents.'],
    ['यात्रा, वीज़ा का कोई चरण, स्थान बदलना या विदेश का संपर्क सहज आगे बढ़ता है।', 'यात्रा या बाहर रहने की योजनाएँ छोटे कदमों में बढ़ती हैं; कागज़ात तैयार रखें।', 'यात्रा की योजना या कागज़ी काम में देरी, या घर से दूर होने का एहसास; तारीख़ें और दस्तावेज़ दोबारा जाँचें।'],
    ['ভ্রমণ, ভিসার কোনো ধাপ, স্থান বদল বা বিদেশের যোগাযোগ মসৃণ এগোয়।', 'ভ্রমণ বা দূরে থাকার পরিকল্পনা ছোট ধাপে এগোয়; কাগজপত্র তৈরি রাখুন।', 'ভ্রমণ পরিকল্পনা বা কাগজপত্রে দেরি, বা ঘর থেকে দূরে থাকার অনুভূতি; তারিখ ও নথি আবার মিলিয়ে নিন।'],
    ['yatra, visa ka koi charan, sthan badalna ya videsh ka sampark sahaj aage badhta hai.', 'yatra ya bahar rehne ki yojanayein chhote kadmon mein badhti hain; kaagzaat taiyaar rakhein.', 'yatra ki yojana ya kaagzi kaam mein deri, ya ghar se door hone ka ehsaas; tarikhein aur dastavez dobara jaanchein.']);
  K('xEx_spirituality',
    ['prayer, meditation or quiet time feels deeper and calmer.', 'the mind is sometimes calm and sometimes busy; a short daily practice helps.', 'the mind feels restless or doubtful; simple practices such as breathing, a mantra or a walk help.'],
    ['प्रार्थना, ध्यान या शांत समय गहरा और शांत लगता है।', 'मन कभी शांत और कभी व्यस्त रहता है; रोज़ का छोटा अभ्यास मदद करता है।', 'मन बेचैन या शंकित लगता है; साँसों का अभ्यास, मंत्र या टहलना जैसे सरल अभ्यास मदद करते हैं।'],
    ['প্রার্থনা, ধ্যান বা নিরিবিলি সময় গভীর ও শান্ত লাগে।', 'মন কখনও শান্ত, কখনও ব্যস্ত; প্রতিদিনের ছোট অভ্যাস সাহায্য করে।', 'মন অস্থির বা সন্দিহান লাগে; শ্বাসের অভ্যাস, মন্ত্র বা হাঁটার মতো সহজ অভ্যাস সাহায্য করে।'],
    ['prarthna, dhyan ya shaant samay gehra aur shaant lagta hai.', 'man kabhi shaant aur kabhi vyast rehta hai; roz ka chhota abhyas madad karta hai.', 'man bechain ya shankit lagta hai; saanson ka abhyas, mantra ya tehalna jaise saral abhyas madad karte hain.']);
  K('xEx_overall',
    ['things tend to move with less effort; use the time for important tasks.', 'a mix of easy and slow stretches; plan with some margin.', 'a slower time that rewards patience; keep plans simple and avoid big risks.'],
    ['काम कम मेहनत में आगे बढ़ते हैं; इस समय का उपयोग ज़रूरी कामों के लिए करें।', 'आसान और धीमे दौर का मिश्रण; थोड़ी गुंजाइश रखकर योजना बनाएँ।', 'धीमा समय जो धैर्य को इनाम देता है; योजनाएँ सरल रखें और बड़े जोखिम से बचें।'],
    ['কাজ কম পরিশ্রমে এগোয়; এই সময় জরুরি কাজে লাগান।', 'সহজ ও ধীর সময়ের মিশ্রণ; কিছু ফাঁক রেখে পরিকল্পনা করুন।', 'ধীর সময় যা ধৈর্যকে পুরস্কৃত করে; পরিকল্পনা সহজ রাখুন, বড় ঝুঁকি এড়ান।'],
    ['kaam kam mehnat mein aage badhte hain; is samay ka upyog zaroori kaamon ke liye karein.', 'aasaan aur dheeme daur ka mishran; thodi gunjaish rakhkar yojana banayein.', 'dheema samay jo dhairya ko inaam deta hai; yojanayein saral rakhein aur bade jokhim se bachein.']);

  // ---- Dasha: what it is, why, and how it relates to life --------------------
  K('xLearnTitle', 'What is this?', 'यह क्या है?', 'এটি কী?', 'Yeh kya hai?');
  K('xDashaWhat',
    'What it is: the Vimshottari dasha is the main timing system of Indian astrology. Your life is divided into planet periods (mahadasha) of 6 to 20 years, and each is divided into sub-periods (antardasha). Why it matters: the period planet decides which matters of life are switched on. How to read it: what a planet brings depends on the houses it rules and the house it sits in, in your own chart.',
    'यह क्या है: विंशोत्तरी दशा भारतीय ज्योतिष की मुख्य समय-प्रणाली है। आपका जीवन 6 से 20 साल की ग्रह-दशाओं (महादशा) में बँटा है, और हर एक उप-दशाओं (अंतर्दशा) में। क्यों मायने रखती है: दशा का ग्रह तय करता है कि जीवन के कौन-से विषय सक्रिय होंगे। कैसे पढ़ें: ग्रह क्या देगा, यह आपकी अपनी कुंडली में उसके स्वामित्व वाले भावों और बैठे भाव पर निर्भर है।',
    'এটি কী: বিংশোত্তরী দশা ভারতীয় জ্যোতিষের প্রধান সময়-ব্যবস্থা। আপনার জীবন ৬ থেকে ২০ বছরের গ্রহ-দশায় (মহাদশা) ভাগ করা, আর প্রতিটি উপ-দশায় (অন্তর্দশা)। কেন গুরুত্বপূর্ণ: দশার গ্রহ ঠিক করে জীবনের কোন বিষয়গুলি সক্রিয় হবে। কীভাবে পড়বেন: গ্রহ কী দেবে তা নির্ভর করে আপনার কুণ্ডলীতে সে কোন ভাবের অধিপতি এবং কোন ভাবে বসে আছে তার ওপর।',
    'Yeh kya hai: Vimshottari dasha Bharatiya jyotish ki mukhya samay-pranali hai. Aapka jeevan 6 se 20 saal ki graha-dashaon (mahadasha) mein banta hai, aur har ek upa-dashaon (antardasha) mein. Kyon matlab rakhti hai: dasha ka graha tay karta hai ki jeevan ke kaun-se vishay sakriya honge. Kaise padhein: graha kya dega, yeh aapki apni kundali mein uske swamitva wale bhavon aur baithe bhav par nirbhar hai.');
  K('xDashaTheme',
    ['career, status, authority, father, health and self-confidence', 'mind, emotions, mother, home, public life and travel', 'energy, courage, property, brothers and sisters, sport and conflict', 'study, business, communication, friends and skills', 'wisdom, learning, children, money, teachers and good fortune', 'love, marriage, comfort, arts, vehicles and luxury', 'hard work, responsibility, delay, discipline, service and long-term results', 'ambition, foreign links, technology, sudden change and unusual paths', 'detachment, spirituality, research, loss of interest and inner searching'],
    ['करियर, पद, अधिकार, पिता, सेहत और आत्मविश्वास', 'मन, भावनाएँ, माता, घर, सार्वजनिक जीवन और यात्रा', 'ऊर्जा, साहस, संपत्ति, भाई-बहन, खेल और टकराव', 'पढ़ाई, व्यापार, संवाद, मित्र और कौशल', 'ज्ञान, सीखना, संतान, धन, गुरु और सौभाग्य', 'प्रेम, विवाह, सुख-सुविधा, कला, वाहन और विलास', 'कड़ी मेहनत, ज़िम्मेदारी, देरी, अनुशासन, सेवा और दीर्घकालिक परिणाम', 'महत्वाकांक्षा, विदेशी संबंध, तकनीक, अचानक बदलाव और अलग राहें', 'वैराग्य, अध्यात्म, शोध, रुचि का घटना और भीतर की खोज'],
    ['ক্যারিয়ার, পদমর্যাদা, কর্তৃত্ব, পিতা, স্বাস্থ্য ও আত্মবিশ্বাস', 'মন, আবেগ, মাতা, ঘর, জনজীবন ও ভ্রমণ', 'শক্তি, সাহস, সম্পত্তি, ভাইবোন, খেলা ও সংঘাত', 'পড়াশোনা, ব্যবসা, যোগাযোগ, বন্ধু ও দক্ষতা', 'জ্ঞান, শেখা, সন্তান, অর্থ, গুরু ও সৌভাগ্য', 'প্রেম, বিবাহ, আরাম, শিল্প, যানবাহন ও বিলাস', 'কঠোর পরিশ্রম, দায়িত্ব, দেরি, শৃঙ্খলা, সেবা ও দীর্ঘমেয়াদি ফল', 'উচ্চাকাঙ্ক্ষা, বিদেশি সংযোগ, প্রযুক্তি, হঠাৎ পরিবর্তন ও ব্যতিক্রমী পথ', 'বৈরাগ্য, আধ্যাত্মিকতা, গবেষণা, আগ্রহ কমা ও অন্তরের অনুসন্ধান'],
    ['career, pad, adhikar, pita, sehat aur aatmvishwas', 'man, bhavnayein, mata, ghar, saarvajanik jeevan aur yatra', 'urja, saahas, sampatti, bhai-behen, khel aur takraav', 'padhai, vyapaar, samvad, mitra aur kaushal', 'gyaan, seekhna, santaan, dhan, guru aur saubhagya', 'prem, vivah, sukh-suvidha, kala, vaahan aur vilaas', 'kadi mehnat, zimmedaari, deri, anushasan, seva aur deerghkalik parinaam', 'mahatvakanksha, videshi sambandh, takneek, achanak badlaav aur alag raahein', 'vairagya, adhyatm, shodh, ruchi ka ghatna aur bheetar ki khoj']);
  K('xDashaThemeLine', '{planet} period brings these matters into focus: {theme}.', '{planet} की दशा में ये विषय सामने आते हैं: {theme}।', '{planet}-এর দশায় এই বিষয়গুলি সামনে আসে: {theme}।', '{planet} ki dasha mein ye vishay saamne aate hain: {theme}.');
  K('xDashaWhy',
    'In your chart {planet} rules house {lords} ({lordSig}) and sits in house {h} ({hSig}). So in its period these matters are active: {lordSig}. Its results tend to show up through {hSig}.',
    'आपकी कुंडली में {planet} भाव {lords} ({lordSig}) का स्वामी है और भाव {h} ({hSig}) में बैठा है। इसलिए इसकी दशा में ये विषय सक्रिय रहते हैं: {lordSig}। इसके फल {hSig} के रास्ते दिखते हैं।',
    'আপনার কুণ্ডলীতে {planet} ভাব {lords} ({lordSig})-এর অধিপতি এবং ভাব {h} ({hSig})-এ বসে আছে। তাই এর দশায় এই বিষয়গুলি সক্রিয়: {lordSig}। এর ফল {hSig}-এর মাধ্যমে দেখা দেয়।',
    'Aapki kundali mein {planet} bhav {lords} ({lordSig}) ka swami hai aur bhav {h} ({hSig}) mein baitha hai. Isliye iski dasha mein ye vishay sakriya rehte hain: {lordSig}. Iske phal {hSig} ke raaste dikhte hain.');
  K('xDashaWhyNode',
    'Rahu and Ketu own no house. {planet} sits in house {h} ({hSig}) in a sign ruled by {lord}, so its results show up through {hSig} and through the matters of {lord}.',
    'राहु और केतु का कोई अपना भाव नहीं होता। {planet} भाव {h} ({hSig}) में {lord} की राशि में बैठा है, इसलिए इसके फल {hSig} और {lord} के विषयों के रास्ते दिखते हैं।',
    'রাহু ও কেতুর নিজের কোনো ভাব নেই। {planet} ভাব {h} ({hSig})-এ {lord}-এর রাশিতে বসে আছে, তাই এর ফল {hSig} এবং {lord}-এর বিষয়ের মাধ্যমে দেখা দেয়।',
    'Rahu aur Ketu ka koi apna bhav nahi hota. {planet} bhav {h} ({hSig}) mein {lord} ki rashi mein baitha hai, isliye iske phal {hSig} aur {lord} ke vishayon ke raaste dikhte hain.');
  K('xDashaPast', 'Past', 'बीता हुआ', 'অতীত', 'Beeta hua');
  K('xDashaNow', 'Running now', 'अभी चल रहा', 'এখন চলছে', 'Abhi chal raha');
  K('xDashaNext', 'Coming up', 'आगे आने वाला', 'আসছে', 'Aage aane wala');
  K('xDashaRange', '{from} to {to} (age {a} to {b})', '{from} से {to} (आयु {a} से {b})', '{from} থেকে {to} (বয়স {a} থেকে {b})', '{from} se {to} (umar {a} se {b})');
  K('xDashaReflect',
    'Look back on these years: did something important happen about {sig}? Those are the matters this period tends to highlight.',
    'इन वर्षों को याद करें: क्या {sig} से जुड़ा कुछ महत्वपूर्ण हुआ? यही वे विषय हैं जिन्हें यह दशा उभारती है।',
    'এই বছরগুলির দিকে ফিরে দেখুন: {sig} নিয়ে কি গুরুত্বপূর্ণ কিছু ঘটেছিল? এই দশা সাধারণত এই বিষয়গুলিই তুলে ধরে।',
    'In varshon ko yaad karein: kya {sig} se juda kuch mahatvapurn hua? Yahi woh vishay hain jinhein yeh dasha ubharti hai.');
  K('xDashaNowNote',
    'You are in the {maha} main period and the {antar} sub-period until {to}. The main period is the background of this stage of life, and the sub-period is the chapter you are living now.',
    'आप {maha} की महादशा और {antar} की अंतर्दशा में हैं, {to} तक। महादशा जीवन के इस दौर की पृष्ठभूमि है, और अंतर्दशा वह अध्याय है जिसे आप अभी जी रहे हैं।',
    'আপনি {maha}-এর মহাদশা ও {antar}-এর অন্তর্দশায় আছেন, {to} পর্যন্ত। মহাদশা জীবনের এই পর্যায়ের পটভূমি, আর অন্তর্দশা হল যে অধ্যায় আপনি এখন যাপন করছেন।',
    'Aap {maha} ki mahadasha aur {antar} ki antardasha mein hain, {to} tak. Mahadasha jeevan ke is daur ki prishthbhoomi hai, aur antardasha woh adhyay hai jise aap abhi ji rahe hain.');
  K('xDashaNextNote',
    'Next sub-period: {antar} (in the {maha} main period) from {from}. It will bring these matters forward: {theme}.',
    'अगली अंतर्दशा: {antar} ({maha} की महादशा में), {from} से। यह ये विषय आगे लाएगी: {theme}।',
    'পরবর্তী অন্তর্দশা: {antar} ({maha}-এর মহাদশায়), {from} থেকে। এটি এই বিষয়গুলি সামনে আনবে: {theme}।',
    'Agli antardasha: {antar} ({maha} ki mahadasha mein), {from} se. Yeh ye vishay aage layegi: {theme}.');
  K('xAgeNote', 'Ages are counted from your birth date.', 'आयु आपकी जन्म तिथि से गिनी गई है।', 'বয়স আপনার জন্ম তারিখ থেকে গোনা হয়েছে।', 'Umar aapki janm tithi se ginee gayi hai.');

  // ---- Placement guide: planet in sign and house ------------------------------
  K('xWho',
    ['your father, bosses, government and people in authority', 'your mother, women in your life and the public', 'brothers, active friends, soldiers, police and surgeons', 'friends, cousins, traders, students and writers', 'teachers, elders, advisers and children', 'your partner, artists and loved ones', 'workers, elders, servants and people who test your patience', 'outsiders, foreigners and people from technology or unusual fields', 'spiritual people, grandparents and quiet helpers'],
    ['आपके पिता, बॉस, सरकार और अधिकारी लोग', 'आपकी माता, जीवन की स्त्रियाँ और जनता', 'भाई, सक्रिय मित्र, सैनिक, पुलिस और सर्जन', 'मित्र, चचेरे भाई-बहन, व्यापारी, विद्यार्थी और लेखक', 'गुरु, बड़े, सलाहकार और संतान', 'आपका जीवनसाथी, कलाकार और प्रियजन', 'कामगार, बुज़ुर्ग, सेवक और धैर्य परखने वाले लोग', 'बाहरी लोग, विदेशी और तकनीक या अलग क्षेत्रों के लोग', 'आध्यात्मिक लोग, दादा-दादी और चुपचाप मदद करने वाले'],
    ['আপনার পিতা, বস, সরকার ও ক্ষমতাবান মানুষ', 'আপনার মাতা, জীবনের নারীরা ও জনসাধারণ', 'ভাই, সক্রিয় বন্ধু, সৈনিক, পুলিশ ও সার্জন', 'বন্ধু, খুড়তুতো-মামাতো ভাইবোন, ব্যবসায়ী, ছাত্র ও লেখক', 'গুরু, বড়রা, পরামর্শদাতা ও সন্তান', 'আপনার সঙ্গী, শিল্পী ও প্রিয়জন', 'কর্মী, প্রবীণ, সেবক ও যারা আপনার ধৈর্য পরীক্ষা করে', 'বাইরের লোক, বিদেশি এবং প্রযুক্তি বা ব্যতিক্রমী ক্ষেত্রের মানুষ', 'আধ্যাত্মিক মানুষ, ঠাকুমা-ঠাকুরদা ও নীরব সহায়কেরা'],
    ['aapke pita, boss, sarkar aur adhikari log', 'aapki mata, jeevan ki striyan aur janta', 'bhai, sakriya mitra, sainik, police aur surgeon', 'mitra, chachere bhai-behen, vyapaari, vidyarthi aur lekhak', 'guru, bade, salaahkar aur santaan', 'aapka jeevansathi, kalakar aur priyajan', 'kaamgaar, buzurg, sevak aur dhairya parakhne wale log', 'baahri log, videshi aur takneek ya alag kshetron ke log', 'aadhyatmik log, dada-dadi aur chupchaap madad karne wale']);
  K('xPlaceHead', '{planet} in {sign}, house {h}', '{planet} {sign} में, भाव {h}', '{planet} {sign}-এ, ভাব {h}', '{planet} {sign} mein, bhav {h}');
  K('xPlaceWhat', 'What it is: {planet} stands for {sig}.', 'यह क्या है: {planet} {sig} का कारक है।', 'এটি কী: {planet} {sig}-এর কারক।', 'Yeh kya hai: {planet} {sig} ka karak hai.');
  K('xPlaceWho', 'Who it stands for: {who}.', 'यह किसका प्रतिनिधि है: {who}।', 'এটি কাদের প্রতিনিধি: {who}।', 'Yeh kiska pratinidhi hai: {who}.');
  K('xPlaceWhere',
    'Where it acts: house {h} is the house of {hsig}. So the matters of {planet} show up mostly through these parts of life.',
    'यह कहाँ असर करता है: भाव {h} {hsig} का भाव है। इसलिए {planet} के विषय मुख्यतः जीवन के इन हिस्सों में दिखते हैं।',
    'এটি কোথায় প্রভাব ফেলে: ভাব {h} হল {hsig}-এর ভাব। তাই {planet}-এর বিষয়গুলি মূলত জীবনের এই অংশগুলির মধ্য দিয়ে দেখা দেয়।',
    'Yeh kahan asar karta hai: bhav {h} {hsig} ka bhav hai. Isliye {planet} ke vishay mukhyatah jeevan ke in hisson mein dikhte hain.');
  K('xPlaceRules', 'What it rules in your chart: house {hs} ({sigs}). These matters are tied to how well {planet} is placed.', 'आपकी कुंडली में यह किसका स्वामी है: भाव {hs} ({sigs})। ये विषय इस पर निर्भर हैं कि {planet} कितना अच्छी स्थिति में है।', 'আপনার কুণ্ডলীতে এটি কীসের অধিপতি: ভাব {hs} ({sigs})। এই বিষয়গুলি নির্ভর করে {planet} কতটা ভালো অবস্থানে আছে তার ওপর।', 'Aapki kundali mein yeh kiska swami hai: bhav {hs} ({sigs}). Ye vishay is par nirbhar hain ki {planet} kitni achhi sthiti mein hai.');
  K('xPlaceNak', 'Its star is {nak} (pada {pada}), ruled by {lord}.', 'इसका नक्षत्र {nak} (चरण {pada}) है, जिसका स्वामी {lord} है।', 'এর নক্ষত্র {nak} (পাদ {pada}), অধিপতি {lord}।', 'Iska nakshatra {nak} (charan {pada}) hai, jiska swami {lord} hai.');
  K('xDig',
    ['It is exalted, so it gives its results strongly and easily.', 'It is in its moolatrikona, so it gives its results strongly and clearly.', 'It is in its own sign, so it is comfortable and gives steady results.', "It is in a friend's sign, so results are supportive.", 'It is in a neutral sign, so results are average and depend on other factors.', "It is in an enemy's sign, so it works with more effort and friction.", 'It is debilitated, so results need extra effort unless the weakness is cancelled.'],
    ['यह उच्च का है, इसलिए अपने फल मज़बूती और आसानी से देता है।', 'यह मूलत्रिकोण में है, इसलिए अपने फल मज़बूती और स्पष्टता से देता है।', 'यह स्वराशि में है, इसलिए सहज है और स्थिर फल देता है।', 'यह मित्र की राशि में है, इसलिए फल सहायक रहते हैं।', 'यह सम राशि में है, इसलिए फल औसत हैं और दूसरी बातों पर निर्भर हैं।', 'यह शत्रु की राशि में है, इसलिए ज़्यादा मेहनत और रुकावट के साथ काम करता है।', 'यह नीच का है, इसलिए नीच भंग न हो तो फलों के लिए अतिरिक्त मेहनत चाहिए।'],
    ['এটি উচ্চের, তাই নিজের ফল জোরালোভাবে ও সহজে দেয়।', 'এটি মূলত্রিকোণে, তাই নিজের ফল জোরালো ও স্পষ্টভাবে দেয়।', 'এটি স্বরাশিতে, তাই স্বচ্ছন্দ এবং স্থির ফল দেয়।', 'এটি মিত্রের রাশিতে, তাই ফল সহায়ক।', 'এটি সম রাশিতে, তাই ফল গড়পড়তা এবং অন্য বিষয়ের ওপর নির্ভরশীল।', 'এটি শত্রুর রাশিতে, তাই বেশি পরিশ্রম ও বাধার সঙ্গে কাজ করে।', 'এটি নীচের, তাই নীচভঙ্গ না হলে ফলের জন্য বাড়তি পরিশ্রম লাগে।'],
    ['Yeh uchch ka hai, isliye apne phal mazbooti aur aasaani se deta hai.', 'Yeh moolatrikon mein hai, isliye apne phal mazbooti aur spashtata se deta hai.', 'Yeh swarashi mein hai, isliye sahaj hai aur sthir phal deta hai.', 'Yeh mitra ki rashi mein hai, isliye phal sahayak rehte hain.', 'Yeh sam rashi mein hai, isliye phal ausat hain aur doosri baaton par nirbhar hain.', 'Yeh shatru ki rashi mein hai, isliye zyada mehnat aur rukawat ke saath kaam karta hai.', 'Yeh neech ka hai, isliye neech bhang na ho to phalon ke liye atirikt mehnat chahiye.']);
  K('xRetro', 'It is retrograde: its matters turn inward and may come late, repeat or need a second look.', 'यह वक्री है: इसके विषय भीतर की ओर मुड़ते हैं और देर से आ सकते हैं, दोहरा सकते हैं या दोबारा देखने पड़ सकते हैं।', 'এটি বক্রী: এর বিষয়গুলি ভেতরের দিকে ঘোরে এবং দেরিতে আসতে পারে, পুনরাবৃত্তি হতে পারে বা আবার দেখতে হতে পারে।', 'Yeh vakri hai: iske vishay bheetar ki or mudte hain aur der se aa sakte hain, dohra sakte hain ya dobara dekhne pad sakte hain.');
  K('xComb', 'It is close to the Sun (combust): its matters can feel overshadowed by ego or authority.', 'यह सूर्य के पास (अस्त) है: इसके विषय अहं या अधिकार की छाया में लग सकते हैं।', 'এটি সূর্যের কাছে (অস্ত): এর বিষয়গুলি অহং বা কর্তৃত্বের ছায়ায় ঢাকা মনে হতে পারে।', 'Yeh Surya ke paas (ast) hai: iske vishay aham ya adhikar ki chhaya mein lag sakte hain.');
  K('xPlaceLife', 'In life this can show as: {good}, when it is supported; and {bad}, when it is strained.', 'जीवन में यह ऐसे दिख सकता है: सहारा मिलने पर {good}; और दबाव में {bad}।', 'জীবনে এটি এভাবে দেখা দিতে পারে: সমর্থন পেলে {good}; আর চাপে থাকলে {bad}।', 'Jeevan mein yeh aise dikh sakta hai: sahara milne par {good}; aur dabaav mein {bad}.');
  K('xAscMain',
    'Your Lagna (rising sign) is {sign}. It shapes your body, temperament and first impression, and it decides which sign is house 1, house 2 and so on in your chart. Its ruler {planet} sits in house {h} ({hSig}), so your life energy tends to flow into these matters.',
    'आपका लग्न (उदय राशि) {sign} है। यह आपके शरीर, स्वभाव और पहली छाप को गढ़ता है, और तय करता है कि आपकी कुंडली में कौन-सी राशि पहला भाव, दूसरा भाव आदि होगी। इसका स्वामी {planet} भाव {h} ({hSig}) में बैठा है, इसलिए आपकी जीवन-ऊर्जा इन्हीं विषयों में बहती है।',
    'আপনার লগ্ন (উদয় রাশি) {sign}। এটি আপনার শরীর, স্বভাব ও প্রথম ছাপ গড়ে এবং ঠিক করে আপনার কুণ্ডলীতে কোন রাশি প্রথম ভাব, দ্বিতীয় ভাব ইত্যাদি। এর অধিপতি {planet} ভাব {h} ({hSig})-এ বসে আছে, তাই আপনার জীবনশক্তি এই বিষয়গুলিতে প্রবাহিত হয়।',
    'Aapka lagna (uday rashi) {sign} hai. Yeh aapke sharir, swabhav aur pehli chhaap ko gadhta hai, aur tay karta hai ki aapki kundali mein kaun-si rashi pehla bhav, doosra bhav aadi hogi. Iska swami {planet} bhav {h} ({hSig}) mein baitha hai, isliye aapki jeevan-urja inhi vishayon mein behti hai.');
  K('xHousesNote', 'House meanings, in short: ', 'भावों के अर्थ, संक्षेप में: ', 'ভাবের অর্থ, সংক্ষেপে: ', 'Bhavon ke arth, sankshep mein: ');

  // ---- "What is this?" boxes ---------------------------------------------------
  K('xLearnTable',
    'What it is: every row is a planet. Sign is where it stands in the zodiac, house is the part of life it acts on, nakshatra is its star group, and state tells how comfortable it is there. Why it matters: planets in strong states give their results easily, and planets in weak states need more effort. How to read it: take the house number, then read what that house stands for in the Understand tab.',
    'यह क्या है: हर पंक्ति एक ग्रह है। राशि बताती है कि वह राशिचक्र में कहाँ है, भाव बताता है कि वह जीवन के किस हिस्से पर असर करता है, नक्षत्र उसका तारा-समूह है, और स्थिति बताती है कि वह वहाँ कितना सहज है। क्यों मायने रखता है: मज़बूत स्थिति वाले ग्रह फल आसानी से देते हैं, और कमज़ोर स्थिति वालों को ज़्यादा मेहनत चाहिए। कैसे पढ़ें: भाव संख्या लें, फिर "समझें" टैब में देखें कि वह भाव किसका है।',
    'এটি কী: প্রতিটি সারি একটি গ্রহ। রাশি বলে সে রাশিচক্রে কোথায়, ভাব বলে সে জীবনের কোন অংশে প্রভাব ফেলে, নক্ষত্র তার তারাগুচ্ছ, আর অবস্থা বলে সে সেখানে কতটা স্বচ্ছন্দ। কেন গুরুত্বপূর্ণ: শক্তিশালী অবস্থার গ্রহ সহজে ফল দেয়, দুর্বল অবস্থার গ্রহের জন্য বেশি পরিশ্রম লাগে। কীভাবে পড়বেন: ভাব নম্বর নিন, তারপর "বুঝুন" ট্যাবে দেখুন সেই ভাব কীসের।',
    'Yeh kya hai: har pankti ek graha hai. Rashi batati hai ki woh rashichakra mein kahan hai, bhav batata hai ki woh jeevan ke kis hisse par asar karta hai, nakshatra uska taara-samooh hai, aur sthiti batati hai ki woh wahan kitna sahaj hai. Kyon matlab rakhta hai: mazboot sthiti wale graha phal aasaani se dete hain, aur kamzor sthiti walon ko zyada mehnat chahiye. Kaise padhein: bhav sankhya lein, phir "Samjhein" tab mein dekhein ki woh bhav kiska hai.');
  K('xLearnChart',
    'What it is: the birth chart is a map of the sky at the moment and place you were born. The 12 houses are 12 parts of life, from self (house 1) to partner (7), career (10) and losses and moksha (12). Why it matters: the planets in each house and the ruler of that house show how that part of life tends to go. How to read it: start with the Lagna (house 1), then see which planets sit in which houses.',
    'यह क्या है: जन्म कुंडली आपके जन्म के क्षण और स्थान पर आकाश का नक्शा है। 12 भाव जीवन के 12 हिस्से हैं, स्वयं (भाव 1) से साथी (7), करियर (10) और व्यय व मोक्ष (12) तक। क्यों मायने रखती है: हर भाव के ग्रह और उस भाव का स्वामी बताते हैं कि जीवन का वह हिस्सा आम तौर पर कैसा चलता है। कैसे पढ़ें: लग्न (भाव 1) से शुरू करें, फिर देखें कौन-सा ग्रह किस भाव में है।',
    'এটি কী: জন্মকুণ্ডলী আপনার জন্মের মুহূর্ত ও স্থানের আকাশের মানচিত্র। ১২টি ভাব জীবনের ১২টি অংশ, নিজে (ভাব ১) থেকে সঙ্গী (৭), ক্যারিয়ার (১০) এবং ব্যয় ও মোক্ষ (১২) পর্যন্ত। কেন গুরুত্বপূর্ণ: প্রতিটি ভাবের গ্রহ ও সেই ভাবের অধিপতি দেখায় জীবনের সেই অংশ সাধারণত কেমন চলে। কীভাবে পড়বেন: লগ্ন (ভাব ১) থেকে শুরু করুন, তারপর দেখুন কোন গ্রহ কোন ভাবে।',
    'Yeh kya hai: janm kundali aapke janm ke kshan aur sthan par aakash ka naksha hai. 12 bhav jeevan ke 12 hisse hain, swayam (bhav 1) se saathi (7), career (10) aur vyay va moksha (12) tak. Kyon matlab rakhti hai: har bhav ke graha aur us bhav ka swami batate hain ki jeevan ka woh hissa aam taur par kaisa chalta hai. Kaise padhein: lagna (bhav 1) se shuru karein, phir dekhein kaun-sa graha kis bhav mein hai.');
  K('xLearnPanchang',
    'What it is: the panchang has five parts: tithi (lunar day), vara (weekday), nakshatra (the Moon\'s star), yoga and karana. Why it matters: together they describe the character of the moment of your birth, and tradition uses them to judge good and poor times. How to read it: the Moon\'s nakshatra here is your birth star, which starts your dasha count.',
    'यह क्या है: पंचांग के पाँच अंग हैं: तिथि (चंद्र दिन), वार (सप्ताह का दिन), नक्षत्र (चंद्रमा का तारा), योग और करण। क्यों मायने रखता है: ये मिलकर आपके जन्म के क्षण का स्वभाव बताते हैं, और परंपरा इनसे अच्छे-बुरे समय का आकलन करती है। कैसे पढ़ें: यहाँ चंद्रमा का नक्षत्र आपका जन्म नक्षत्र है, जिससे आपकी दशा की गिनती शुरू होती है।',
    'এটি কী: পঞ্চাঙ্গের পাঁচটি অংশ: তিথি (চান্দ্র দিন), বার (সপ্তাহের দিন), নক্ষত্র (চন্দ্রের তারা), যোগ ও করণ। কেন গুরুত্বপূর্ণ: এগুলি মিলে আপনার জন্মমুহূর্তের চরিত্র বোঝায়, ঐতিহ্য এগুলি দিয়ে ভালো-মন্দ সময় বিচার করে। কীভাবে পড়বেন: এখানে চন্দ্রের নক্ষত্রই আপনার জন্ম নক্ষত্র, যা থেকে আপনার দশার গণনা শুরু হয়।',
    'Yeh kya hai: panchang ke paanch ang hain: tithi (chandra din), vaar (saptah ka din), nakshatra (Chandrama ka taara), yog aur karan. Kyon matlab rakhta hai: ye milkar aapke janm ke kshan ka swabhav batate hain, aur parampara inse achhe-bure samay ka aakalan karti hai. Kaise padhein: yahan Chandrama ka nakshatra aapka janm nakshatra hai, jisse aapki dasha ki ginti shuru hoti hai.');
  K('xLearnKaraka',
    'What it is: the seven Jaimini karakas rank the planets by how far they have moved in their sign. Atmakaraka (AK) is your soul\'s main lesson, Amatyakaraka (AmK) shows career and advisers, Bhratrukaraka (BK) siblings and courage, Matrukaraka (MK) mother and home, Putrakaraka (PK) children and creativity, Gnatikaraka (GK) rivals and obstacles, Darakaraka (DK) the partner. Why it matters: it shows which planet carries which role in your life.',
    'यह क्या है: सात जैमिनी कारक ग्रहों को इस आधार पर क्रम देते हैं कि वे अपनी राशि में कितना आगे बढ़े हैं। आत्मकारक (AK) आपकी आत्मा का मुख्य पाठ है, अमात्यकारक (AmK) करियर और सलाहकार, भ्रातृकारक (BK) भाई-बहन और साहस, मातृकारक (MK) माता और घर, पुत्रकारक (PK) संतान और रचनात्मकता, ज्ञातिकारक (GK) प्रतिद्वंद्वी और बाधाएँ, दारकारक (DK) साथी। क्यों मायने रखता है: यह दिखाता है कि आपके जीवन में कौन-सा ग्रह कौन-सी भूमिका निभा रहा है।',
    'এটি কী: সাতটি জৈমিনি কারক গ্রহদের ক্রম দেয় রাশিতে তারা কতটা এগিয়েছে তার ভিত্তিতে। আত্মকারক (AK) আপনার আত্মার মূল পাঠ, অমাত্যকারক (AmK) ক্যারিয়ার ও পরামর্শদাতা, ভ্রাতৃকারক (BK) ভাইবোন ও সাহস, মাতৃকারক (MK) মাতা ও ঘর, পুত্রকারক (PK) সন্তান ও সৃজনশীলতা, জ্ঞাতিকারক (GK) প্রতিদ্বন্দ্বী ও বাধা, দারকারক (DK) সঙ্গী। কেন গুরুত্বপূর্ণ: এটি দেখায় আপনার জীবনে কোন গ্রহ কোন ভূমিকা নিচ্ছে।',
    'Yeh kya hai: saat Jaimini karak grahon ko is aadhaar par kram dete hain ki ve apni rashi mein kitna aage badhe hain. Atmakarak (AK) aapki aatma ka mukhya paath hai, Amatyakarak (AmK) career aur salaahkar, Bhratrukarak (BK) bhai-behen aur saahas, Matrukarak (MK) mata aur ghar, Putrakarak (PK) santaan aur rachnaatmakta, Gnatikarak (GK) pratidwandwi aur badhayein, Darakarak (DK) saathi. Kyon matlab rakhta hai: yeh dikhata hai ki aapke jeevan mein kaun-sa graha kaun-si bhoomika nibha raha hai.');
  K('xLearnAv',
    'What it is: Ashtakavarga gives every planet points (bindus) in every sign, counted from eight sources. Why it matters: a sign with many points supports whatever happens there, and a sign with few points makes the same event harder. How to read it: in the bottom row (Sarvashtakavarga) about 28 points per sign is average, 29 or more is strong and under 25 is weak. Transiting planets give better results when they pass through high-point signs.',
    'यह क्या है: अष्टकवर्ग हर ग्रह को हर राशि में आठ स्रोतों से गिने गए अंक (बिंदु) देता है। क्यों मायने रखता है: ज़्यादा अंकों वाली राशि वहाँ होने वाली हर बात का साथ देती है, और कम अंकों वाली राशि में वही घटना कठिन हो जाती है। कैसे पढ़ें: नीचे की पंक्ति (सर्वाष्टकवर्ग) में प्रति राशि लगभग 28 अंक औसत है, 29 या अधिक मज़बूत और 25 से कम कमज़ोर। गोचर में ग्रह ज़्यादा अंकों वाली राशियों से गुज़रें तो बेहतर फल देते हैं।',
    'এটি কী: অষ্টকবর্গ প্রতিটি গ্রহকে প্রতিটি রাশিতে আটটি উৎস থেকে গোনা পয়েন্ট (বিন্দু) দেয়। কেন গুরুত্বপূর্ণ: বেশি পয়েন্টের রাশি সেখানে যা ঘটে তাকে সমর্থন করে, কম পয়েন্টের রাশিতে একই ঘটনা কঠিন হয়। কীভাবে পড়বেন: নিচের সারিতে (সর্বাষ্টকবর্গ) প্রতি রাশিতে প্রায় ২৮ পয়েন্ট গড়, ২৯ বা বেশি শক্তিশালী, ২৫-এর কম দুর্বল। গোচরে গ্রহ বেশি পয়েন্টের রাশি দিয়ে গেলে ভালো ফল দেয়।',
    'Yeh kya hai: Ashtakavarga har graha ko har rashi mein aath sroton se ginay gaye ank (bindu) deta hai. Kyon matlab rakhta hai: zyada anko wali rashi wahan hone wali har baat ka saath deti hai, aur kam anko wali rashi mein wahi ghatna kathin ho jaati hai. Kaise padhein: neeche ki pankti (Sarvashtakavarga) mein prati rashi lagbhag 28 ank ausat hai, 29 ya adhik mazboot aur 25 se kam kamzor. Gochar mein graha zyada anko wali rashiyon se guzrein to behtar phal dete hain.');
  K('xLearnVarga',
    ['D1 Rashi: the main birth chart; the whole life in one picture.', 'D3 Drekkana: siblings, courage and effort.', 'D7 Saptamsha: children and creativity.', 'D9 Navamsha: marriage, partnership and the inner strength of each planet.', 'D10 Dashamsha: career and public standing.', 'D12 Dwadashamsha: parents and ancestry.'],
    ['D1 राशि: मुख्य जन्म कुंडली; पूरा जीवन एक तस्वीर में।', 'D3 द्रेष्काण: भाई-बहन, साहस और प्रयास।', 'D7 सप्तांश: संतान और रचनात्मकता।', 'D9 नवांश: विवाह, साझेदारी और हर ग्रह की भीतरी शक्ति।', 'D10 दशमांश: करियर और सार्वजनिक प्रतिष्ठा।', 'D12 द्वादशांश: माता-पिता और वंश।'],
    ['D1 রাশি: মূল জন্মকুণ্ডলী; পুরো জীবন এক ছবিতে।', 'D3 দ্রেক্কাণ: ভাইবোন, সাহস ও প্রচেষ্টা।', 'D7 সপ্তাংশ: সন্তান ও সৃজনশীলতা।', 'D9 নবাংশ: বিবাহ, অংশীদারি ও প্রতিটি গ্রহের অন্তর্নিহিত শক্তি।', 'D10 দশমাংশ: ক্যারিয়ার ও জনমর্যাদা।', 'D12 দ্বাদশাংশ: পিতামাতা ও বংশ।'],
    ['D1 Rashi: mukhya janm kundali; poora jeevan ek tasveer mein.', 'D3 Drekkan: bhai-behen, saahas aur prayas.', 'D7 Saptamsha: santaan aur rachnaatmakta.', 'D9 Navamsha: vivah, saajhedaari aur har graha ki bheetari shakti.', 'D10 Dashamsha: career aur saarvajanik pratishtha.', 'D12 Dwadashamsha: mata-pita aur vansh.']);
  K('xLearnYoga',
    'What it is: a yoga is a special combination of planets in your chart. Why it matters: it points to a talent, a strength or a challenge that is part of your nature. How to read it: treat it as a tendency that can show up at any time, most strongly in the periods of the planets that form it. It is never a guarantee.',
    'यह क्या है: योग आपकी कुंडली में ग्रहों का एक विशेष संयोग है। क्यों मायने रखता है: यह किसी प्रतिभा, ताकत या चुनौती की ओर इशारा करता है जो आपके स्वभाव का हिस्सा है। कैसे पढ़ें: इसे ऐसी प्रवृत्ति मानें जो कभी भी दिख सकती है, सबसे ज़्यादा उन ग्रहों की दशाओं में जो इसे बनाते हैं। यह कभी गारंटी नहीं है।',
    'এটি কী: যোগ আপনার কুণ্ডলীতে গ্রহদের একটি বিশেষ সংযোগ। কেন গুরুত্বপূর্ণ: এটি এমন প্রতিভা, শক্তি বা চ্যালেঞ্জের ইঙ্গিত দেয় যা আপনার স্বভাবের অংশ। কীভাবে পড়বেন: এটিকে এমন প্রবণতা ভাবুন যা যেকোনো সময় দেখা দিতে পারে, সবচেয়ে বেশি যে গ্রহেরা এটি গড়েছে তাদের দশায়। এটি কখনও নিশ্চয়তা নয়।',
    'Yeh kya hai: yog aapki kundali mein grahon ka ek vishesh sanyog hai. Kyon matlab rakhta hai: yeh kisi pratibha, taakat ya chunauti ki or ishara karta hai jo aapke swabhav ka hissa hai. Kaise padhein: ise aisi pravritti maanein jo kabhi bhi dikh sakti hai, sabse zyada un grahon ki dashaon mein jo ise banate hain. Yeh kabhi guarantee nahi hai.');
  K('xLearnAreas',
    'What it is: each life area is judged from its houses, the rulers of those houses and the planets that stand for it (for example Venus for love and Saturn for work). Why it matters: the label shows how well supported that area is by your birth chart alone. How to read it: this is your lifelong base. The Home tab adds your running dasha and the planets moving today.',
    'यह क्या है: हर जीवन क्षेत्र को उसके भावों, उन भावों के स्वामियों और उसके कारक ग्रहों (जैसे प्रेम के लिए शुक्र, काम के लिए शनि) से परखा जाता है। क्यों मायने रखता है: लेबल बताता है कि केवल जन्म कुंडली से वह क्षेत्र कितना समर्थित है। कैसे पढ़ें: यह आपका जीवन भर का आधार है। होम टैब इसमें चल रही दशा और आज गोचर करते ग्रह जोड़ता है।',
    'এটি কী: প্রতিটি জীবনক্ষেত্র বিচার করা হয় তার ভাব, সেই ভাবের অধিপতি এবং তার কারক গ্রহ (যেমন প্রেমের জন্য শুক্র, কাজের জন্য শনি) দিয়ে। কেন গুরুত্বপূর্ণ: লেবেল দেখায় শুধু জন্মকুণ্ডলী থেকে সেই ক্ষেত্র কতটা সমর্থিত। কীভাবে পড়বেন: এটি আপনার আজীবনের ভিত্তি। হোম ট্যাব এতে চলমান দশা ও আজ গোচরে থাকা গ্রহ যোগ করে।',
    'Yeh kya hai: har jeevan kshetra ko uske bhavon, un bhavon ke swamiyon aur uske karak grahon (jaise prem ke liye Shukra, kaam ke liye Shani) se parakha jaata hai. Kyon matlab rakhta hai: label batata hai ki keval janm kundali se woh kshetra kitna samarthit hai. Kaise padhein: yeh aapka jeevan bhar ka aadhaar hai. Home tab ismein chal rahi dasha aur aaj gochar karte graha jodta hai.');
  K('xLearnLive',
    'What it is: gochara means the planets moving through the sky now, counted from your Moon sign. Why it matters: slow planets set the tone for months and years, and Saturn near your Moon sign brings Sade Sati, the 7.5-year period when Saturn passes the 12th, 1st and 2nd signs from your Moon sign. Tradition describes it as a time of tests, responsibility and slow but lasting growth. How to read it: the effect depends on your chart and your dasha, so read it together with them.',
    'यह क्या है: गोचर का अर्थ है आकाश में अभी चल रहे ग्रह, जो आपकी चंद्र राशि से गिने जाते हैं। क्यों मायने रखता है: धीमे ग्रह महीनों और सालों का स्वर तय करते हैं, और शनि आपकी चंद्र राशि के पास हो तो साढ़ेसाती होती है, यानी साढ़े सात साल जब शनि चंद्र राशि से 12वीं, 1ली और 2री राशि से गुज़रता है। परंपरा इसे परीक्षा, ज़िम्मेदारी और धीमी पर टिकाऊ प्रगति का समय बताती है। कैसे पढ़ें: असर आपकी कुंडली और दशा पर निर्भर है, इसलिए इन्हें साथ में पढ़ें।',
    'এটি কী: গোচর মানে এখন আকাশে চলমান গ্রহ, যা আপনার চন্দ্র রাশি থেকে গোনা হয়। কেন গুরুত্বপূর্ণ: ধীরগতির গ্রহ মাস ও বছরের সুর বাঁধে, আর শনি আপনার চন্দ্র রাশির কাছে এলে সাড়েসাতি হয়, অর্থাৎ সাড়ে সাত বছর যখন শনি চন্দ্র রাশি থেকে ১২শ, ১ম ও ২য় রাশি দিয়ে যায়। ঐতিহ্য একে পরীক্ষা, দায়িত্ব এবং ধীর কিন্তু স্থায়ী অগ্রগতির সময় বলে। কীভাবে পড়বেন: প্রভাব আপনার কুণ্ডলী ও দশার ওপর নির্ভর করে, তাই এগুলির সঙ্গে মিলিয়ে পড়ুন।',
    'Yeh kya hai: gochar ka arth hai aakash mein abhi chal rahe graha, jo aapki Chandra rashi se ginay jaate hain. Kyon matlab rakhta hai: dheeme graha mahinon aur saalon ka swar tay karte hain, aur Shani aapki Chandra rashi ke paas ho to Sade Sati hoti hai, yaani saade saat saal jab Shani Chandra rashi se 12vin, 1li aur 2ri rashi se guzarta hai. Parampara ise pariksha, zimmedaari aur dheemi par tikau pragati ka samay batati hai. Kaise padhein: asar aapki kundali aur dasha par nirbhar hai, isliye inhein saath mein padhein.');
  K('xLearnHome',
    'How to read this page: each card is one area of life. The label compares this period with typical periods. "Why this result" lists the reasons in order: your birth chart, your running dasha, and the planets moving now. Under it you will find what that can look like in daily life, and how it may connect with your own recent experience.',
    'इस पन्ने को कैसे पढ़ें: हर कार्ड जीवन का एक क्षेत्र है। लेबल इस अवधि की तुलना सामान्य अवधियों से करता है। "यह नतीजा क्यों?" कारणों को क्रम से बताता है: आपकी जन्म कुंडली, चल रही दशा और अभी चल रहे ग्रह। उसके नीचे आपको दिखेगा कि रोज़मर्रा के जीवन में यह कैसा दिख सकता है, और आपके हाल के अनुभव से कैसे जुड़ सकता है।',
    'এই পাতা কীভাবে পড়বেন: প্রতিটি কার্ড জীবনের একটি ক্ষেত্র। লেবেল এই সময়কে সাধারণ সময়ের সঙ্গে তুলনা করে। "এই ফল কেন?" কারণগুলি ক্রমানুসারে বলে: আপনার জন্মকুণ্ডলী, চলমান দশা এবং এখন চলমান গ্রহ। তার নিচে পাবেন দৈনন্দিন জীবনে এটি কেমন দেখাতে পারে এবং আপনার সাম্প্রতিক অভিজ্ঞতার সঙ্গে কীভাবে মিলতে পারে।',
    'Is panne ko kaise padhein: har card jeevan ka ek kshetra hai. Label is avadhi ki tulna samanya avadhiyon se karta hai. "Yeh nateeja kyon?" karanon ko kram se batata hai: aapki janm kundali, chal rahi dasha aur abhi chal rahe graha. Uske neeche aapko dikhega ki rozmarra ke jeevan mein yeh kaisa dikh sakta hai, aur aapke haal ke anubhav se kaise jud sakta hai.');
  K('xRecentCheck', 'Does this match what you have seen lately? If yes, the same pattern may continue. If not, remember this is a tendency from tradition and not a fact about you.', 'क्या यह आपने हाल में जो देखा उससे मेल खाता है? अगर हाँ, तो यही रुझान आगे भी रह सकता है। अगर नहीं, तो याद रखें कि यह परंपरा से मिली प्रवृत्ति है, आपके बारे में तथ्य नहीं।', 'এটি কি সম্প্রতি আপনি যা দেখেছেন তার সঙ্গে মেলে? মিললে একই ধারা চলতে পারে। না মিললে মনে রাখুন এটি ঐতিহ্য থেকে পাওয়া প্রবণতা, আপনার সম্পর্কে তথ্য নয়।', 'Kya yeh aapne haal mein jo dekha usse mel khata hai? Agar haan, to yahi rujhaan aage bhi reh sakta hai. Agar nahi, to yaad rakhein ki yeh parampara se mili pravritti hai, aapke baare mein tathya nahi.');

  // ---- Life events ---------------------------------------------------------------
  K('xEvIntro',
    'Add things that happened in your life (a job change, a move, a marriage, starting a course, an illness, a loss or a big gain) or what is going on now. The app shows which life period you were in, where Saturn and Jupiter were, and whether the classical markers for that area were active. This is a way to reflect. It does not prove anything, and your events stay on this device.',
    'अपने जीवन में हुई बातें जोड़ें (नौकरी बदलना, घर बदलना, विवाह, कोर्स शुरू करना, बीमारी, कोई नुकसान या बड़ा लाभ) या जो अभी चल रहा है। ऐप दिखाता है कि तब आप कौन-सी दशा में थे, शनि और गुरु कहाँ थे, और उस क्षेत्र के पारंपरिक संकेत सक्रिय थे या नहीं। यह सोचने का एक तरीका है। इससे कुछ सिद्ध नहीं होता, और आपकी घटनाएँ इसी डिवाइस पर रहती हैं।',
    'আপনার জীবনে যা ঘটেছে তা যোগ করুন (চাকরি বদল, বাসা বদল, বিয়ে, কোর্স শুরু, অসুস্থতা, ক্ষতি বা বড় লাভ) অথবা এখন যা চলছে। অ্যাপ দেখায় তখন আপনি কোন দশায় ছিলেন, শনি ও বৃহস্পতি কোথায় ছিল, এবং সেই ক্ষেত্রের ঐতিহ্যগত সংকেত সক্রিয় ছিল কি না। এটি ভাবনার একটি উপায়। এতে কিছু প্রমাণ হয় না, আর আপনার ঘটনাগুলি এই ডিভাইসেই থাকে।',
    'Apne jeevan mein hui baatein jodein (naukri badalna, ghar badalna, vivah, course shuru karna, bimari, koi nuksaan ya bada laabh) ya jo abhi chal raha hai. App dikhata hai ki tab aap kaun-si dasha mein the, Shani aur Guru kahan the, aur us kshetra ke paramparik sanket sakriya the ya nahi. Yeh sochne ka ek tareeka hai. Isse kuch siddh nahi hota, aur aapki ghatnayein isi device par rehti hain.');
  K('xEvMonth', 'Month and year', 'माह और वर्ष', 'মাস ও বছর', 'Maah aur varsh');
  K('xEvArea', 'Area of life', 'जीवन का क्षेत्र', 'জীবনের ক্ষেত্র', 'Jeevan ka kshetra');
  K('xEvText', 'What happened (a few words)', 'क्या हुआ (कुछ शब्दों में)', 'কী ঘটেছিল (কয়েকটি শব্দে)', 'Kya hua (kuch shabdon mein)');
  K('xEvTextPh', 'for example: changed job', 'जैसे: नौकरी बदली', 'যেমন: চাকরি বদলালাম', 'jaise: naukri badli');
  K('xEvAdd', 'Add this event', 'यह घटना जोड़ें', 'এই ঘটনা যোগ করুন', 'Yeh ghatna jodein');
  K('xEvDel', 'Remove', 'हटाएँ', 'সরান', 'Hataayein');
  K('xEvNone', 'No events added yet. Add three to five events you remember well to see how they sit with your life periods.', 'अभी कोई घटना नहीं जोड़ी गई। जो तीन से पाँच घटनाएँ आपको अच्छी तरह याद हैं वे जोड़ें, फिर देखें कि वे आपकी दशाओं से कैसे मिलती हैं।', 'এখনও কোনো ঘটনা যোগ করা হয়নি। যে তিন থেকে পাঁচটি ঘটনা ভালো মনে আছে সেগুলি যোগ করুন, তারপর দেখুন সেগুলি আপনার দশার সঙ্গে কেমন মেলে।', 'Abhi koi ghatna nahi jodi gayi. Jo teen se paanch ghatnayein aapko achhi tarah yaad hain woh jodein, phir dekhein ki ve aapki dashaon se kaise milti hain.');
  K('xEvBad', 'Please choose a month and an area of life.', 'कृपया माह और जीवन का क्षेत्र चुनें।', 'অনুগ্রহ করে মাস ও জীবনের ক্ষেত্র বেছে নিন।', 'Kripya maah aur jeevan ka kshetra chunein.');
  K('xEvFuture', 'Please choose a month that has already begun. Predictions for later dates are on the Home tab.', 'कृपया ऐसा माह चुनें जो शुरू हो चुका है। आगे की तारीख़ों की भविष्यवाणी होम टैब पर है।', 'অনুগ্রহ করে এমন মাস বেছে নিন যা শুরু হয়ে গেছে। পরবর্তী তারিখের ভবিষ্যদ্বাণী হোম ট্যাবে আছে।', 'Kripya aisa maah chunein jo shuru ho chuka hai. Aage ki tarikhon ki bhavishyavani Home tab par hai.');
  K('xEvBeforeBirth', 'That month is before your birth.', 'वह माह आपके जन्म से पहले का है।', 'ওই মাস আপনার জন্মের আগের।', 'Woh maah aapke janm se pehle ka hai.');
  K('xEvMany', 'You can save up to 30 events.', 'आप अधिकतम 30 घटनाएँ सहेज सकते हैं।', 'আপনি সর্বোচ্চ ৩০টি ঘটনা সংরক্ষণ করতে পারেন।', 'Aap adhiktam 30 ghatnayein sahej sakte hain.');
  K('xEvPeriod', 'Running period then: {maha} main period and {antar} sub-period. {tie}', 'तब चल रही दशा: {maha} की महादशा और {antar} की अंतर्दशा। {tie}', 'তখন চলমান দশা: {maha}-এর মহাদশা ও {antar}-এর অন্তর্দশা। {tie}', 'Tab chal rahi dasha: {maha} ki mahadasha aur {antar} ki antardasha. {tie}');
  K('xEvTieYes', '{planet} is tied to {area} in your chart.', 'आपकी कुंडली में {planet} का {area} से संबंध है।', 'আপনার কুণ্ডলীতে {planet}-এর {area}-এর সঙ্গে সম্পর্ক আছে।', 'Aapki kundali mein {planet} ka {area} se sambandh hai.');
  K('xEvTieNo', '{planet} is not directly tied to {area}.', '{planet} का {area} से सीधा संबंध नहीं है।', '{planet}-এর {area}-এর সঙ্গে সরাসরি সম্পর্ক নেই।', '{planet} ka {area} se seedha sambandh nahi hai.');
  K('xEvJup', 'Jupiter was in house {h} from your Moon ({fav}).{inArea}', 'गुरु आपकी चंद्र राशि से {h}वें भाव में था ({fav})।{inArea}', 'বৃহস্পতি আপনার চন্দ্র রাশি থেকে {h} নম্বর ভাবে ছিল ({fav})।{inArea}', 'Guru aapki Chandra rashi se {h}ve bhav mein tha ({fav}).{inArea}');
  K('xEvSat', 'Saturn was in house {h} from your Moon ({fav}).{inArea}{sade}', 'शनि आपकी चंद्र राशि से {h}वें भाव में था ({fav})।{inArea}{sade}', 'শনি আপনার চন্দ্র রাশি থেকে {h} নম্বর ভাবে ছিল ({fav})।{inArea}{sade}', 'Shani aapki Chandra rashi se {h}ve bhav mein tha ({fav}).{inArea}{sade}');
  K('xEvInArea', ' That house is linked to {area}.', ' वह भाव {area} से जुड़ा है।', ' ওই ভাব {area}-এর সঙ্গে যুক্ত।', ' Woh bhav {area} se juda hai.');
  K('xEvSade', ' This was part of Sade Sati (Saturn near your Moon sign).', ' यह साढ़ेसाती का हिस्सा था (शनि आपकी चंद्र राशि के पास)।', ' এটি সাড়েসাতির অংশ ছিল (শনি আপনার চন্দ্র রাশির কাছে)।', ' Yeh Sade Sati ka hissa tha (Shani aapki Chandra rashi ke paas).');
  K('xEvLink',
    ['Several classical markers pointed to {area} at that time, which fits what you describe. Astrology would say this period highlighted it.', 'One or two classical markers pointed to {area} at that time. They may partly explain what you describe.', 'The classical markers for {area} were not especially active then. Not every event shows in a chart, so treat this only as a way to reflect.'],
    ['उस समय कई पारंपरिक संकेत {area} की ओर इशारा कर रहे थे, जो आपके बताए अनुभव से मेल खाता है। ज्योतिष कहेगा कि उस दौर ने इसे उभारा।', 'उस समय एक-दो पारंपरिक संकेत {area} की ओर इशारा कर रहे थे। वे आपके बताए अनुभव को कुछ हद तक समझा सकते हैं।', 'उस समय {area} के पारंपरिक संकेत ख़ास सक्रिय नहीं थे। हर घटना कुंडली में नहीं दिखती, इसलिए इसे केवल सोचने का एक तरीका मानें।'],
    ['তখন একাধিক ঐতিহ্যগত সংকেত {area}-এর দিকে ইঙ্গিত করছিল, যা আপনার বর্ণনার সঙ্গে মেলে। জ্যোতিষ বলবে ওই সময় এটিকে তুলে ধরেছিল।', 'তখন এক-দুটি ঐতিহ্যগত সংকেত {area}-এর দিকে ইঙ্গিত করছিল। সেগুলি আপনার বর্ণনা আংশিক ব্যাখ্যা করতে পারে।', 'তখন {area}-এর ঐতিহ্যগত সংকেত বিশেষ সক্রিয় ছিল না। প্রতিটি ঘটনা কুণ্ডলীতে দেখা যায় না, তাই একে শুধু ভাবনার উপায় হিসেবে নিন।'],
    ['Us samay kai paramparik sanket {area} ki or ishara kar rahe the, jo aapke bataye anubhav se mel khata hai. Jyotish kahega ki us daur ne ise ubhara.', 'Us samay ek-do paramparik sanket {area} ki or ishara kar rahe the. Ve aapke bataye anubhav ko kuch had tak samjha sakte hain.', 'Us samay {area} ke paramparik sanket khaas sakriya nahi the. Har ghatna kundali mein nahi dikhti, isliye ise keval sochne ka ek tareeka maanein.']);
  K('xEvMarkers', 'Markers active: {n} of {of} (main period, sub-period, Jupiter, Saturn).', 'सक्रिय संकेत: {of} में से {n} (महादशा, अंतर्दशा, गुरु, शनि)।', 'সক্রিয় সংকেত: {of}-এর মধ্যে {n} (মহাদশা, অন্তর্দশা, বৃহস্পতি, শনি)।', 'Sakriya sanket: {of} mein se {n} (mahadasha, antardasha, Guru, Shani).');
  K('xEvCaution', 'Note: some of these markers are active in many months for many people, so a match is something to think about, not proof.', 'ध्यान दें: इनमें से कुछ संकेत कई लोगों के लिए कई महीनों में सक्रिय रहते हैं, इसलिए मेल मिलना सोचने की बात है, प्रमाण नहीं।', 'মনে রাখুন: এই সংকেতগুলির কয়েকটি অনেক মানুষের জন্য অনেক মাসেই সক্রিয় থাকে, তাই মিলে যাওয়া ভাবার বিষয়, প্রমাণ নয়।', 'Dhyan dein: inmein se kuch sanket kai logon ke liye kai mahinon mein sakriya rehte hain, isliye mel milna sochne ki baat hai, praman nahi.');
  K('xEvYourNote', 'You wrote: {text}', 'आपने लिखा: {text}', 'আপনি লিখেছেন: {text}', 'Aapne likha: {text}');

  // ---- Why now ---------------------------------------------------------------------
  K('xNowSky',
    'Right now Jupiter is in house {jup} and Saturn in house {sat}, both counted from your Moon sign. Jupiter is a {jupFav} place and Saturn is a {satFav} place by the classical rules.',
    'अभी गुरु भाव {jup} में और शनि भाव {sat} में है, दोनों आपकी चंद्र राशि से गिने गए हैं। पारंपरिक नियमों से गुरु {jupFav} स्थान में और शनि {satFav} स्थान में है।',
    'এখন বৃহস্পতি ভাব {jup}-এ এবং শনি ভাব {sat}-এ, দুটিই আপনার চন্দ্র রাশি থেকে গোনা। ঐতিহ্যগত নিয়মে বৃহস্পতি {jupFav} স্থানে এবং শনি {satFav} স্থানে।',
    'Abhi Guru bhav {jup} mein aur Shani bhav {sat} mein hai, dono aapki Chandra rashi se ginay gaye hain. Paramparik niyamon se Guru {jupFav} sthan mein aur Shani {satFav} sthan mein hai.');
  K('xFavWord', ['favourable', 'testing'], ['अनुकूल', 'कठिन'], ['অনুকূল', 'কঠিন'], ['anukool', 'kathin']);
  K('xNowAreas',
    'Over the next 12 months the areas that look most supported are {best}. The areas that need the most care are {worst}.',
    'अगले 12 महीनों में सबसे ज़्यादा समर्थित क्षेत्र हैं: {best}। सबसे ज़्यादा सावधानी वाले क्षेत्र हैं: {worst}।',
    'আগামী ১২ মাসে সবচেয়ে বেশি সমর্থিত ক্ষেত্র: {best}। সবচেয়ে বেশি যত্নের ক্ষেত্র: {worst}।',
    'Agle 12 mahinon mein sabse zyada samarthit kshetra hain: {best}. Sabse zyada saavdhaani wale kshetra hain: {worst}.');
  K('xNowHow',
    'How to use this: lean into the supported areas with real plans, and in the careful areas keep things simple, double-check and be patient. Then see the Home tab for the reasons behind each area.',
    'इसका उपयोग कैसे करें: समर्थित क्षेत्रों में असली योजनाएँ बनाएँ, और सावधानी वाले क्षेत्रों में चीज़ें सरल रखें, दोबारा जाँचें और धैर्य रखें। हर क्षेत्र के कारण होम टैब पर देखें।',
    'কীভাবে কাজে লাগাবেন: সমর্থিত ক্ষেত্রে বাস্তব পরিকল্পনা করুন, আর সতর্ক ক্ষেত্রে সবকিছু সহজ রাখুন, আবার দেখে নিন এবং ধৈর্য ধরুন। প্রতিটি ক্ষেত্রের কারণ হোম ট্যাবে দেখুন।',
    'Iska upyog kaise karein: samarthit kshetron mein asli yojanayein banayein, aur saavdhaani wale kshetron mein cheezein saral rakhein, dobara jaanchein aur dhairya rakhein. Har kshetra ke karan Home tab par dekhein.');
  K('xAreaNames', ['work', 'money', 'love', 'marriage', 'family', 'health habits', 'studies', 'travel', 'spiritual life'], ['काम', 'धन', 'प्रेम', 'विवाह', 'परिवार', 'सेहत की आदतें', 'पढ़ाई', 'यात्रा', 'आध्यात्मिक जीवन'], ['কাজ', 'অর্থ', 'প্রেম', 'বিবাহ', 'পরিবার', 'স্বাস্থ্যাভ্যাস', 'পড়াশোনা', 'ভ্রমণ', 'আধ্যাত্মিক জীবন'], ['kaam', 'dhan', 'prem', 'vivah', 'parivar', 'sehat ki aadatein', 'padhai', 'yatra', 'aadhyatmik jeevan']);
  K('xSecTable', 'This table in plain words', 'यह तालिका सरल शब्दों में', 'এই সারণি সহজ ভাষায়', 'Yeh talika saral shabdon mein');
  K('xPrint', 'Understand your chart (plain words)', 'अपनी कुंडली समझें (सरल शब्दों में)', 'আপনার কুণ্ডলী বুঝুন (সহজ ভাষায়)', 'Apni kundali samjhein (saral shabdon mein)');

  K('xNatalLine',
    'Birth chart: this area is rated "{label}". It is read from house {hs} ({sigs}) and from {karakas}, the planets that stand for it.',
    'जन्म कुंडली: यह क्षेत्र "{label}" आँका गया है। इसे भाव {hs} ({sigs}) और {karakas} से पढ़ा जाता है, जो इसके कारक ग्रह हैं।',
    'জন্মকুণ্ডলী: এই ক্ষেত্র "{label}" মূল্যায়িত। এটি ভাব {hs} ({sigs}) এবং {karakas} থেকে পড়া হয়, যারা এর কারক গ্রহ।',
    'Janm kundali: yeh kshetra "{label}" aanka gaya hai. Ise bhav {hs} ({sigs}) aur {karakas} se padha jaata hai, jo iske karak graha hain.');

  // ---- Ask tab topics ------------------------------------------------------------------
  K('xHouseLine',
    'House {h} stands for {sig}. In your chart it is {sign}, ruled by {lord}, which sits in house {lh}. Planets in this house: {planets}.',
    'भाव {h} {sig} का भाव है। आपकी कुंडली में यह {sign} राशि है, जिसका स्वामी {lord} भाव {lh} में बैठा है। इस भाव में ग्रह: {planets}।',
    'ভাব {h} মানে {sig}। আপনার কুণ্ডলীতে এটি {sign} রাশি, যার অধিপতি {lord} ভাব {lh}-এ বসে আছে। এই ভাবে গ্রহ: {planets}।',
    'Bhav {h} {sig} ka bhav hai. Aapki kundali mein yeh {sign} rashi hai, jiska swami {lord} bhav {lh} mein baitha hai. Is bhav mein graha: {planets}.');
  K('xHouseNone', 'none', 'कोई नहीं', 'কোনোটি নেই', 'koi nahi');
  K('xHouseHow',
    'How to read it: planets sitting here bring their own themes into this part of life, and the condition of its ruler shows how smoothly things tend to go.',
    'कैसे पढ़ें: यहाँ बैठे ग्रह जीवन के इस हिस्से में अपने विषय लाते हैं, और इसके स्वामी की स्थिति बताती है कि चीज़ें कितनी सहजता से चलती हैं।',
    'কীভাবে পড়বেন: এখানে বসা গ্রহ জীবনের এই অংশে নিজের বিষয় আনে, আর এর অধিপতির অবস্থা দেখায় বিষয়গুলি কতটা মসৃণ চলে।',
    'Kaise padhein: yahan baithe graha jeevan ke is hisse mein apne vishay laate hain, aur iske swami ki sthiti batati hai ki cheezein kitni sahajta se chalti hain.');
  K('xSadeNone', 'Sade Sati is not running now: Saturn is in house {h} from your Moon sign.', 'साढ़ेसाती अभी नहीं चल रही: शनि आपकी चंद्र राशि से {h}वें भाव में है।', 'সাড়েসাতি এখন চলছে না: শনি আপনার চন্দ্র রাশি থেকে {h} নম্বর ভাবে।', 'Sade Sati abhi nahi chal rahi: Shani aapki Chandra rashi se {h}ve bhav mein hai.');
  K('xNeedTime',
    'Your birth time is unknown, so the Lagna, the houses and the dasha cannot be worked out reliably. The Moon sign and the transits on the Home tab still work.',
    'आपका जन्म समय पता नहीं है, इसलिए लग्न, भाव और दशा भरोसे से नहीं निकाले जा सकते। चंद्र राशि और होम टैब के गोचर फिर भी काम करते हैं।',
    'আপনার জন্মসময় জানা নেই, তাই লগ্ন, ভাব ও দশা নির্ভরযোগ্যভাবে বের করা যায় না। চন্দ্র রাশি ও হোম ট্যাবের গোচর তবুও কাজ করে।',
    'Aapka janm samay pata nahi hai, isliye lagna, bhav aur dasha bharose se nahi nikaale ja sakte. Chandra rashi aur Home tab ke gochar phir bhi kaam karte hain.');
  K('xYogaNone', 'No major yoga or dosha was found by the rules used here.', 'यहाँ इस्तेमाल हुए नियमों से कोई बड़ा योग या दोष नहीं मिला।', 'এখানে ব্যবহৃত নিয়মে কোনো বড় যোগ বা দোষ পাওয়া যায়নি।', 'Yahan istemal hue niyamon se koi bada yog ya dosh nahi mila.');
  K('xTopicMore', 'You can also ask about your Moon sign, Lagna, dasha, any planet or house, Sade Sati, yogas or today\'s panchang.', 'आप अपनी चंद्र राशि, लग्न, दशा, किसी भी ग्रह या भाव, साढ़ेसाती, योग या आज के पंचांग के बारे में भी पूछ सकते हैं।', 'আপনি আপনার চন্দ্র রাশি, লগ্ন, দশা, যেকোনো গ্রহ বা ভাব, সাড়েসাতি, যোগ বা আজকের পঞ্চাঙ্গ নিয়েও জিজ্ঞাসা করতে পারেন।', 'Aap apni Chandra rashi, lagna, dasha, kisi bhi graha ya bhav, Sade Sati, yog ya aaj ke panchang ke baare mein bhi pooch sakte hain.');

  K('xSadeTitle', 'Sade Sati and Saturn now', 'साढ़ेसाती और अभी का शनि', 'সাড়েসাতি ও এখনকার শনি', 'Sade Sati aur abhi ka Shani');


  // ---- India-only setup, birth-form guidance, privacy note and chart management --------------------
  K('nPrivacy',
    'Private by design: what you type here is saved only on this device. There is no account and no server, so nobody else can see it. Only the city name you search for is sent to a free place-search service.',
    'निजी रहती है आपकी जानकारी: यहाँ जो भी लिखते हैं वह केवल इसी डिवाइस में सहेजा जाता है। कोई खाता या सर्वर नहीं है, इसलिए कोई और इसे नहीं देख सकता। सिर्फ़ जिस शहर का नाम आप खोजते हैं, वही एक मुफ़्त स्थान-खोज सेवा को भेजा जाता है।',
    'আপনার তথ্য গোপন থাকে: এখানে যা লেখেন তা কেবল এই ডিভাইসেই সংরক্ষিত হয়। কোনো অ্যাকাউন্ট বা সার্ভার নেই, তাই অন্য কেউ এটি দেখতে পারে না। শুধু যে শহরের নাম খোঁজেন সেটিই একটি বিনামূল্যের স্থান-খোঁজা সেবায় পাঠানো হয়।',
    'Aapki jaankari private rehti hai: yahan jo likhte hain woh sirf isi device mein save hota hai. Koi account ya server nahi hai, isliye koi aur ise nahi dekh sakta. Sirf jis shehar ka naam aap search karte hain, wahi ek free place-search service ko jaata hai.');
  K('nCountry', 'Country', 'देश', 'দেশ', 'Desh');
  K('nIndia', 'India', 'भारत', 'ভারত', 'Bharat');
  K('nCountryNote',
    'For now this app is for India only and uses the Indian (Vedic) method: Lahiri ayanamsa, Moon sign (Rashi), Vimshottari dasha and whole-sign houses. Other countries will be added later.',
    'अभी यह ऐप केवल भारत के लिए है और भारतीय (वैदिक) पद्धति इस्तेमाल करता है: लाहिड़ी अयनांश, चंद्र राशि, विंशोत्तरी दशा और राशि-आधारित भाव। दूसरे देश बाद में जुड़ेंगे।',
    'এখনকার জন্য এই অ্যাপ শুধু ভারতের জন্য এবং ভারতীয় (বৈদিক) পদ্ধতি ব্যবহার করে: লাহিড়ী অয়নাংশ, চন্দ্র রাশি, বিংশোত্তরী দশা ও রাশিভিত্তিক ভাব। অন্য দেশ পরে যোগ হবে।',
    'Abhi yeh app sirf Bharat ke liye hai aur Bharatiya (Vedic) paddhati use karta hai: Lahiri ayanamsha, Chandra rashi, Vimshottari dasha aur rashi-aadharit bhav. Doosre desh baad mein judenge.');
  K('nPlaceHow',
    'How to add the place: type your birth city or town, press Search, then tap the right place in the list. Choosing from the list fills in the exact location, which keeps the lagna correct. Search shows places in India.',
    'स्थान कैसे जोड़ें: अपना जन्म शहर या कस्बा लिखें, "खोजें" दबाएँ, फिर सूची में से सही जगह चुनें। सूची से चुनने पर सटीक स्थान अपने-आप भर जाता है, जिससे लग्न सही रहता है। खोज में भारत के स्थान दिखते हैं।',
    'স্থান কীভাবে যোগ করবেন: আপনার জন্মশহর বা শহরতলির নাম লিখুন, "খুঁজুন" চাপুন, তারপর তালিকা থেকে সঠিক জায়গাটি বেছে নিন। তালিকা থেকে বাছলে সঠিক অবস্থান নিজে থেকেই বসে যায়, এতে লগ্ন ঠিক থাকে। খোঁজে ভারতের স্থান দেখানো হয়।',
    'Jagah kaise jodein: apna janm shehar ya kasba likhein, "Khojein" dabayein, phir list mein se sahi jagah chunein. List se chunne par sahi location apne aap bhar jaati hai, jisse lagna sahi rehta hai. Search mein Bharat ki jagahein dikhti hain.');
  K('nNeedPick',
    'Please press Search and pick your birth place from the list, or type the latitude and longitude yourself.',
    'कृपया "खोजें" दबाकर सूची से अपना जन्म स्थान चुनें, या अक्षांश और देशांतर खुद भरें।',
    'অনুগ্রহ করে "খুঁজুন" চেপে তালিকা থেকে আপনার জন্মস্থান বেছে নিন, অথবা অক্ষাংশ ও দ্রাঘিমাংশ নিজে লিখুন।',
    'Kripya "Khojein" dabakar list se apna janm sthan chunein, ya latitude aur longitude khud bharein.');
  K('nDeleteHere', 'Delete this person\'s saved data', 'इस व्यक्ति का सहेजा डेटा मिटाएँ', 'এই ব্যক্তির সংরক্ষিত তথ্য মুছুন', 'Is vyakti ka save data mitayein');
  K('nDeleteHome', 'Delete this person\'s data', 'इस व्यक्ति का डेटा मिटाएँ', 'এই ব্যক্তির তথ্য মুছুন', 'Is vyakti ka data mitayein');
  K('nAnother', 'Check another person\'s chart', 'किसी और की कुंडली देखें', 'অন্য কারও কুণ্ডলী দেখুন', 'Kisi aur ki kundali dekhein');
  K('nHomeManage', 'Saved charts on this device', 'इस डिवाइस पर सहेजी कुंडलियाँ', 'এই ডিভাইসে সংরক্ষিত কুণ্ডলী', 'Is device par save ki gayi kundaliyan');
  K('nHomeManageHelp',
    'Everything stays on this device. Pick a saved person below, add someone else, or delete a chart whenever you want.',
    'सब कुछ इसी डिवाइस पर रहता है। नीचे से कोई सहेजा हुआ व्यक्ति चुनें, किसी और को जोड़ें, या जब चाहें कुंडली मिटा दें।',
    'সবকিছু এই ডিভাইসেই থাকে। নিচ থেকে কোনো সংরক্ষিত ব্যক্তি বেছে নিন, অন্য কাউকে যোগ করুন, বা যখন খুশি কুণ্ডলী মুছে দিন।',
    'Sab kuch isi device par rehta hai. Neeche se koi saved vyakti chunein, kisi aur ko jodein, ya jab chahein kundali mita dein.');
  K('nPickPerson', 'Show chart for', 'किसकी कुंडली देखें', 'কার কুণ্ডলী দেখবেন', 'Kiski kundali dekhein');


  // ---- Detailed analysis on every prediction card ---------------------------------------------------------------
  // Section titles
  K('aSecNow', 'What is happening now', 'अभी क्या चल रहा है', 'এখন কী চলছে', 'Abhi kya chal raha hai');
  K('aSecWhy', 'Why the phase looks like this', 'यह दौर ऐसा क्यों दिख रहा है', 'এই সময়টা এমন কেন দেখাচ্ছে', 'Yeh daur aisa kyon dikh raha hai');
  K('aSecCan', 'What is likely to show up', 'क्या दिखने की संभावना है', 'কী দেখা যাওয়ার সম্ভাবনা আছে', 'Kya dikhne ki sambhavna hai');
  K('aSecDo', 'What you can do', 'आप क्या कर सकते हैं', 'আপনি কী করতে পারেন', 'Aap kya kar sakte hain');
  K('aSecWhen', 'When it can change', 'यह कब बदल सकता है', 'এটি কখন বদলাতে পারে', 'Yeh kab badal sakta hai');
  K('aSecRem', 'Optional traditional remedy', 'वैकल्पिक पारंपरिक उपाय', 'ঐচ্ছিক ঐতিহ্যবাহী প্রতিকার', 'Vaikalpik paramparik upay');
  K('aMoreSum', 'When it can change, and an optional remedy', 'यह कब बदल सकता है, और एक वैकल्पिक उपाय', 'কখন বদলাতে পারে, এবং একটি ঐচ্ছিক প্রতিকার', 'Kab badal sakta hai, aur ek vaikalpik upay');

  // One-line headline for each area; each list is [supportive, mixed, testing]
  K('aHead_career',
    ['A supportive stretch for work: effort is more likely to be noticed and rewarded.', 'Work moves in fits and starts: some things flow, others need a second try.', 'Work feels heavy and slow right now; this is a time to consolidate, not to gamble.'],
    ['काम के लिए सहयोगी दौर: मेहनत पर ध्यान जाने और उसका फल मिलने की संभावना ज़्यादा है।', 'काम रुक-रुककर चलता है: कुछ चीज़ें सहज होती हैं, कुछ को दूसरी कोशिश चाहिए।', 'काम अभी भारी और धीमा लग सकता है; यह समेटने और मज़बूत करने का समय है, जुआ खेलने का नहीं।'],
    ['কাজের জন্য সহায়ক সময়: পরিশ্রম নজরে আসার ও ফল পাওয়ার সম্ভাবনা বেশি।', 'কাজ থেমে থেমে চলে: কিছু সহজে হয়, কিছুতে দ্বিতীয়বার চেষ্টা লাগে।', 'কাজ এখন ভারী ও ধীর লাগতে পারে; এটি গুছিয়ে নেওয়ার সময়, ঝুঁকি নেওয়ার নয়।'],
    ['Kaam ke liye madadgaar daur: mehnat par dhyan jaane aur uska phal milne ki sambhavna zyada hai.', 'Kaam ruk-ruk kar chalta hai: kuch cheezein aasani se hoti hain, kuch ko dusri koshish chahiye.', 'Kaam abhi bhaari aur dheema lag sakta hai; yeh sametne aur majboot karne ka samay hai, jua khelne ka nahi.']);
  K('aHead_wealth',
    ['Money matters look steadier, with room for sensible gains and savings.', 'Income and spending pull in different directions; keep a close eye on both.', 'Money needs a careful hand now: expenses can outrun plans, so protect what you have.'],
    ['पैसों के मामले अधिक स्थिर दिखते हैं; समझदारी से कमाई और बचत की गुंजाइश है।', 'आमदनी और खर्च अलग-अलग दिशा में खिंचते हैं; दोनों पर नज़र रखें।', 'अभी पैसों को सावधानी से सँभालना होगा: खर्च योजना से आगे निकल सकते हैं, इसलिए जो है उसे बचाएँ।'],
    ['টাকাপয়সার দিক আরও স্থির দেখাচ্ছে; বুদ্ধিমানের মতো আয় ও সঞ্চয়ের সুযোগ আছে।', 'আয় ও খরচ আলাদা দিকে টানে; দুটোর ওপরই নজর রাখুন।', 'এখন টাকা সাবধানে সামলাতে হবে: খরচ পরিকল্পনা ছাড়িয়ে যেতে পারে, তাই যা আছে তা রক্ষা করুন।'],
    ['Paison ke mamle zyada sthir dikhte hain; samajhdari se kamai aur bachat ki gunjaish hai.', 'Aamdani aur kharch alag-alag disha mein khinchte hain; dono par nazar rakhein.', 'Paison ko abhi saavdhani se sambhalna hoga: kharch yojana se aage nikal sakte hain, isliye jo hai use bachayein.']);
  K('aHead_love',
    ['Warmth and understanding come more easily in your close relationships.', 'Feelings run hot and cool in turns; clear, kind words keep things steady.', 'Emotions are sensitive now; misunderstandings are easy, so go slowly and listen more.'],
    ['क़रीबी रिश्तों में अपनापन और समझ आसानी से आती है।', 'भावनाएँ कभी गर्म तो कभी ठंडी होती हैं; साफ़ और नरम शब्द बात को सँभाले रखते हैं।', 'भावनाएँ अभी संवेदनशील हैं; ग़लतफ़हमी आसानी से हो सकती है, इसलिए धीरे चलें और ज़्यादा सुनें।'],
    ['কাছের সম্পর্কে আন্তরিকতা ও বোঝাপড়া সহজে আসে।', 'অনুভূতি কখনো গরম, কখনো ঠান্ডা হয়; পরিষ্কার ও নরম কথা সব স্থির রাখে।', 'অনুভূতি এখন সংবেদনশীল; ভুল বোঝাবুঝি সহজে হয়, তাই ধীরে চলুন ও বেশি শুনুন।'],
    ['Kareebi rishton mein apnapan aur samajh aasani se aati hai.', 'Bhavnayein kabhi garam to kabhi thandi hoti hain; saaf aur narm shabd baat ko sambhale rakhte hain.', 'Bhavnayein abhi sanvedansheel hain; galatfehmi aasani se ho sakti hai, isliye dheere chalein aur zyada sunein.']);
  K('aHead_marriage',
    ['Partnership matters are well supported; promises and shared plans can move forward.', 'Partnership is a mixed picture: closeness on some days, distance or friction on others.', 'A partnership needs patience now; avoid big decisions and keep talks calm and honest.'],
    ['साझेदारी के मामलों को अच्छा सहारा है; वादे और साझा योजनाएँ आगे बढ़ सकती हैं।', 'साझेदारी का मिला-जुला चित्र: कुछ दिन नज़दीकी, कुछ दिन दूरी या खटपट।', 'साझेदारी में अभी धैर्य चाहिए; बड़े फ़ैसलों से बचें और बातचीत शांत और सच्ची रखें।'],
    ['সঙ্গীর সঙ্গে সম্পর্কের বিষয়ে ভালো সহায়তা আছে; প্রতিশ্রুতি ও যৌথ পরিকল্পনা এগোতে পারে।', 'সঙ্গীর সঙ্গে সম্পর্কের মিশ্র ছবি: কিছু দিন ঘনিষ্ঠতা, কিছু দিন দূরত্ব বা খিটিমিটি।', 'সঙ্গীর সঙ্গে সম্পর্কে এখন ধৈর্য দরকার; বড় সিদ্ধান্ত এড়ান এবং কথা শান্ত ও সৎ রাখুন।'],
    ['Saajhedari ke mamlon ko achha sahara hai; vaade aur saajha yojanayein aage badh sakti hain.', 'Saajhedari ki mili-juli tasveer: kuch din nazdeeki, kuch din doori ya khatpat.', 'Saajhedari mein abhi dhairya chahiye; bade faislon se bachein aur baatcheet shaant aur sachchi rakhein.']);
  K('aHead_family',
    ['Home and family are a source of support; shared time and small gatherings go well.', 'Home life has both comfort and small frictions; patience with elders and relatives helps.', 'Family matters feel strained; try not to argue over small things and give people space.'],
    ['घर और परिवार सहारा देते हैं; साथ बिताया समय और छोटे मेल-मिलाप अच्छे रहते हैं।', 'घर में सुकून भी है और छोटी खटपट भी; बड़ों और रिश्तेदारों के साथ धैर्य काम आता है।', 'पारिवारिक मामलों में खिंचाव लगता है; छोटी बातों पर बहस न करें और सबको थोड़ी जगह दें।'],
    ['ঘর ও পরিবার সহায় হয়; একসঙ্গে সময় কাটানো ও ছোট মেলামেশা ভালো যায়।', 'ঘরে স্বস্তিও আছে, ছোটখাটো খিটিমিটিও; বড় ও আত্মীয়দের সঙ্গে ধৈর্য কাজে লাগে।', 'পারিবারিক ব্যাপারে টান লাগছে; ছোট কথায় তর্ক করবেন না এবং সবাইকে একটু জায়গা দিন।'],
    ['Ghar aur parivar sahara dete hain; saath bitaya samay aur chhote mel-milap achhe rehte hain.', 'Ghar mein sukoon bhi hai aur chhoti khatpat bhi; bado aur rishtedaron ke saath dhairya kaam aata hai.', 'Parivar ke mamlon mein khinchav lagta hai; chhoti baton par behes na karein aur sabko thodi jagah dein.']);
  K('aHead_health',
    ['Energy and general wellbeing look good; a steady routine will make the most of it.', 'Energy rises and dips; regular sleep, food and rest matter more than usual.', 'Your body asks for extra care now: rest, routine, and a check-up if something lingers.'],
    ['ऊर्जा और सामान्य सेहत अच्छी दिखती है; नियमित दिनचर्या इसका पूरा लाभ दिलाएगी।', 'ऊर्जा कभी बढ़ती है तो कभी घटती है; नींद, खाना और आराम का नियम हमेशा से ज़्यादा मायने रखता है।', 'शरीर को अभी अतिरिक्त देखभाल चाहिए: आराम, दिनचर्या, और कोई तकलीफ़ टिके तो जाँच।'],
    ['শক্তি ও সাধারণ সুস্থতা ভালো দেখাচ্ছে; নিয়মিত রুটিন এর পুরো সুবিধা দেবে।', 'শক্তি কখনো বাড়ে, কখনো কমে; ঘুম, খাওয়া ও বিশ্রামের নিয়ম আগের চেয়ে বেশি জরুরি।', 'শরীরের এখন বাড়তি যত্ন দরকার: বিশ্রাম, রুটিন, আর কোনো সমস্যা থেকে গেলে পরীক্ষা।'],
    ['Urja aur saamanya sehat achhi dikhti hai; niyamit dincharya iska poora laabh dilayegi.', 'Urja kabhi badhti hai to kabhi ghatti hai; neend, khana aur aaram ka niyam hamesha se zyada maayne rakhta hai.', 'Sharir ko abhi atirikt dekhbhal chahiye: aaram, dincharya, aur koi takleef tike to jaanch.']);
  K('aHead_education',
    ['Study and learning flow well; focus comes easier and effort turns into results.', 'Learning is uneven: some topics click quickly, others need repetition.', 'Concentration may be harder to hold; short, regular study beats long, tiring sessions.'],
    ['पढ़ाई और सीखना अच्छा चलता है; ध्यान आसानी से लगता है और मेहनत नतीजों में बदलती है।', 'सीखना असमान है: कुछ विषय जल्दी बैठते हैं, कुछ को दोहराव चाहिए।', 'एकाग्रता टिकाना कठिन हो सकता है; लंबी थकाऊ बैठकों से छोटी नियमित पढ़ाई बेहतर है।'],
    ['পড়াশোনা ও শেখা ভালো চলছে; মন বসানো সহজ এবং পরিশ্রম ফলে পরিণত হয়।', 'শেখা অসম: কিছু বিষয় তাড়াতাড়ি বসে যায়, কিছুতে পুনরাবৃত্তি লাগে।', 'মনোযোগ ধরে রাখা কঠিন হতে পারে; ক্লান্তিকর লম্বা বসার চেয়ে ছোট নিয়মিত পড়া ভালো।'],
    ['Padhai aur seekhna achha chalta hai; dhyan aasani se lagta hai aur mehnat nateejon mein badalti hai.', 'Seekhna asamaan hai: kuch vishay jaldi baithte hain, kuch ko dohrav chahiye.', 'Ekagrata tikana kathin ho sakta hai; lambi thakane wali baithkon se chhoti niyamit padhai behtar hai.']);
  K('aHead_foreign',
    ['Travel and moves away from home are favoured; plans are more likely to work out.', 'Travel and away-from-home plans are mixed; check details and keep a backup.', 'Journeys and moves need extra checking now; delays and changes of plan are more likely.'],
    ['यात्रा, दूरी और घर से बाहर जाने के लिए समय अनुकूल है; योजनाएँ बनने की संभावना ज़्यादा है।', 'यात्रा और बाहर जाने की योजनाएँ मिली-जुली हैं; ब्योरे जाँचें और विकल्प रखें।', 'यात्राओं और स्थान-परिवर्तन में अभी अतिरिक्त जाँच चाहिए; देरी और योजना बदलने की संभावना ज़्यादा है।'],
    ['ভ্রমণ, দূরত্ব ও বাড়ির বাইরে যাওয়ার জন্য সময় অনুকূল; পরিকল্পনা সফল হওয়ার সম্ভাবনা বেশি।', 'ভ্রমণ ও বাইরে যাওয়ার পরিকল্পনা মিশ্র; খুঁটিনাটি যাচাই করুন এবং বিকল্প রাখুন।', 'যাত্রা ও স্থান বদলে এখন বাড়তি যাচাই দরকার; দেরি ও পরিকল্পনা বদলের সম্ভাবনা বেশি।'],
    ['Yatra, doori aur ghar se bahar jaane ke liye samay anukool hai; yojanayein banne ki sambhavna zyada hai.', 'Yatra aur bahar jaane ki yojanayein mili-juli hain; byore jaanchein aur vikalp rakhein.', 'Yatraon aur sthan-parivartan mein abhi atirikt jaanch chahiye; deri aur yojana badalne ki sambhavna zyada hai.']);
  K('aHead_spirituality',
    ['A good time for faith, prayer and inner calm; quiet practice feels meaningful.', 'Inner calm comes and goes; a small daily practice keeps you steady.', 'The mind can feel restless or doubtful; simple routines and silence are your anchor.'],
    ['आस्था, पूजा-पाठ और भीतरी शांति के लिए अच्छा समय; शांत साधना अर्थपूर्ण लगती है।', 'भीतरी शांति आती-जाती है; रोज़ का छोटा अभ्यास आपको स्थिर रखता है।', 'मन बेचैन या संशय में हो सकता है; सरल दिनचर्या और मौन आपका सहारा हैं।'],
    ['বিশ্বাস, প্রার্থনা ও অন্তরের শান্তির জন্য ভালো সময়; শান্ত সাধনা অর্থপূর্ণ মনে হয়।', 'অন্তরের শান্তি আসে-যায়; রোজকার ছোট অভ্যাস আপনাকে স্থির রাখে।', 'মন অস্থির বা সন্দিহান হতে পারে; সরল রুটিন ও নীরবতাই আপনার ভরসা।'],
    ['Aastha, pooja-paath aur andar ki shanti ke liye achha samay; shaant sadhna arthpoorn lagti hai.', 'Andar ki shanti aati-jaati hai; roz ka chhota abhyas aapko sthir rakhta hai.', 'Man bechain ya sanshay mein ho sakta hai; saral dincharya aur maun aapka sahara hain.']);
  K('aHead_overall',
    ['An encouraging phase for life in general: use the momentum for what matters most.', 'A mixed phase overall: good and slow stretches alternate, so plan with some margin.', 'A slower phase overall: it asks for patience and simple plans rather than big moves.'],
    ['जीवन के लिए उत्साहजनक दौर: जो सबसे ज़रूरी है उसमें इस गति का उपयोग करें।', 'कुल मिलाकर मिला-जुला दौर: अच्छे और धीमे दौर बारी-बारी आते हैं, इसलिए कुछ गुंजाइश रखकर योजना बनाएँ।', 'कुल मिलाकर धीमा दौर: इसमें बड़े क़दमों से ज़्यादा धैर्य और सरल योजनाएँ काम आती हैं।'],
    ['জীবনের জন্য উৎসাহজনক সময়: যা সবচেয়ে জরুরি তাতে এই গতি কাজে লাগান।', 'সব মিলিয়ে মিশ্র সময়: ভালো ও ধীর সময় পালা করে আসে, তাই কিছু ফাঁক রেখে পরিকল্পনা করুন।', 'সব মিলিয়ে ধীর সময়: বড় পদক্ষেপের চেয়ে ধৈর্য ও সরল পরিকল্পনা বেশি কাজে আসে।'],
    ['Jeevan ke liye utsaahjanak daur: jo sabse zaroori hai usmein is gati ka upyog karein.', 'Kul milakar mila-jula daur: achhe aur dheeme daur baari-baari aate hain, isliye kuch gunjaish rakhkar yojana banayein.', 'Kul milakar dheema daur: ismein bade kadmon se zyada dhairya aur saral yojanayein kaam aati hain.']);

  // What to do, for each area; each list is [supportive, mixed, testing]
  K('aAct_career',
    ['Take on the task you have been postponing, share your ideas with seniors, and apply or negotiate while the support lasts.', 'Finish pending work first, keep written records, and confirm promises before acting on them. Save big asks for the better days.', 'Do not quit, switch or confront anyone in haste. Finish what you have, sharpen one skill, and keep your seniors informed.'],
    ['जिस काम को टाल रहे थे उसे उठाएँ, अपने विचार वरिष्ठों से साझा करें, और जब तक सहयोग है तब तक आवेदन या बातचीत करें।', 'पहले लंबित काम निपटाएँ, लिखित रिकॉर्ड रखें, और कोई वादा निभाने से पहले उसकी पुष्टि कर लें। बड़ी माँगें बेहतर दिनों के लिए रखें।', 'जल्दबाज़ी में नौकरी न छोड़ें, न बदलें और किसी से टकराव न लें। जो काम है उसे पूरा करें, एक कौशल निखारें और वरिष्ठों को सूचित रखें।'],
    ['যে কাজটা পিছিয়ে রেখেছিলেন সেটা ধরুন, ঊর্ধ্বতনদের সঙ্গে ধারণা ভাগ করুন, এবং সহায়তা থাকতে থাকতে আবেদন বা আলোচনা করুন।', 'আগে বাকি কাজ শেষ করুন, লিখিত রেকর্ড রাখুন, এবং কোনো কথা রাখার আগে তা নিশ্চিত করে নিন। বড় দাবি ভালো দিনের জন্য রাখুন।', 'তাড়াহুড়ো করে চাকরি ছাড়বেন না, বদলাবেন না, কারও সঙ্গে সংঘাতেও যাবেন না। হাতের কাজ শেষ করুন, একটি দক্ষতা ঝালিয়ে নিন এবং ঊর্ধ্বতনদের জানিয়ে রাখুন।'],
    ['Jis kaam ko taal rahe the use uthayein, apne vichar varishthon se saajha karein, aur jab tak sahyog hai tab tak aavedan ya baatcheet karein.', 'Pehle lambit kaam nipatayein, likhit record rakhein, aur koi vaada nibhane se pehle uski pushti kar lein. Badi maangein behtar dino ke liye rakhein.', 'Jaldbaazi mein naukri na chhodein, na badlein aur kisi se takraav na lein. Jo kaam hai use poora karein, ek kaushal nikharein aur varishthon ko soochit rakhein.']);
  K('aAct_wealth',
    ['Put part of any gain into savings or a long-term goal, and compare options before you invest.', 'Write down income and spending this week, delay non-essential purchases, and avoid lending without a clear return date.', 'Postpone big purchases, loans and risky investments. Cut one avoidable expense and keep an emergency amount aside.'],
    ['किसी भी लाभ का एक हिस्सा बचत या लंबी अवधि के लक्ष्य में लगाएँ, और निवेश से पहले विकल्पों की तुलना करें।', 'इस हफ़्ते आमदनी और खर्च लिखें, ग़ैर-ज़रूरी ख़रीद टालें, और वापसी की साफ़ तारीख़ के बिना उधार न दें।', 'बड़ी ख़रीद, क़र्ज़ और जोखिम भरे निवेश टालें। एक टाला जा सकने वाला खर्च घटाएँ और आपात राशि अलग रखें।'],
    ['যেকোনো লাভের একটি অংশ সঞ্চয়ে বা দীর্ঘমেয়াদি লক্ষ্যে রাখুন, এবং বিনিয়োগের আগে বিকল্প তুলনা করুন।', 'এই সপ্তাহে আয় ও খরচ লিখে রাখুন, অপ্রয়োজনীয় কেনাকাটা পিছিয়ে দিন, এবং ফেরতের স্পষ্ট তারিখ ছাড়া ধার দেবেন না।', 'বড় কেনাকাটা, ঋণ ও ঝুঁকিপূর্ণ বিনিয়োগ পিছিয়ে দিন। এড়ানো যায় এমন একটি খরচ কমান এবং জরুরি অবস্থার জন্য কিছু টাকা আলাদা রাখুন।'],
    ['Kisi bhi laabh ka ek hissa bachat ya lambi avadhi ke lakshya mein lagayein, aur nivesh se pehle vikalpon ki tulna karein.', 'Is hafte aamdani aur kharch likhein, gair-zaroori kharidari taalein, aur wapsi ki saaf tareekh ke bina udhaar na dein.', 'Badi kharidari, karz aur jokhim bhare nivesh taalein. Ek taala ja sakne wala kharch ghatayein aur aapat raashi alag rakhein.']);
  K('aAct_love',
    ['Say the kind thing you have been holding back, and plan some time with the person you care about.', 'Choose a calm moment to talk, ask before you assume, and avoid replying while angry.', 'Do not start serious arguments or take big relationship decisions now; listen, wait a day before answering, and keep your messages kind.'],
    ['जो अच्छी बात कहने से रुके थे वह कहें, और अपने प्रिय के साथ कुछ समय की योजना बनाएँ।', 'बात करने के लिए शांत पल चुनें, मान लेने से पहले पूछें, और ग़ुस्से में जवाब न दें।', 'अभी गंभीर बहस या रिश्ते का बड़ा फ़ैसला न करें; सुनें, जवाब देने से पहले एक दिन रुकें और संदेश नरम रखें।'],
    ['যে ভালো কথাটা বলতে আটকে ছিলেন সেটা বলুন, এবং প্রিয়জনের সঙ্গে কিছু সময়ের পরিকল্পনা করুন।', 'কথা বলার জন্য শান্ত মুহূর্ত বেছে নিন, ধরে নেওয়ার আগে জিজ্ঞেস করুন, এবং রাগের মাথায় উত্তর দেবেন না।', 'এখন গুরুতর তর্ক বা সম্পর্কের বড় সিদ্ধান্ত নেবেন না; শুনুন, উত্তর দেওয়ার আগে একদিন অপেক্ষা করুন এবং বার্তা নরম রাখুন।'],
    ['Jo achhi baat kehne se ruke the woh kahein, aur apne priya ke saath kuch samay ki yojana banayein.', 'Baat karne ke liye shaant pal chunein, maan lene se pehle poochhein, aur gusse mein jawab na dein.', 'Abhi gambhir behes ya rishte ka bada faisla na karein; sunein, jawab dene se pehle ek din rukein aur sandesh narm rakhein.']);
  K('aAct_marriage',
    ['Discuss shared plans openly; this is a good time to decide, as long as both sides are involved.', 'Keep conversations short and calm, share small tasks, and keep important talks for the better days.', 'Avoid ultimatums and big commitments. Spend simple time together, and let both sides cool off before you decide anything.'],
    ['साझा योजनाओं पर खुलकर बात करें; फ़ैसला करने का अच्छा समय है, बशर्ते दोनों पक्ष शामिल हों।', 'बातचीत छोटी और शांत रखें, छोटे काम बाँट लें, और ज़रूरी बातें बेहतर दिनों के लिए रखें।', 'अल्टीमेटम और बड़े वादों से बचें। सरल समय साथ बिताएँ और कुछ तय करने से पहले दोनों को शांत होने दें।'],
    ['যৌথ পরিকল্পনা নিয়ে খোলাখুলি কথা বলুন; সিদ্ধান্ত নেওয়ার ভালো সময়, যদি দুই পক্ষই থাকে।', 'কথা ছোট ও শান্ত রাখুন, ছোট কাজ ভাগ করে নিন, এবং জরুরি আলোচনা ভালো দিনের জন্য রাখুন।', 'চরমপত্র ও বড় প্রতিশ্রুতি এড়ান। সহজভাবে একসঙ্গে সময় কাটান, এবং কিছু ঠিক করার আগে দুজনকেই শান্ত হতে দিন।'],
    ['Saajhi yojanaon par khulkar baat karein; faisla karne ka achha samay hai, bashart dono paksh shamil hon.', 'Baatcheet chhoti aur shaant rakhein, chhote kaam baant lein, aur zaroori baatein behtar dino ke liye rakhein.', 'Ultimatum aur bade vaadon se bachein. Saral samay saath bitayein aur kuch tay karne se pehle dono ko shaant hone dein.']);
  K('aAct_family',
    ['Visit or call relatives, plan a small family occasion, and ask elders for advice.', 'Keep your tone gentle at home, divide chores fairly, and do not carry old arguments into today.', 'Do not argue over small things; give each other space and speak only after you have calmed down. Show care through small actions.'],
    ['रिश्तेदारों से मिलें या फ़ोन करें, कोई छोटा पारिवारिक आयोजन सोचें, और बड़ों से सलाह लें।', 'घर में लहजा नरम रखें, काम बराबर बाँटें, और पुरानी बहस आज में न लाएँ।', 'छोटी बातों पर बहस न करें; एक-दूसरे को जगह दें और शांत होकर ही बोलें। छोटे-छोटे कामों से परवाह दिखाएँ।'],
    ['আত্মীয়দের সঙ্গে দেখা বা ফোন করুন, ছোট পারিবারিক অনুষ্ঠানের কথা ভাবুন, এবং বড়দের পরামর্শ নিন।', 'ঘরে কথার সুর নরম রাখুন, কাজ সমানভাবে ভাগ করুন, এবং পুরোনো তর্ক আজকে টেনে আনবেন না।', 'ছোট কথায় তর্ক করবেন না; একে অপরকে জায়গা দিন এবং শান্ত হয়ে তবেই বলুন। ছোট ছোট কাজে যত্ন দেখান।'],
    ['Rishtedaron se milein ya phone karein, koi chhota parivarik aayojan sochein, aur bado se salah lein.', 'Ghar mein lehja narm rakhein, kaam barabar baant lein, aur purani behes aaj mein na laayein.', 'Chhoti baton par behes na karein; ek-dusre ko jagah dein aur shaant hokar hi bolein. Chhote-chhote kaamon se parwah dikhayein.']);
  K('aAct_health',
    ['Use the energy for a regular walk or exercise, and keep your sleep timing fixed.', 'Eat on time, sleep enough, drink water, and do not skip rest because you feel fine.', 'Rest more, avoid late nights and heavy food, and do not delay a check-up if a symptom stays. This is not medical advice; see a doctor for any health concern.'],
    ['ऊर्जा को नियमित सैर या कसरत में लगाएँ और सोने का समय तय रखें।', 'समय पर खाएँ, पर्याप्त सोएँ, पानी पिएँ, और ठीक लगने पर भी आराम न छोड़ें।', 'ज़्यादा आराम करें, देर रात और भारी खाने से बचें, और लक्षण टिके तो जाँच न टालें। यह चिकित्सकीय सलाह नहीं है; किसी भी स्वास्थ्य चिंता के लिए डॉक्टर से मिलें।'],
    ['শক্তিকে নিয়মিত হাঁটা বা ব্যায়ামে লাগান এবং ঘুমের সময় ঠিক রাখুন।', 'সময়মতো খান, যথেষ্ট ঘুমান, জল পান করুন, এবং ভালো লাগলেও বিশ্রাম বাদ দেবেন না।', 'বেশি বিশ্রাম নিন, রাত জাগা ও ভারী খাবার এড়ান, এবং উপসর্গ থেকে গেলে পরীক্ষা পিছিয়ে দেবেন না। এটি চিকিৎসা পরামর্শ নয়; স্বাস্থ্য নিয়ে কোনো দুশ্চিন্তায় ডাক্তার দেখান।'],
    ['Urja ko niyamit sair ya kasrat mein lagayein aur sone ka samay tay rakhein.', 'Samay par khayein, paryapt soyein, paani peeyein, aur theek lagne par bhi aaram na chhodein.', 'Zyada aaram karein, der raat aur bhaari khane se bachein, aur lakshan tike to jaanch na taalein. Yeh chikitsakeey salah nahi hai; kisi bhi sehat chinta ke liye doctor se milein.']);
  K('aAct_education',
    ['Take the hardest topic first, and put tests or applications on the better days.', 'Revise the weak topics twice, take short breaks, and do not compare yourself with others.', 'Study in short blocks of 25 to 30 minutes, keep your phone away, and revise rather than start many new topics.'],
    ['सबसे कठिन विषय पहले लें, और परीक्षा या आवेदन बेहतर दिनों में रखें।', 'कमज़ोर विषय दो बार दोहराएँ, छोटे ब्रेक लें और दूसरों से तुलना न करें।', 'पढ़ाई 25 से 30 मिनट के छोटे हिस्सों में करें, फ़ोन दूर रखें, और कई नए विषय शुरू करने के बजाय दोहराएँ।'],
    ['সবচেয়ে কঠিন বিষয় আগে ধরুন, এবং পরীক্ষা বা আবেদন ভালো দিনে রাখুন।', 'দুর্বল বিষয় দুবার ঝালান, ছোট বিরতি নিন এবং অন্যদের সঙ্গে নিজেকে তুলনা করবেন না।', 'পড়া ২৫ থেকে ৩০ মিনিটের ছোট ভাগে করুন, ফোন দূরে রাখুন, এবং অনেক নতুন বিষয় শুরু না করে পুরোনোগুলো ঝালান।'],
    ['Sabse kathin vishay pehle lein, aur pariksha ya aavedan behtar dino mein rakhein.', 'Kamzor vishay do baar dohrayein, chhote break lein aur dusron se tulna na karein.', 'Padhai 25 se 30 minute ke chhote hisson mein karein, phone door rakhein, aur kai naye vishay shuru karne ke bajay dohrayein.']);
  K('aAct_foreign',
    ['Apply, book or prepare documents now, while the support lasts.', 'Keep copies of documents, double-check dates and bookings, and keep a backup plan.', 'Postpone non-urgent trips and moves; if you must go, recheck tickets, visas and routes, and allow extra time.'],
    ['अभी आवेदन करें, बुकिंग करें या काग़ज़ात तैयार करें, जब तक सहयोग है।', 'काग़ज़ों की प्रतियाँ रखें, तारीख़ें और बुकिंग दोबारा जाँचें, और वैकल्पिक योजना रखें।', 'ग़ैर-ज़रूरी यात्राएँ और स्थान-बदल टालें; जाना ही हो तो टिकट, वीज़ा और रास्ता फिर जाँचें और अतिरिक्त समय रखें।'],
    ['এখনই আবেদন করুন, বুকিং করুন বা কাগজপত্র তৈরি করুন, সহায়তা থাকতে থাকতে।', 'কাগজের কপি রাখুন, তারিখ ও বুকিং আবার যাচাই করুন, এবং বিকল্প পরিকল্পনা রাখুন।', 'অপ্রয়োজনীয় ভ্রমণ ও স্থান বদল পিছিয়ে দিন; যেতেই হলে টিকিট, ভিসা ও পথ আবার দেখুন এবং বাড়তি সময় রাখুন।'],
    ['Abhi aavedan karein, booking karein ya kaagzaat taiyaar karein, jab tak sahyog hai.', 'Kaagzon ki copy rakhein, tareekhein aur booking dobara jaanchein, aur vaikalpik yojana rakhein.', 'Gair-zaroori yatrayein aur sthan-badal taalein; jaana hi ho to ticket, visa aur raasta phir jaanchein aur atirikt samay rakhein.']);
  K('aAct_spirituality',
    ['Set a fixed time for prayer, reading or meditation and keep it for a few weeks.', 'Start with just five quiet minutes a day and extend them slowly.', 'Do not force long practices. Take a few minutes of silence or a gentle walk, and talk to someone you trust.'],
    ['पूजा, पाठ या ध्यान के लिए एक निश्चित समय रखें और कुछ हफ़्ते उसे निभाएँ।', 'रोज़ सिर्फ़ पाँच शांत मिनट से शुरू करें और धीरे-धीरे बढ़ाएँ।', 'लंबी साधना ज़बरदस्ती न करें। कुछ मिनट मौन या हल्की सैर लें, और किसी भरोसेमंद व्यक्ति से बात करें।'],
    ['পূজা, পাঠ বা ধ্যানের জন্য একটি নির্দিষ্ট সময় রাখুন এবং কয়েক সপ্তাহ তা মেনে চলুন।', 'রোজ মাত্র পাঁচ মিনিট নীরবতা দিয়ে শুরু করুন এবং ধীরে ধীরে বাড়ান।', 'জোর করে দীর্ঘ সাধনা করবেন না। কয়েক মিনিট নীরবতা বা হালকা হাঁটা নিন, এবং বিশ্বাসী কারও সঙ্গে কথা বলুন।'],
    ['Pooja, paath ya dhyan ke liye ek nishchit samay rakhein aur kuch hafte use nibhayein.', 'Roz sirf paanch shaant minute se shuru karein aur dheere-dheere badhayein.', 'Lambi sadhna zabardasti na karein. Kuch minute maun ya halki sair lein, aur kisi bharosemand vyakti se baat karein.']);
  K('aAct_overall',
    ['Start what matters most while the support lasts, and still keep a margin for surprises.', 'Plan with margin, do important things on the better days, and keep the cautious days light.', 'Keep plans simple, avoid big risks and big arguments, and wait for a better window before big steps.'],
    ['जो सबसे ज़रूरी है उसे समर्थन रहते शुरू करें, फिर भी अप्रत्याशित के लिए गुंजाइश रखें।', 'गुंजाइश रखकर योजना बनाएँ, ज़रूरी काम बेहतर दिनों में करें और सावधानी वाले दिन हल्के रखें।', 'योजनाएँ सरल रखें, बड़े जोखिम और बड़ी बहस से बचें, और बड़े क़दमों के लिए बेहतर अवधि का इंतज़ार करें।'],
    ['সমর্থন থাকতে থাকতে যা সবচেয়ে জরুরি তা শুরু করুন, তবু অপ্রত্যাশিতের জন্য কিছু ফাঁক রাখুন।', 'ফাঁক রেখে পরিকল্পনা করুন, জরুরি কাজ ভালো দিনে করুন এবং সতর্কতার দিনগুলো হালকা রাখুন।', 'পরিকল্পনা সরল রাখুন, বড় ঝুঁকি ও বড় তর্ক এড়ান, এবং বড় পদক্ষেপের জন্য ভালো সময়ের অপেক্ষা করুন।'],
    ['Jo sabse zaroori hai use samarthan rehte shuru karein, phir bhi aprataashit ke liye gunjaish rakhein.', 'Gunjaish rakhkar yojana banayein, zaroori kaam behtar dino mein karein aur saavdhani wale din halke rakhein.', 'Yojanayein saral rakhein, bade jokhim aur badi behes se bachein, aur bade kadmon ke liye behtar avadhi ka intezaar karein.']);

  // Optional, free, traditional remedies, one per planet (Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn, Rahu, Ketu).
  // They are habits and kindness, never a purchase.
  K('aRem',
    ['offer a little water to the morning sun, keep a regular wake-up time, and show respect to your father or a senior person.', 'spend a few quiet minutes in the evening, drink enough water, keep a steady sleep routine, and be kind to your mother or an elder woman.', 'do some brisk exercise or physical work, avoid acting in anger, and help a brother, sister or friend with a practical task. Tuesday is its day.', 'tidy your notes and papers, speak honestly and clearly, and read or learn something new. Wednesday is its day.', 'respect your teachers and elders, share knowledge or food freely, and keep a small learning habit. Thursday is its day.', 'keep your living space clean and pleasant, appreciate your partner or close friends, and enjoy music or art. Friday is its day.', 'help someone who works hard (a helper, cleaner or labourer), keep a disciplined routine, and keep your promises. Saturday is its day.', 'avoid shortcuts, rumours and deals that sound too good to be true, and cut down late-night screen time.', 'spend a few minutes in silence or meditation, simplify one area of your life, and let go of one thing you no longer need.'],
    ['सुबह के सूर्य को थोड़ा जल अर्पित करें, उठने का समय नियमित रखें, और पिता या किसी बड़े का सम्मान करें।', 'शाम को कुछ शांत मिनट बिताएँ, पर्याप्त पानी पिएँ, नींद का नियम रखें और माँ या किसी बुज़ुर्ग महिला के प्रति स्नेह रखें।', 'थोड़ी तेज़ कसरत या शारीरिक काम करें, ग़ुस्से में कुछ न करें, और भाई-बहन या मित्र के किसी व्यावहारिक काम में मदद करें। मंगलवार इसका दिन है।', 'अपने नोट्स और काग़ज़ व्यवस्थित करें, ईमानदारी और स्पष्टता से बोलें, और कुछ नया पढ़ें या सीखें। बुधवार इसका दिन है।', 'शिक्षकों और बड़ों का सम्मान करें, ज्ञान या भोजन खुलकर बाँटें, और सीखने की छोटी आदत रखें। गुरुवार इसका दिन है।', 'रहने की जगह साफ़ और सुखद रखें, जीवनसाथी या क़रीबी मित्रों की सराहना करें, और संगीत या कला का आनंद लें। शुक्रवार इसका दिन है।', 'मेहनत करने वाले (सहायक, सफ़ाईकर्मी या मज़दूर) की मदद करें, अनुशासित दिनचर्या रखें और अपने वादे निभाएँ। शनिवार इसका दिन है।', 'शॉर्टकट, अफ़वाहों और बहुत अच्छे लगने वाले सौदों से बचें, और रात में स्क्रीन का समय घटाएँ।', 'कुछ मिनट मौन या ध्यान में बिताएँ, जीवन के एक क्षेत्र को सरल करें और एक ऐसी चीज़ छोड़ दें जिसकी अब ज़रूरत नहीं।'],
    ['সকালের সূর্যকে একটু জল দিন, ওঠার সময় নিয়মিত রাখুন, এবং বাবা বা কোনো গুরুজনকে সম্মান করুন।', 'সন্ধ্যায় কয়েক মিনিট শান্ত থাকুন, যথেষ্ট জল পান করুন, ঘুমের নিয়ম রাখুন এবং মা বা কোনো প্রবীণ নারীর প্রতি স্নেহশীল থাকুন।', 'কিছুটা দ্রুত ব্যায়াম বা শারীরিক কাজ করুন, রাগের মাথায় কিছু করবেন না, এবং ভাই-বোন বা বন্ধুকে কোনো বাস্তব কাজে সাহায্য করুন। মঙ্গলবার এর দিন।', 'নিজের নোট ও কাগজপত্র গুছিয়ে রাখুন, সৎ ও স্পষ্টভাবে কথা বলুন, এবং নতুন কিছু পড়ুন বা শিখুন। বুধবার এর দিন।', 'শিক্ষক ও বড়দের সম্মান করুন, জ্ঞান বা খাবার খোলা মনে ভাগ করুন, এবং শেখার একটি ছোট অভ্যাস রাখুন। বৃহস্পতিবার এর দিন।', 'থাকার জায়গা পরিষ্কার ও সুন্দর রাখুন, সঙ্গী বা কাছের বন্ধুদের প্রশংসা করুন, এবং গান বা শিল্প উপভোগ করুন। শুক্রবার এর দিন।', 'যাঁরা পরিশ্রম করেন (সহায়ক, পরিচ্ছন্নতাকর্মী বা শ্রমিক) তাঁদের সাহায্য করুন, নিয়মিত রুটিন রাখুন এবং কথা রাখুন। শনিবার এর দিন।', 'শর্টকাট, গুজব ও বেশি ভালো শোনানো লেনদেন এড়ান, এবং রাতে স্ক্রিনে সময় কমান।', 'কয়েক মিনিট নীরবতা বা ধ্যানে কাটান, জীবনের একটি দিক সরল করুন এবং আর প্রয়োজন নেই এমন একটি জিনিস ছেড়ে দিন।'],
    ['Subah ke surya ko thoda jal arpit karein, uthne ka samay niyamit rakhein, aur pita ya kisi bade ka samman karein.', 'Shaam ko kuch shaant minute bitayein, paryapt paani peeyein, neend ka niyam rakhein aur maa ya kisi buzurg mahila ke prati sneh rakhein.', 'Thodi tez kasrat ya sharirik kaam karein, gusse mein kuch na karein, aur bhai-behen ya mitra ke kisi vyavaharik kaam mein madad karein. Mangalvaar iska din hai.', 'Apne notes aur kaagaz vyavasthit karein, imaandari aur spashtata se bolein, aur kuch naya padhein ya seekhein. Budhvaar iska din hai.', 'Shikshakon aur bado ka samman karein, gyaan ya bhojan khulkar baantein, aur seekhne ki chhoti aadat rakhein. Guruvaar iska din hai.', 'Rehne ki jagah saaf aur sukhad rakhein, jeevansathi ya kareebi mitron ki sarahna karein, aur sangeet ya kala ka anand lein. Shukravaar iska din hai.', 'Mehnat karne wale (sahayak, safai karmi ya mazdoor) ki madad karein, anushasit dincharya rakhein aur apne vaade nibhayein. Shanivaar iska din hai.', 'Shortcut, afwahon aur bahut achhe lagne wale saudon se bachein, aur raat mein screen ka samay ghatayein.', 'Kuch minute maun ya dhyan mein bitayein, jeevan ke ek kshetra ko saral karein aur ek aisi cheez chhod dein jiski ab zaroorat nahi.']);
  K('aRemWrap',
    'If you wish to follow a traditional remedy for {planet}: {remedy} These are optional customs for peace of mind. No expensive gem, ritual or payment is needed, and nobody should ask you for money for them.',
    'यदि आप {planet} के लिए कोई पारंपरिक उपाय अपनाना चाहें: {remedy} ये मन की शांति के लिए वैकल्पिक रीतियाँ हैं। किसी महँगे रत्न, अनुष्ठान या भुगतान की ज़रूरत नहीं है, और इनके नाम पर किसी को आपसे पैसे नहीं माँगने चाहिए।',
    'আপনি যদি {planet}-এর জন্য কোনো ঐতিহ্যবাহী প্রতিকার মানতে চান: {remedy} এগুলি মনের শান্তির জন্য ঐচ্ছিক রীতি। দামি রত্ন, আচার বা অর্থের প্রয়োজন নেই, এবং এর নামে কারও আপনার কাছে টাকা চাওয়া উচিত নয়।',
    'Agar aap {planet} ke liye koi paramparik upay apnana chahein: {remedy} Yeh mann ki shanti ke liye vaikalpik reetiyan hain. Kisi mehnge ratna, anushthan ya bhugtan ki zaroorat nahi hai, aur inke naam par kisi ko aapse paise nahi maangne chahiye.');

  // Birth chart base (strong/good, middling, weak) set against the present phase (supportive, mixed, testing).
  // Index = base * 3 + phase.
  K('aPersp',
    ['Your birth chart is naturally supportive of {theme}, and the present phase adds to it, so this is one of your better times.',
      'Your birth chart is naturally supportive of {theme}; the present phase is only mixed, so the underlying strength is still there.',
      'Your birth chart is basically supportive of {theme}, so this is a temporary phase and not a lasting condition; it should ease as the periods change.',
      'Your birth chart gives {theme} an average base, and the present phase lifts it above that.',
      'Both your birth chart and the present phase are middling for {theme}, so steady effort matters more than luck.',
      'Your birth chart gives {theme} an average base and the present phase is pulling it down, so the dip is felt more than usual.',
      'Your birth chart is not naturally strong for {theme}, but the present phase helps, which makes this a good time to build habits that last.',
      'Your birth chart asks for more effort in {theme} and the present phase is only average, so consistent small steps work best.',
      'Your birth chart and the present phase both make {theme} harder, so progress will be gradual; patience and routine matter more than speed.'],
    ['आपकी जन्म कुंडली स्वाभाविक रूप से {theme} के अनुकूल है और मौजूदा दौर उसे और बल देता है, इसलिए यह आपके बेहतर समयों में से एक है।',
      'आपकी जन्म कुंडली स्वाभाविक रूप से {theme} के अनुकूल है; मौजूदा दौर केवल मिला-जुला है, इसलिए भीतर की मज़बूती बनी हुई है।',
      'आपकी जन्म कुंडली मूल रूप से {theme} के अनुकूल है, इसलिए यह अस्थायी दौर है, स्थायी स्थिति नहीं; कालखंड बदलने पर यह हल्का होना चाहिए।',
      'आपकी जन्म कुंडली {theme} को औसत आधार देती है और मौजूदा दौर उसे उससे ऊपर उठाता है।',
      'आपकी जन्म कुंडली और मौजूदा दौर दोनों {theme} के लिए औसत हैं, इसलिए भाग्य से ज़्यादा लगातार प्रयास मायने रखता है।',
      'जन्म कुंडली {theme} को औसत आधार देती है और मौजूदा दौर उसे नीचे खींच रहा है, इसलिए गिरावट सामान्य से ज़्यादा महसूस होती है।',
      'आपकी जन्म कुंडली {theme} के लिए स्वाभाविक रूप से मज़बूत नहीं है, पर मौजूदा दौर साथ देता है, इसलिए यह टिकाऊ आदतें बनाने का अच्छा समय है।',
      'आपकी जन्म कुंडली में {theme} के लिए ज़्यादा प्रयास चाहिए और मौजूदा दौर केवल औसत है, इसलिए लगातार छोटे क़दम सबसे अच्छे रहते हैं।',
      'आपकी जन्म कुंडली और मौजूदा दौर दोनों {theme} को कठिन बनाते हैं, इसलिए प्रगति धीरे-धीरे होगी; गति से ज़्यादा धैर्य और दिनचर्या मायने रखती है।'],
    ['আপনার জন্মকুণ্ডলী স্বাভাবিকভাবেই {theme}-এর অনুকূল এবং বর্তমান সময় তাতে আরও জোর দেয়, তাই এটি আপনার ভালো সময়গুলোর একটি।',
      'আপনার জন্মকুণ্ডলী স্বাভাবিকভাবেই {theme}-এর অনুকূল; বর্তমান সময় কেবল মিশ্র, তাই ভেতরের শক্তি এখনও আছে।',
      'আপনার জন্মকুণ্ডলী মূলত {theme}-এর অনুকূল, তাই এটি সাময়িক সময়, স্থায়ী অবস্থা নয়; সময়কাল বদলালে এটি হালকা হওয়ার কথা।',
      'আপনার জন্মকুণ্ডলী {theme}-কে গড়পড়তা ভিত দেয় এবং বর্তমান সময় তাকে তার ওপরে তোলে।',
      'আপনার জন্মকুণ্ডলী ও বর্তমান সময় দুটোই {theme}-এর জন্য মাঝারি, তাই ভাগ্যের চেয়ে নিয়মিত চেষ্টা বেশি কাজে আসে।',
      'জন্মকুণ্ডলী {theme}-কে গড়পড়তা ভিত দেয় এবং বর্তমান সময় তাকে নিচে টানছে, তাই পতনটি স্বাভাবিকের চেয়ে বেশি অনুভূত হয়।',
      'আপনার জন্মকুণ্ডলী {theme}-এর জন্য স্বভাবত শক্তিশালী নয়, কিন্তু বর্তমান সময় সাহায্য করে, তাই স্থায়ী অভ্যাস গড়ার এটি ভালো সময়।',
      'আপনার জন্মকুণ্ডলীতে {theme}-এর জন্য বেশি চেষ্টা লাগে এবং বর্তমান সময় কেবল মাঝারি, তাই নিয়মিত ছোট পদক্ষেপই সবচেয়ে ভালো।',
      'আপনার জন্মকুণ্ডলী ও বর্তমান সময় দুটোই {theme}-কে কঠিন করে, তাই অগ্রগতি ধীরে হবে; গতির চেয়ে ধৈর্য ও রুটিন বেশি জরুরি।'],
    ['Aapki janm kundali swabhavik roop se {theme} ke anukool hai aur maujooda daur use aur bal deta hai, isliye yeh aapke behtar samayon mein se ek hai.',
      'Aapki janm kundali swabhavik roop se {theme} ke anukool hai; maujooda daur sirf mila-jula hai, isliye andar ki majbooti bani hui hai.',
      'Aapki janm kundali mool roop se {theme} ke anukool hai, isliye yeh asthayi daur hai, sthayi sthiti nahi; kaalkhand badalne par yeh halka hona chahiye.',
      'Aapki janm kundali {theme} ko ausat aadhar deti hai aur maujooda daur use usse upar uthata hai.',
      'Aapki janm kundali aur maujooda daur dono {theme} ke liye ausat hain, isliye bhaagya se zyada lagataar prayas maayne rakhta hai.',
      'Janm kundali {theme} ko ausat aadhar deti hai aur maujooda daur use neeche kheench raha hai, isliye giravat saamanya se zyada mehsoos hoti hai.',
      'Aapki janm kundali {theme} ke liye swabhavik roop se majboot nahi hai, par maujooda daur saath deta hai, isliye yeh tikaoo aadatein banane ka achha samay hai.',
      'Aapki janm kundali mein {theme} ke liye zyada prayas chahiye aur maujooda daur sirf ausat hai, isliye lagataar chhote kadam sabse achhe rehte hain.',
      'Aapki janm kundali aur maujooda daur dono {theme} ko kathin banate hain, isliye pragati dheere-dheere hogi; gati se zyada dhairya aur dincharya maayne rakhti hai.']);

  // Why: the three parts of the score and which one matters most
  K('aCompN', 'the basic strength of your birth chart for {theme}', 'आपकी जन्म कुंडली में {theme} की मूल मज़बूती', 'আপনার জন্মকুণ্ডলীতে {theme}-এর মূল শক্তি', 'aapki janm kundali mein {theme} ki mool majbooti');
  K('aCompD', 'your running life periods (dasha)', 'आपके चल रहे जीवन-कालखंड (दशा)', 'আপনার চলমান জীবনের সময়কাল (দশা)', 'aapke chal rahe jeevan-kaalkhand (dasha)');
  K('aCompT', 'the way the planets are moving now (transits)', 'ग्रहों की वर्तमान चाल (गोचर)', 'গ্রহদের বর্তমান চলন (গোচর)', 'grahon ki vartaman chaal (gochar)');
  K('aWhyUp',
    'Main support: {comp}. This is lifting {theme} more than anything else right now.',
    'मुख्य सहारा: {comp}। यही अभी {theme} को सबसे ज़्यादा ऊपर उठा रहा है।',
    'মূল সহায়: {comp}। এটিই এখন {theme}-কে সবচেয়ে বেশি ওপরে তুলছে।',
    'Mukhya sahara: {comp}. Yahi abhi {theme} ko sabse zyada upar utha raha hai.');
  K('aWhyDown',
    'Main reason: {comp}. This is weighing on {theme} more than anything else, which is why the phase feels this way.',
    'मुख्य कारण: {comp}। यही {theme} को सबसे ज़्यादा नीचे खींच रहा है, और इसी वजह से यह दौर ऐसा लग रहा है।',
    'মূল কারণ: {comp}। এটিই {theme}-কে সবচেয়ে বেশি নিচে টানছে, আর সেই জন্যই সময়টা এমন লাগছে।',
    'Mukhya kaaran: {comp}. Yahi {theme} ko sabse zyada neeche kheench raha hai, aur isi wajah se yeh daur aisa lag raha hai.');
  K('aWhyMix',
    'Helping: {good}. Holding back: {bad}. That balance is why the result for {theme} lands in the middle.',
    'साथ दे रहा है: {good}। रोक रहा है: {bad}। इसी संतुलन से {theme} का नतीजा बीच में आता है।',
    'সহায়ক: {good}। বাধা: {bad}। এই ভারসাম্যের কারণেই {theme}-এর ফল মাঝামাঝি থাকে।',
    'Saath de raha hai: {good}. Rok raha hai: {bad}. Isi santulan se {theme} ka nateeja beech mein aata hai.');
  K('aWhyWeak',
    'Weakest part: {comp}. It gives {theme} the least support here, which is why this phase ranks lower than usual.',
    'सबसे कमज़ोर पक्ष: {comp}। यही यहाँ {theme} को सबसे कम सहारा देता है, इसीलिए यह दौर सामान्य से नीचे आँका गया है।',
    'সবচেয়ে দুর্বল দিক: {comp}। এটিই এখানে {theme}-কে সবচেয়ে কম সহায়তা দেয়, তাই এই সময়কে সাধারণের চেয়ে নিচে ধরা হয়েছে।',
    'Sabse kamzor pehlu: {comp}. Yahi yahan {theme} ko sabse kam sahara deta hai, isiliye yeh daur saamanya se neeche aanka gaya hai.');
  K('aWhyBest',
    'Strongest part: {comp}. It gives {theme} the most support here, which is why this phase ranks higher than usual.',
    'सबसे मज़बूत पक्ष: {comp}। यही यहाँ {theme} को सबसे ज़्यादा सहारा देता है, इसीलिए यह दौर सामान्य से ऊपर आँका गया है।',
    'সবচেয়ে শক্তিশালী দিক: {comp}। এটিই এখানে {theme}-কে সবচেয়ে বেশি সহায়তা দেয়, তাই এই সময়কে সাধারণের চেয়ে ওপরে ধরা হয়েছে।',
    'Sabse majboot pehlu: {comp}. Yahi yahan {theme} ko sabse zyada sahara deta hai, isiliye yeh daur saamanya se upar aanka gaya hai.');
  K('aWhyBut', 'Still helping: {comp}. That is why the dip is not deeper.', 'फिर भी साथ दे रहा है: {comp}। इसी वजह से गिरावट और गहरी नहीं है।', 'তবু সহায়ক: {comp}। সেই জন্যই পতন আরও গভীর নয়।', 'Phir bhi saath de raha hai: {comp}. Isi wajah se giravat aur gehri nahi hai.');
  K('aWhyCaveat', 'Less helpful: {comp}. Keep your expectations realistic.', 'कम मददगार: {comp}। अपेक्षाएँ यथार्थवादी रखें।', 'কম সহায়ক: {comp}। প্রত্যাশা বাস্তবসম্মত রাখুন।', 'Kam madadgaar: {comp}. Apni apekshayein vyavaharik rakhein.');
  K('aWhyReduced',
    'Your birth time is unknown, so only the planets moving from your Moon sign are used here. Treat this as a rough guide.',
    'आपका जन्म समय अज्ञात है, इसलिए यहाँ केवल चंद्र राशि से ग्रहों की चाल ली गई है। इसे मोटा मार्गदर्शन मानें।',
    'আপনার জন্মসময় অজানা, তাই এখানে শুধু চন্দ্ররাশি থেকে গ্রহদের চলন ধরা হয়েছে। এটিকে মোটামুটি দিকনির্দেশ ভাবুন।',
    'Aapka janm samay gyaat nahi hai, isliye yahan sirf chandra rashi se grahon ki chaal li gayi hai. Ise mota margdarshan maanein.');

  // Now: the running dasha and the transit that matters most
  K('aNowDasha',
    'You are running the {maha} main period and the {antar} sub-period, which lasts until {end}.',
    'आपकी {maha} महादशा और {antar} अंतर्दशा चल रही है, जो {end} तक है।',
    'আপনার {maha} মহাদশা ও {antar} অন্তর্দশা চলছে, যা {end} পর্যন্ত।',
    'Aapki {maha} mahadasha aur {antar} antardasha chal rahi hai, jo {end} tak hai.');
  K('aNowLink_good',
    '{planet} is tied to {theme} and sits well in your chart, so it supports this area.',
    '{planet} का संबंध {theme} से है और वह आपकी कुंडली में अच्छी स्थिति में है, इसलिए इस क्षेत्र को सहारा देता है।',
    '{planet}-এর সম্পর্ক {theme}-এর সঙ্গে এবং সে আপনার কুণ্ডলীতে ভালো অবস্থানে, তাই এই ক্ষেত্রকে সহায়তা করে।',
    '{planet} ka sambandh {theme} se hai aur woh aapki kundali mein achhi sthiti mein hai, isliye is kshetra ko sahara deta hai.');
  K('aNowLink_bad',
    '{planet} is tied to {theme} but sits uncomfortably in your chart, so results here come slowly and need more effort.',
    '{planet} का संबंध {theme} से है पर वह आपकी कुंडली में असहज स्थिति में है, इसलिए यहाँ परिणाम धीरे और ज़्यादा प्रयास से आते हैं।',
    '{planet}-এর সম্পর্ক {theme}-এর সঙ্গে, কিন্তু সে আপনার কুণ্ডলীতে অস্বস্তিকর অবস্থানে, তাই এখানে ফল ধীরে ও বেশি চেষ্টায় আসে।',
    '{planet} ka sambandh {theme} se hai par woh aapki kundali mein asahaj sthiti mein hai, isliye yahan parinaam dheere aur zyada prayas se aate hain.');
  K('aNowLink_mid',
    '{planet} is tied to {theme} and is neither strong nor weak in your chart, so it neither helps nor blocks much.',
    '{planet} का संबंध {theme} से है और वह आपकी कुंडली में न मज़बूत है न कमज़ोर, इसलिए न ज़्यादा मदद करता है न रोकता है।',
    '{planet}-এর সম্পর্ক {theme}-এর সঙ্গে এবং সে আপনার কুণ্ডলীতে না শক্তিশালী না দুর্বল, তাই খুব বেশি সাহায্যও করে না, বাধাও দেয় না।',
    '{planet} ka sambandh {theme} se hai aur woh aapki kundali mein na majboot hai na kamzor, isliye na zyada madad karta hai na rokta hai.');
  K('aNowLink_none',
    '{planet} is not directly tied to {theme}, so this period works only in the background here.',
    '{planet} का सीधा संबंध {theme} से नहीं है, इसलिए यह कालखंड यहाँ केवल पृष्ठभूमि में काम करता है।',
    '{planet}-এর সরাসরি সম্পর্ক {theme}-এর সঙ্গে নেই, তাই এই সময়কাল এখানে কেবল পেছনে কাজ করে।',
    '{planet} ka seedha sambandh {theme} se nahi hai, isliye yeh kaalkhand yahan sirf prishthbhoomi mein kaam karta hai.');
  K('aNowAll_good',
    '{planet} sits well in your chart, so these periods help life in general.',
    '{planet} आपकी कुंडली में अच्छी स्थिति में है, इसलिए ये कालखंड जीवन को सामान्यतः सहारा देते हैं।',
    '{planet} আপনার কুণ্ডলীতে ভালো অবস্থানে, তাই এই সময়কাল সামগ্রিকভাবে জীবনকে সহায়তা করে।',
    '{planet} aapki kundali mein achhi sthiti mein hai, isliye yeh kaalkhand jeevan ko saamanyatah sahara dete hain.');
  K('aNowAll_bad',
    '{planet} sits uncomfortably in your chart, so these periods ask for more effort and patience in general.',
    '{planet} आपकी कुंडली में असहज स्थिति में है, इसलिए ये कालखंड सामान्यतः ज़्यादा प्रयास और धैर्य माँगते हैं।',
    '{planet} আপনার কুণ্ডলীতে অস্বস্তিকর অবস্থানে, তাই এই সময়কাল সাধারণভাবে বেশি চেষ্টা ও ধৈর্য চায়।',
    '{planet} aapki kundali mein asahaj sthiti mein hai, isliye yeh kaalkhand saamanyatah zyada prayas aur dhairya maangte hain.');
  K('aNowAll_mid',
    '{planet} is neither strong nor weak in your chart, so these periods are fairly neutral.',
    '{planet} आपकी कुंडली में न मज़बूत है न कमज़ोर, इसलिए ये कालखंड काफ़ी तटस्थ हैं।',
    '{planet} আপনার কুণ্ডলীতে না শক্তিশালী না দুর্বল, তাই এই সময়কাল মোটামুটি নিরপেক্ষ।',
    '{planet} aapki kundali mein na majboot hai na kamzor, isliye yeh kaalkhand kaafi tatasth hain.');
  K('aNowTrGood',
    '{planet} ({sig}) is moving through house {h} counted from your Moon, a position that helps {theme}.',
    '{planet} ({sig}) चंद्रमा से गिनने पर भाव {h} में गोचर कर रहा है, जो {theme} के लिए सहायक स्थिति है।',
    '{planet} ({sig}) চাঁদ থেকে গণনায় {h} নম্বর ভাবে গোচর করছে, যা {theme}-এর জন্য সহায়ক অবস্থান।',
    '{planet} ({sig}) chandrama se ginne par bhaav {h} mein gochar kar raha hai, jo {theme} ke liye sahayak sthiti hai.');
  K('aNowTrBad',
    '{planet} ({sig}) is moving through house {h} counted from your Moon, a position that presses on {theme}.',
    '{planet} ({sig}) चंद्रमा से गिनने पर भाव {h} में गोचर कर रहा है, जो {theme} पर दबाव डालने वाली स्थिति है।',
    '{planet} ({sig}) চাঁদ থেকে গণনায় {h} নম্বর ভাবে গোচর করছে, যা {theme}-এর ওপর চাপ ফেলে এমন অবস্থান।',
    '{planet} ({sig}) chandrama se ginne par bhaav {h} mein gochar kar raha hai, jo {theme} par dabav daalne wali sthiti hai.');
  K('aNowTrMid',
    '{planet} ({sig}) is moving through house {h} counted from your Moon, a position that matters for {theme} without strongly helping or hurting it.',
    '{planet} ({sig}) चंद्रमा से गिनने पर भाव {h} में गोचर कर रहा है, जो {theme} के लिए मायने रखती है पर न ज़्यादा मदद करती है न नुक़सान।',
    '{planet} ({sig}) চাঁদ থেকে গণনায় {h} নম্বর ভাবে গোচর করছে, যা {theme}-এর জন্য গুরুত্বপূর্ণ, কিন্তু খুব সাহায্য বা ক্ষতি করে না।',
    '{planet} ({sig}) chandrama se ginne par bhaav {h} mein gochar kar raha hai, jo {theme} ke liye maayne rakhti hai par na zyada madad karti hai na nuksan.');
  K('aNowFlags', 'Also active in this window: {list}', 'इस अवधि में यह भी सक्रिय है: {list}', 'এই সময়ে আরও সক্রিয়: {list}', 'Is avadhi mein yeh bhi sakriya hai: {list}');

  // When: the next window, the end of the running sub-period, and a planet changing sign
  K('aWhenDashaUp',
    'The {antar} sub-period lasts until {end}. After it comes {next}, which sits more comfortably in your chart, so things may feel easier.',
    '{antar} अंतर्दशा {end} तक है। उसके बाद {next} आती है, जो आपकी कुंडली में ज़्यादा सहज स्थिति में है, इसलिए चीज़ें आसान लग सकती हैं।',
    '{antar} অন্তর্দশা {end} পর্যন্ত। এরপর {next} আসে, যা আপনার কুণ্ডলীতে বেশি স্বচ্ছন্দ অবস্থানে, তাই সবকিছু সহজ লাগতে পারে।',
    '{antar} antardasha {end} tak hai. Uske baad {next} aati hai, jo aapki kundali mein zyada sahaj sthiti mein hai, isliye cheezein aasaan lag sakti hain.');
  K('aWhenDashaDown',
    'The {antar} sub-period lasts until {end}. After it comes {next}, which sits less comfortably in your chart, so keep your good habits going.',
    '{antar} अंतर्दशा {end} तक है। उसके बाद {next} आती है, जो आपकी कुंडली में कम सहज स्थिति में है, इसलिए अच्छी आदतें बनाए रखें।',
    '{antar} অন্তর্দশা {end} পর্যন্ত। এরপর {next} আসে, যা আপনার কুণ্ডলীতে কম স্বচ্ছন্দ অবস্থানে, তাই ভালো অভ্যাস চালিয়ে যান।',
    '{antar} antardasha {end} tak hai. Uske baad {next} aati hai, jo aapki kundali mein kam sahaj sthiti mein hai, isliye achhi aadatein banaye rakhein.');
  K('aWhenDashaSame',
    'The {antar} sub-period lasts until {end}. After it comes {next}, with a similar feel.',
    '{antar} अंतर्दशा {end} तक है। उसके बाद {next} आती है, जिसका अनुभव लगभग वैसा ही रहेगा।',
    '{antar} অন্তর্দশা {end} পর্যন্ত। এরপর {next} আসে, যার অনুভূতি প্রায় একই থাকবে।',
    '{antar} antardasha {end} tak hai. Uske baad {next} aati hai, jiska anubhav lagbhag waisa hi rahega.');
  K('aWhenIngress',
    '{planet} changes sign on {date} and moves into house {h} from your Moon ({fav}), which shifts the feel of this phase.',
    '{planet} {date} को राशि बदलकर चंद्रमा से भाव {h} में जाता है ({fav}), जिससे इस दौर का स्वर बदलता है।',
    '{planet} {date} তারিখে রাশি বদলে চাঁদ থেকে {h} নম্বর ভাবে যায় ({fav}), যা এই সময়ের সুর বদলে দেয়।',
    '{planet} {date} ko rashi badalkar chandrama se bhaav {h} mein jaata hai ({fav}), jisse is daur ka swar badalta hai.');


  // Second wording for the "why" sentences (a card picks one by its position, so neighbouring cards do not read the same)
  K('aWhyUpB', '{comp} is the biggest help for {theme} at the moment.', '{comp} इस समय {theme} के लिए सबसे बड़ी मदद है।', '{comp} এই মুহূর্তে {theme}-এর জন্য সবচেয়ে বড় সাহায্য।', '{comp} is samay {theme} ke liye sabse badi madad hai.');
  K('aWhyDownB', 'The biggest drag on {theme} comes from {comp}.', '{theme} को सबसे ज़्यादा रोकने वाला पक्ष है: {comp}।', '{theme}-কে সবচেয়ে বেশি আটকে রাখছে: {comp}।', '{theme} ko sabse zyada rokne wala pehlu hai: {comp}.');
  K('aWhyMixB',
    'Pulling up: {good}. Pulling down: {bad}. Together they keep {theme} in the middle.',
    'ऊपर खींचने वाला पक्ष: {good}। नीचे खींचने वाला पक्ष: {bad}। दोनों मिलकर {theme} को बीच में रखते हैं।',
    'ওপরে টানা দিক: {good}। নিচে টানা দিক: {bad}। দুটো মিলে {theme}-কে মাঝামাঝি রাখে।',
    'Upar kheenchne wala pehlu: {good}. Neeche kheenchne wala pehlu: {bad}. Dono milkar {theme} ko beech mein rakhte hain.');
  K('aPerspB',
    ['Your birth chart already favours {theme}, and the planets of this phase back it up, which makes this one of your stronger windows.',
      'The foundation your birth chart gives {theme} is good; this phase is only average, so expect steady rather than spectacular results.',
      'The foundation in your birth chart for {theme} is sound, so the present difficulty is passing and is not a sign that something is wrong with it.',
      'Your birth chart sets an average base for {theme}, and the current phase gives it an extra push.',
      'Your birth chart and this phase both sit near the middle for {theme}, so your own habits decide much of the outcome.',
      'The base in your birth chart for {theme} is only average, so the present pressure is felt more sharply than it would otherwise be.',
      'Your birth chart asks for extra effort in {theme}, but this phase is on your side, so what you start now has a better chance to last.',
      'Your birth chart makes {theme} a place for patient effort, and this phase gives no extra push, so small steady steps work best.',
      'Your birth chart and this phase both lean against {theme}, so expect slow progress; a steady routine and patience are your best tools.'],
    ['आपकी जन्म कुंडली पहले से {theme} के पक्ष में है और इस दौर के ग्रह उसका साथ देते हैं, इसलिए यह आपके मज़बूत समयों में से एक है।',
      'आपकी जन्म कुंडली {theme} को अच्छी नींव देती है; यह दौर केवल औसत है, इसलिए शानदार नहीं बल्कि स्थिर नतीजे मानकर चलें।',
      'आपकी कुंडली में {theme} की नींव ठीक है, इसलिए मौजूदा कठिनाई गुज़र जाने वाली है, यह इस बात का संकेत नहीं कि कहीं कुछ ग़लत है।',
      'आपकी जन्म कुंडली {theme} के लिए औसत आधार बनाती है और मौजूदा दौर उसे अतिरिक्त बल देता है।',
      'आपकी जन्म कुंडली और यह दौर दोनों {theme} के लिए बीच के आसपास हैं, इसलिए नतीजे का बड़ा हिस्सा आपकी अपनी आदतों पर निर्भर है।',
      'आपकी कुंडली में {theme} का आधार केवल औसत है, इसलिए मौजूदा दबाव अन्यथा से ज़्यादा तेज़ महसूस होता है।',
      'आपकी जन्म कुंडली {theme} में अतिरिक्त प्रयास माँगती है, पर यह दौर आपके साथ है, इसलिए अभी जो शुरू करेंगे उसके टिकने की संभावना बेहतर है।',
      'आपकी जन्म कुंडली {theme} को धैर्य से प्रयास करने की जगह बनाती है और यह दौर कोई अतिरिक्त बल नहीं देता, इसलिए छोटे स्थिर क़दम सबसे अच्छे हैं।',
      'आपकी जन्म कुंडली और यह दौर दोनों {theme} के विपरीत झुकते हैं, इसलिए धीमी प्रगति मानकर चलें; स्थिर दिनचर्या और धैर्य आपके सबसे अच्छे साधन हैं।'],
    ['আপনার জন্মকুণ্ডলী আগে থেকেই {theme}-এর পক্ষে এবং এই সময়ের গ্রহগুলি তাকে সমর্থন করে, তাই এটি আপনার শক্তিশালী সময়গুলোর একটি।',
      'আপনার জন্মকুণ্ডলী {theme}-কে ভালো ভিত দেয়; এই সময় কেবল মাঝারি, তাই চমকপ্রদ নয়, স্থির ফল আশা করুন।',
      'আপনার কুণ্ডলীতে {theme}-এর ভিত ঠিকই আছে, তাই বর্তমান কঠিন সময় কেটে যাবে; এটি কিছু ভুল হওয়ার ইঙ্গিত নয়।',
      'আপনার জন্মকুণ্ডলী {theme}-এর জন্য গড়পড়তা ভিত তৈরি করে এবং বর্তমান সময় তাকে বাড়তি ধাক্কা দেয়।',
      'আপনার জন্মকুণ্ডলী ও এই সময় দুটোই {theme}-এর জন্য মাঝামাঝির কাছাকাছি, তাই ফলের বড় অংশ আপনার নিজের অভ্যাসের ওপর নির্ভর করে।',
      'আপনার কুণ্ডলীতে {theme}-এর ভিত কেবল গড়পড়তা, তাই বর্তমান চাপ অন্যথার চেয়ে বেশি তীব্র লাগে।',
      'আপনার জন্মকুণ্ডলী {theme}-এ বাড়তি চেষ্টা চায়, কিন্তু এই সময় আপনার পক্ষে, তাই এখন যা শুরু করবেন তার টিকে থাকার সম্ভাবনা ভালো।',
      'আপনার জন্মকুণ্ডলী {theme}-কে ধৈর্যের চেষ্টার জায়গা করেছে এবং এই সময় বাড়তি ধাক্কা দেয় না, তাই ছোট স্থির পদক্ষেপই সবচেয়ে ভালো।',
      'আপনার জন্মকুণ্ডলী ও এই সময় দুটোই {theme}-এর বিপক্ষে ঝুঁকে, তাই ধীর অগ্রগতি আশা করুন; স্থির রুটিন ও ধৈর্যই আপনার সেরা সম্বল।'],
    ['Aapki janm kundali pehle se hi {theme} ke paksh mein hai aur is daur ke graha uska saath dete hain, isliye yeh aapke majboot samayon mein se ek hai.',
      'Aapki janm kundali {theme} ko achhi neev deti hai; yeh daur sirf ausat hai, isliye shaandaar nahi balki sthir nateeje maankar chalein.',
      'Aapki kundali mein {theme} ki neev theek hai, isliye maujooda kathinai guzar jaane wali hai, yeh is baat ka sanket nahi ki kahin kuch galat hai.',
      'Aapki janm kundali {theme} ke liye ausat aadhar banati hai aur maujooda daur use atirikt bal deta hai.',
      'Aapki janm kundali aur yeh daur dono {theme} ke liye beech ke aaspaas hain, isliye nateeje ka bada hissa aapki apni aadaton par nirbhar hai.',
      'Aapki kundali mein {theme} ka aadhar sirf ausat hai, isliye maujooda dabav anyatha se zyada tez mehsoos hota hai.',
      'Aapki janm kundali {theme} mein atirikt prayas maangti hai, par yeh daur aapke saath hai, isliye abhi jo shuru karenge uske tikne ki sambhavna behtar hai.',
      'Aapki janm kundali {theme} ko dhairya se prayas karne ki jagah banati hai aur yeh daur koi atirikt bal nahi deta, isliye chhote sthir kadam sabse achhe hain.',
      'Aapki janm kundali aur yeh daur dono {theme} ke viparit jhukte hain, isliye dheemi pragati maankar chalein; sthir dincharya aur dhairya aapke sabse achhe saadhan hain.']);
  K('aRemSee',
    'The same optional customs given for {planet} on an earlier card apply here too; there is nothing new to add.',
    'पहले के कार्ड में {planet} के लिए बताए वैकल्पिक नियम यहाँ भी लागू होते हैं; इसमें कुछ नया जोड़ने को नहीं है।',
    'আগের কার্ডে {planet}-এর জন্য বলা ঐচ্ছিক রীতিগুলো এখানেও প্রযোজ্য; নতুন কিছু যোগ করার নেই।',
    'Pehle ke card mein {planet} ke liye bataye vaikalpik niyam yahan bhi lagu hote hain; ismein kuch naya jodne ko nahi hai.');
  // When the sub-period after the running one is tied to this very area
  K('aWhenAreaUp',
    'When the {antar} sub-period ends on {end}, {next} begins. It is tied to {theme} and sits comfortably in your chart, which should help this area.',
    '{antar} अंतर्दशा {end} को समाप्त होने पर {next} शुरू होती है। उसका संबंध {theme} से है और वह आपकी कुंडली में सहज स्थिति में है, जिससे इस क्षेत्र को मदद मिलनी चाहिए।',
    '{antar} অন্তর্দশা {end} তারিখে শেষ হলে {next} শুরু হয়। এর সম্পর্ক {theme}-এর সঙ্গে এবং সে আপনার কুণ্ডলীতে স্বচ্ছন্দ অবস্থানে, তাই এই ক্ষেত্র সাহায্য পাওয়ার কথা।',
    '{antar} antardasha {end} ko samapt hone par {next} shuru hoti hai. Uska sambandh {theme} se hai aur woh aapki kundali mein sahaj sthiti mein hai, jisse is kshetra ko madad milni chahiye.');
  K('aWhenAreaDown',
    'When the {antar} sub-period ends on {end}, {next} begins. It is tied to {theme} but sits less comfortably in your chart, so this area may need extra care then.',
    '{antar} अंतर्दशा {end} को समाप्त होने पर {next} शुरू होती है। उसका संबंध {theme} से है पर वह आपकी कुंडली में कम सहज स्थिति में है, इसलिए तब इस क्षेत्र में अतिरिक्त सावधानी लग सकती है।',
    '{antar} অন্তর্দশা {end} তারিখে শেষ হলে {next} শুরু হয়। এর সম্পর্ক {theme}-এর সঙ্গে, কিন্তু সে আপনার কুণ্ডলীতে কম স্বচ্ছন্দ অবস্থানে, তাই তখন এই ক্ষেত্রে বাড়তি সতর্কতা লাগতে পারে।',
    '{antar} antardasha {end} ko samapt hone par {next} shuru hoti hai. Uska sambandh {theme} se hai par woh aapki kundali mein kam sahaj sthiti mein hai, isliye tab is kshetra mein atirikt saavdhani lag sakti hai.');
  K('aWhenAreaMid',
    'When the {antar} sub-period ends on {end}, {next} begins. It is tied to {theme} and has a neutral effect in your chart, so expect no sharp change.',
    '{antar} अंतर्दशा {end} को समाप्त होने पर {next} शुरू होती है। उसका संबंध {theme} से है और वह आपकी कुंडली में तटस्थ असर रखती है, इसलिए किसी तीखे बदलाव की अपेक्षा न करें।',
    '{antar} অন্তর্দশা {end} তারিখে শেষ হলে {next} শুরু হয়। এর সম্পর্ক {theme}-এর সঙ্গে এবং আপনার কুণ্ডলীতে তার প্রভাব নিরপেক্ষ, তাই তীব্র বদলের আশা করবেন না।',
    '{antar} antardasha {end} ko samapt hone par {next} shuru hoti hai. Uska sambandh {theme} se hai aur woh aapki kundali mein tatasth asar rakhti hai, isliye kisi teekhe badlav ki apeksha na karein.');
  // The next window compared with this one
  K('aWhenNext_up0', 'The next window ({when}) looks even better, at "{label}", so the good run should continue.', 'अगली अवधि ({when}) और भी बेहतर दिखती है, "{label}" पर, इसलिए अच्छा दौर जारी रहना चाहिए।', 'পরের সময় ({when}) আরও ভালো দেখাচ্ছে, "{label}" স্তরে, তাই ভালো সময় চলতে থাকার কথা।', 'Agli avadhi ({when}) aur bhi behtar dikhti hai, "{label}" par, isliye achha daur jaari rehna chahiye.');
  K('aWhenNext_up', 'The next window ({when}) looks easier: {theme} is expected to reach "{label}", so the pressure should start to lift.', 'अगली अवधि ({when}) आसान दिखती है: {theme} के "{label}" तक पहुँचने की संभावना है, इसलिए दबाव घटना शुरू होना चाहिए।', 'পরের সময় ({when}) সহজ দেখাচ্ছে: {theme} "{label}" স্তরে পৌঁছোতে পারে, তাই চাপ কমতে শুরু করার কথা।', 'Agli avadhi ({when}) aasaan dikhti hai: {theme} ke "{label}" tak pahunchne ki sambhavna hai, isliye dabav ghatna shuru hona chahiye.');
  K('aWhenNext_down', 'The next window ({when}) looks weaker, at "{label}", so make good use of this one.', 'अगली अवधि ({when}) कमज़ोर दिखती है, "{label}" पर, इसलिए इस अवधि का अच्छा उपयोग करें।', 'পরের সময় ({when}) দুর্বল দেখাচ্ছে, "{label}" স্তরে, তাই এই সময়টা ভালোভাবে কাজে লাগান।', 'Agli avadhi ({when}) kamzor dikhti hai, "{label}" par, isliye is avadhi ka achha upyog karein.');
  K('aWhenNext_same0', 'The next window ({when}) looks equally supportive, at "{label}", so the good run is likely to continue.', 'अगली अवधि ({when}) उतनी ही सहयोगी दिखती है, "{label}" पर, इसलिए अच्छा दौर जारी रहने की संभावना है।', 'পরের সময় ({when}) সমান সহায়ক দেখাচ্ছে, "{label}" স্তরে, তাই ভালো সময় চলতে থাকার সম্ভাবনা।', 'Agli avadhi ({when}) utni hi sahyogi dikhti hai, "{label}" par, isliye achha daur jaari rehne ki sambhavna hai.');
  K('aWhenNext_same1', 'The next window ({when}) is also "{label}", so expect a similar mix of easy and slow stretches.', 'अगली अवधि ({when}) भी "{label}" है, इसलिए आसान और धीमे दौर का वैसा ही मिश्रण मानकर चलें।', 'পরের সময়ও ({when}) "{label}", তাই সহজ ও ধীর সময়ের একই রকম মিশ্রণ আশা করুন।', 'Agli avadhi ({when}) bhi "{label}" hai, isliye aasaan aur dheeme daur ka waisa hi mishran maankar chalein.');
  K('aWhenNext_same2', 'The next window ({when}) is still "{label}", so the slow phase may continue a little longer; use the time to prepare rather than push.', 'अगली अवधि ({when}) में भी "{label}" बना रह सकता है, इसलिए धीमा दौर थोड़ा और चल सकता है; ज़ोर लगाने के बजाय तैयारी में समय लगाएँ।', 'পরের সময়েও ({when}) "{label}" থাকতে পারে, তাই ধীর সময় আরও কিছুদিন চলতে পারে; জোর না করে প্রস্তুতিতে সময় দিন।', 'Agli avadhi ({when}) mein bhi "{label}" bana reh sakta hai, isliye dheema daur thoda aur chal sakta hai; zor lagane ke bajay taiyaari mein samay lagayein.');


  // How sure the reading is: how many of the three parts (birth chart, running periods, planet movements) point the same way
  K('aCanLead_strong', 'Most likely:', 'सबसे संभावित:', 'সবচেয়ে সম্ভাব্য:', 'Sabse sambhavit:');
  K('aCanLead_moderate', 'Likely:', 'संभावित:', 'সম্ভাব্য:', 'Sambhavit:');
  K('aCanLead_weak', 'Possible:', 'संभव:', 'সম্ভব:', 'Sambhav:');
  K('aSigName', ['Strong signal', 'Moderate signal', 'Weak signal'], ['मज़बूत संकेत', 'मध्यम संकेत', 'कमज़ोर संकेत'], ['শক্তিশালী সংকেত', 'মাঝারি সংকেত', 'দুর্বল সংকেত'], ['Majboot sanket', 'Madhyam sanket', 'Kamzor sanket']);
  K('aSigWhy_strong',
    'Your birth chart, your running periods and the planet movements all point the same way, so this reading is clear.',
    'आपकी जन्म कुंडली, चल रहे कालखंड और ग्रहों की चाल तीनों एक ही दिशा में हैं, इसलिए यह पढ़त साफ़ है।',
    'আপনার জন্মকুণ্ডলী, চলমান সময়কাল ও গ্রহদের চলন তিনটিই একই দিকে, তাই এই পাঠ স্পষ্ট।',
    'Aapki janm kundali, chal rahe kaalkhand aur grahon ki chaal teeno ek hi disha mein hain, isliye yeh padhat saaf hai.');
  K('aSigWhy_moderate',
    'Two of the three parts of the picture point this way, so the reading is fairly clear.',
    'तीन में से दो हिस्से इसी दिशा में हैं, इसलिए यह पढ़त काफ़ी साफ़ है।',
    'তিনটির মধ্যে দুটি অংশ এই দিকে, তাই এই পাঠ মোটামুটি স্পষ্ট।',
    'Teen mein se do hisse isi disha mein hain, isliye yeh padhat kaafi saaf hai.');
  K('aSigWhy_weak_mixed',
    'The parts of the picture pull in different directions, so treat this as a loose guide.',
    'तस्वीर के हिस्से अलग-अलग दिशाओं में खिंच रहे हैं, इसलिए इसे मोटा मार्गदर्शन मानें।',
    'ছবির অংশগুলো আলাদা দিকে টানছে, তাই এটিকে মোটামুটি দিকনির্দেশ ভাবুন।',
    'Tasveer ke hisse alag-alag dishaon mein khinch rahe hain, isliye ise mota margdarshan maanein.');
  K('aSigWhy_weak',
    'Only one part of the picture points this way, so treat this as a loose guide.',
    'तस्वीर का केवल एक हिस्सा इस दिशा में है, इसलिए इसे मोटा मार्गदर्शन मानें।',
    'ছবির কেবল একটি অংশ এই দিকে, তাই এটিকে মোটামুটি দিকনির্দেশ ভাবুন।',
    'Tasveer ka sirf ek hissa is disha mein hai, isliye ise mota margdarshan maanein.');
  K('aSigWhy_calm',
    'The parts of the picture are all fairly quiet, so a middle result is what to expect.',
    'तस्वीर के सभी हिस्से काफ़ी शांत हैं, इसलिए बीच का नतीजा अपेक्षित है।',
    'ছবির সব অংশ মোটামুটি শান্ত, তাই মাঝামাঝি ফল প্রত্যাশিত।',
    'Tasveer ke sabhi hisse kaafi shaant hain, isliye beech ka nateeja apekshit hai.');
  K('aSigWhy_reduced',
    'The birth time is unknown, so only planet movements are used and the signal cannot be strong.',
    'जन्म समय अज्ञात है, इसलिए केवल ग्रहों की चाल ली गई है और संकेत मज़बूत नहीं हो सकता।',
    'জন্মসময় অজানা, তাই শুধু গ্রহদের চলন ধরা হয়েছে এবং সংকেত শক্তিশালী হতে পারে না।',
    'Janm samay gyaat nahi hai, isliye sirf grahon ki chaal li gayi hai aur sanket majboot nahi ho sakta.');

  for (const lang of LANGS) Object.assign(I.T[lang].ui, X[lang]);
});

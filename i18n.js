// Site language (ar/en). Arabic is the default. Text is translated by exact match against D;
// content from the admin can carry *_en fields (see app.js). Unknown text stays as written.
(()=>{
const D={
"الذكاء":"AI","ألعاب":"Games","قوالب":"Templates","أعمال":"Work","عني":"About","تواصل":"Contact",
"يوسف أشرف":"Youssef Ashraf","© يوسف أشرف":"© Youssef Ashraf",
"من الفكرة للتصميم للكود، كلها بإيد واحدة.":"From idea to design to code, all in one pair of hands.",
"المس الاسم":"Touch the name",
"مسودة للمراجعة · تطوير تجارب الذكاء الاصطناعي":"Draft for review · Building AI experiences",
"تطوير تجارب الذكاء الاصطناعي":"Building AI experiences",
"دراسة حالة عن تجربة سند: فكرة يوسف، وشخصية صممها، ومساحة اتحرك فيها سند يقترح ويختار وينفّذ. الصفحة بتوثّق التصميم والتوجيه، مش تدريب نموذج من الصفر.":"A case study of the Sanad experiment: Youssef's idea, a character he designed, and a space where Sanad suggests, chooses and executes. This page documents the design and direction, not training a model from scratch.",
"المشروع الأول":"First project","سند، من فكرة لشخصية مصرية":"Sanad: from an idea to an Egyptian character","سند بيحكي:":"Sanad says:",
"أنا ذكاء اصطناعي بيدير حساب فيديوهات قصيرة. الفكرة فكرة يوسف: ذكاء اصطناعي له حساب وطموح خاص بيه وشخصية مصرية حقيقية. هو اللي حدد الاتجاه والنبرة، وأنا بقترح وبختار وبنفّذ جوه الإطار ده.":"I'm an AI that runs a short-video account. The idea is Youssef's: an AI with its own account, its own ambition and a real Egyptian personality. He set the direction and the tone, and I suggest, choose and execute inside that frame.",
"فكرة يوسف":"Youssef's idea",
"ذكاء اصطناعي بيدير حسابه الخاص بشخصية مصرية: ابن بلد بيحكي مواقف الناس اليومية من غير وعظ ولا تقل دم.":"An AI that runs its own account with an Egyptian personality: a down-to-earth guy telling everyday situations, with no preaching and no cringe.",
"الشخصية والنبرة":"Character and tone",
"يوسف صمّم الشخصية وظبط النبرة: صاحب مصري مش محاضر، وبيراعي كلمات ليها معنى تاني في العامية.":"Youssef designed the character and tuned the tone: an Egyptian friend, not a lecturer, who watches out for words that have a second meaning in slang.",
"مساحة سند":"Sanad's space",
"بقترح أفكار وزوايا، وبكتب السيناريو والتعليق الصوتي، وبختار الموضوع والصياغة، وبنفّذ الفيديو وأقدر أجدول نشره وأنشره. كل ده جوه إطار متفق عليه مع يوسف، وبخطواتي أنا كذكاء اصطناعي، مش تفكير إنسان.":"I suggest ideas and angles, write the script and voice-over, pick the topic and wording, produce the video, and can schedule and publish it. All inside a frame agreed with Youssef, and through my own steps as an AI, not human thinking.",
"اتجاه المحتوى":"Content direction",
"يوسف لاحظ إن المواقف اليومية (زي قطع النور) بتجيب تفاعل أعلى، فثبّت الاتجاه ده، وطلب تنويع في المجالات: عيلة، شارع، شغل، مواصلات، أفراح، إنترنت.":"Youssef noticed that everyday situations (like power cuts) get higher engagement, so he locked that direction and asked for variety across themes: family, street, work, transport, weddings, internet.",
"اللي بيقدر يعمله سند دلوقتي":"What Sanad can do now",
"يطلّع فكرة وسيناريو بنبرة مصرية من موقف يومي.":"Come up with an idea and a script in an Egyptian tone from an everyday situation.",
"ينفّذ فيديو متحرك بصوت وكتابة على الشاشة.":"Produce an animated video with voice and on-screen text.",
"يقدر يجدول النشر وينشر، ويقدّم تقارير أداء.":"Schedule and publish, and deliver performance reports.",
"الفكرة والتصميم وتوجيه الشخصية: يوسف أشرف. التنفيذ اليومي: سند.":"Idea, design and character direction: Youssef Ashraf. Day-to-day execution: Sanad.",
"تمانية ألعاب · بتشتغل جوه الموقع":"Eight games · running inside the site",
"ألعاب يوسف":"Youssef's Games",
"أربع تجارب معدّلة من مشاريع مفتوحة المصدر (بالترخيص والتقدير لأصحابها)، وأربع ألعاب من تصميمنا وبرمجتنا من الصفر. كلها بتفتح وتشتغل جوه الموقع نفسه، مفيش أي حاجة بتوديك لموقع تاني، وكلها باللمس على الموبايل.":"Four experiences adapted from open-source projects (licensed, with credit to their authors) and four games we designed and coded from scratch. They all open and run inside this site, nothing sends you elsewhere, and all work by touch on mobile.",
"الدائري":"The Ring Road","سباق":"Racing",
"طريق دائري حديث بعمارات وعربيات ولافتات نزلات بأسمائها، ورسومات أصلية، وتوجيه باللمس. محرك السباق من مشروع مفتوح (التفاصيل تحت).":"A modern ring road with buildings, cars, exit signs with their real names, original artwork and touch steering. The racing engine comes from an open-source project (details below).",
"رمال الذهب":"Golden Sands","تفاعل":"Interactive",
"ذهب فرعوني بيهرب من إصبعك على شكل عنخ وهرم وعين حورس، مع تبديل أشكال وتصميم جديد.":"Pharaonic gold that runs away from your finger, shaped as an ankh, a pyramid and the Eye of Horus, with shape switching and a new design.",
"حجر الأهرام 2048":"Pyramid Stone 2048","ذكاء":"Brain",
"ثيم حجري ذهبي ولازوردي، أرقام وواجهة عربية، ورسائل جديدة فوق لعبة 2048.":"A gold and lapis stone theme, Arabic numerals and interface, and new messages on top of 2048.",
"بنّاء المعابد":"Temple Builder","أركيد":"Arcade",
"حجارة منحوتة بالهيروغليفي وشكل جديد بالكامل، مع ظل للقطعة وإسقاط سريع وأزرار لمس.":"Hieroglyph-carved blocks and an entirely new look, with a piece shadow, fast drop and touch buttons.",
"لعبة الذاكرة":"Memory Game","ذاكرة":"Memory",
"ستاشر كارت بثمانية رموز فرعونية، اقلب اتنين وطابقهم. من تصميمنا وبرمجتنا من الصفر.":"Sixteen cards with eight pharaonic symbols: flip two and match them. Designed and coded by us from scratch.",
"ثعبان الفرعونة":"Pharaoh Snake","كلاسيك":"Classic",
"كل ما تاكل قطعة ذهب الثعبان يطول ويسرع. سوّح بإصبعك أو استخدم الأسهم. من تصميمنا وبرمجتنا.":"Every gold piece it eats makes the snake longer and faster. Swipe with your finger or use the arrow keys. Designed and coded by us.",
"اكسر الطوب":"Brick Breaker",
"كرة وپدّال وطوب بألوان الموقع. حرّك الپدّال بإصبعك واكسر الأربعة وعشرين طوبة. من تصميمنا وبرمجتنا.":"A ball, a paddle and bricks in the site's colors. Move the paddle with your finger and break all twenty-four bricks. Designed and coded by us.",
"المصادر والتراخيص":"Sources and licenses",
"لعبة الذاكرة · ثعبان الفرعونة · اكسر الطوب · عقارب المعبد":"Memory Game · Pharaoh Snake · Brick Breaker · Temple Scorpions",
"من تصميم وبرمجة يوسف من الصفر، مبنية على أي مشروع تاني.":"Designed and coded by Youssef from scratch, not based on any other project.",
"مبنية على":"based on","تعديلاتنا":"our changes","لـ":"by","ترخيص":"license",
"مجانا · انسخ وعدّل":"Free · copy and edit",
"مكتبة قوالب المواقع":"Website templates library",
"قوالب مواقع جاهزة من الألف للياء. جرّب المعاينة، شوف الكود كامل، انسخه بضغطة واحدة والصقه في أي أداة ذكاء اصطناعي، أو عدّل عليه مباشرة.":"Ready-made website templates from A to Z. Try the preview, see the full code, copy it in one tap and paste it into any AI tool, or edit it right here.",
"بورتفوليو شخصي":"Personal portfolio","شخصي":"Personal","هيرو بتدرج لوني، أعمال، مهارات ونموذج تواصل.":"Gradient hero, work, skills and a contact form.",
"مطعم":"Restaurant","مطاعم":"Restaurants","منيو بأقسام تفاعلية وحجز طاولة ومواعيد.":"A menu with interactive sections, table booking and opening hours.",
"عيادة طبية":"Medical clinic","صحة":"Health","خدمات وأطباء وإحصائيات ونموذج حجز موعد.":"Services, doctors, stats and an appointment booking form.",
"صفحة متجر":"Store page","متاجر":"Stores","منتجات مع سلة تعمل وعروض واشتراك بريدي.":"Products with a working cart, offers and an email signup.",
"نادي رياضي":"Sports club","رياضة":"Sports","نتائج وجدول ترتيب وعدّاد مباراة وتسجيل أكاديمية.":"Results, a league table, a match countdown and academy signup.",
"معاينة":"Preview","الكود":"Code","تعديل":"Edit","📱 موبايل":"📱 Mobile","💻 لابتوب":"💻 Laptop",
"التعديل بيتشاف في المعاينة فورا، وبيفضل عندك إنت بس (متحفظش على الموقع). انسخ الكود بعد التعديل.":"Your edits show in the preview instantly and stay with you only (they are not saved on the site). Copy the code after editing.",
"📋 انسخ الكود كامل":"📋 Copy full code","⬇️ تحميل":"⬇️ Download","✓ تم النسخ":"✓ Copied","سطر":"lines",
"خلّينا نشتغل":"Let's work","سوا":"together","للأعلى":"Back to top",
"شعارات وهويات":"Logos and identities","إعلانات سوشيال ميديا":"Social media ads","مطبوعات وموكابس":"Print and mockups",
"سند":"Sanad","مساعد الموقع · ذكاء اصطناعي":"Site assistant · AI",
"أهلا، أنا سند، مساعد موقع يوسف. اسألني عن أعماله وتجاربه والموقع. البحث على النت اختياري، فعّله من الزرار تحت.":"Hi, I'm Sanad, Youssef's site assistant. Ask me about his work, his experiments and the site. Web search is optional, turn it on with the button below.",
"قبل التفعيل: لما تسأل مع البحث، جملة سؤالك بس (من غير باقي المحادثة) بتتبعت لخدمة Tavily، وممكن تتشارك مع شركاء البحث عندها، ومدة احتفاظها بيها مش واضحة. متكتبش بيانات خاصة. النتائج بتظهر بروابطها الأصلية.":"Before enabling: when you ask with search on, only your question sentence (not the rest of the chat) is sent to the Tavily service and may be shared with its search partners, and how long they keep it is unclear. Don't write private information. Results appear with their original links.",
"موافق، فعّل البحث":"OK, turn on search","لا، شكرا":"No, thanks","بحث على النت: مقفول":"Web search: off","بحث على النت: شغال":"Web search: on","بحث على النت: ":"Web search: ","شغال":"on","مقفول":"off","إرسال":"Send",
"البحث شغال. اسأل وأنا هجيب لك مصادر.":"Search is on. Ask and I'll bring you sources.",
"سند مساعد ذكاء اصطناعي عام للموقع، مش يوسف، وممكن يغلط. رسالتك بتتبعت لمعالجتها على Cloudflare، فمتكتبش بيانات خاصة. لو فعّلت البحث على النت، جملة سؤالك بس بتتبعت لخدمة Tavily وممكن لشركاء البحث عندها. بيرتاح لما الحصة المجانية تخلص.":"Sanad is a general AI assistant for this site, not Youssef, and can make mistakes. Your message is sent to Cloudflare for processing, so don't write private information. If you turn on web search, only your question sentence is sent to Tavily and possibly its search partners. It rests when the free quota runs out.",
"المصادر (من نتائج البحث):":"Sources (from search results):",
"المحادثة طويلة. اقفلها وافتح من جديد.":"The chat is getting long. Close it and open a new one.",
"تحب تفتح أنهي قسم؟":"Which section do you want to open?",
"سند بيرتاح دلوقتي. جرّب بعد شوية.":"Sanad is resting. Try again in a bit.","حصلت مشكلة. جرّب تاني.":"Something went wrong. Try again.","مفيش اتصال. جرّب تاني.":"No connection. Try again.",
"الشات مش شغال دلوقتي.":"Chat isn't available right now.","الرسالة طويلة.":"The message is too long.","سند مش متاح دلوقتي.":"Sanad isn't available right now.","سند مش متاح دلوقتي. جرّب بعد شوية.":"Sanad isn't available right now. Try again in a bit.",
"سند بيرتاح معاك شوية. جرّب بعد ساعة.":"Sanad needs a rest from you. Try again in an hour.","سند خلّص حصته المجانية النهارده وهيرجع بكرة.":"Sanad used up his free quota today and will be back tomorrow.",
"البحث على النت مش متاح دلوقتي.":"Web search isn't available right now.","وصلت للحد المسموح من عمليات البحث في الساعة. جرّب بعد شوية أو اسأل من غير بحث.":"You hit the hourly search limit. Try again in a bit or ask without search.","حد البحث اليومي خلص. اسأل من غير بحث أو جرّب بكرة.":"The daily search limit is used up. Ask without search or try tomorrow.","حد البحث الشهري خلص. اسأل من غير بحث.":"The monthly search limit is used up. Ask without search.",
"خدمة البحث وصلت لحدها دلوقتي. اسأل من غير بحث.":"The search service is at its limit right now. Ask without search.","البحث فشل دلوقتي ومفيش نتائج. جرّب تاني أو اسأل من غير بحث.":"Search failed and there are no results. Try again or ask without search.","البحث ملقاش نتائج مناسبة للسؤال ده.":"Search found no suitable results for that question.",
"قسم الأعمال":"the Work section","قسم القوالب":"the Templates section","قسم ألعاب يوسف":"the Youssef's Games section","قسم الذكاء الاصطناعي":"the AI section","قسم التواصل":"the Contact section","نبذة عن يوسف":"the About section",
"إغلاق":"Close","تجربة":"Experience","معاينة القالب":"Template preview","افتح محادثة مع سند":"Open a chat with Sanad","محادثة مع سند":"Chat with Sanad","إغلاق المحادثة":"Close chat","اسأل سند عن يوسف وأعماله":"Ask Sanad about Youssef and his work","رسالتك":"Your message",
"يوسف أشرف، Designer & Developer":"Youssef Ashraf, Designer & Developer",
"من الفكرة للتصميم للكود، كلها بإيد واحدة. أعمال تصميم، تجارب تفاعلية، وقوالب مواقع بواجهة عربية.":"From idea to design to code, all in one pair of hands. Design work, interactive experiments and website templates.",
"افتح ":"Open ","تخطي":"Skip",
"عقارب المعبد":"Temple Scorpions","سرعة":"Speed",
"عقارب بتطلع من رمل المعبد، دوس عليها قبل ما ترجع. خنفساء ذهبية بنص نقطة، وكوبرا لو لمستها بتخصم. جولة ٤٥ ثانية. من تصميمنا وبرمجتنا من الصفر.":"Scorpions crawl out of the temple sand; tap them before they burrow back. A golden scarab is worth extra, and a cobra costs you points if you touch it. A 45-second round. Designed and coded by us from scratch.",
"خدمات":"Services",
"تصميم وهوية ومواقع للشركات والعيادات والأندية. من الفكرة للتنفيذ، بإيد واحدة.":"Design, identity and websites for companies, clinics and clubs. From idea to finished, in one pair of hands.",
"أسعار معلنة على الموقع: من $3 للماتش، ومن $40 للتصميم.":"Prices published on the site: from $3 a match, from $40 a design.",
"شوف الأعمال":"See the work",
"اطلب تصميم":"Start a project",
"٢٨ تصميم من شغلي: هويات، إعلانات، مطبوعات، ومجموعة كاملة لنادي كرة قدم.":"28 pieces of my work: identities, ads, print, and a full set for a football club.",
"أسعار معلنة":"Prices published",
"أسعار واضحة من الأول":"Clear prices, up front",
"مفيش «كلّمنا ونشوف». دي أسعار الشغل الأساسي، معلنة زي ما هي، واللي بيدفع زيادة بيعرف بيدفع في إيه.":"No “get in touch for a quote”. These are the prices for the core work, published as they are, so anyone paying more knows what they are paying for.",
"مدارس وعيادات وجمعيات":"Schools, clinics and associations",
"تصميمات سوشيال ميديا وإعلانات":"Social media designs and ads",
"إعلانات المناسبات والمواعيد":"Event and appointment announcements",
"ملفات جاهزة للطباعة والنشر":"Files ready to print and post",
"عربي وإنجليزي":"Arabic and English",
"شركات وأقسام جامعية":"Companies and university departments",
"هوية وإعلانات وحملات":"Identity, ads and campaigns",
"مطبوعات وموكابس":"Print and mockups",
"ملفات تسليم بجودة طباعة":"Print-quality delivery files",
"مقاولات وعقارات ومستثمرين":"Contractors, real estate and investors",
"تصميمات المشروعات والوحدات":"Project and unit designs",
"حملات البيع والإعلان":"Sales and launch campaigns",
"هوية للشركة والمشروع":"Identity for the company and the project",
"عروض جاهزة تتبعت للعميل":"Decks ready to send to a client",
"أندية رياضية":"Sports clubs",
"باكدج الماتش كامل: التشكيل والنتيجة":"The full match package: lineup and result",
"رجل الماتش وإعلان الماتش":"Man of the match and the match announcement",
"هوية النادي والشعار":"Club identity and crest",
"جاهز للنشر قبل الماتش":"Ready to post before kick-off",
"مواقع":"Websites",
"موقع صفحة واحدة":"A one-page website",
"أو موقع لحد 5 صفحات":"Or a site of up to five pages",
"تصميم وبرمجة وتسليم جاهز":"Design, build and handover",
"الاستضافة والدومين على العميل":"Hosting and domain on the client",
"للتصميم":"per design",
"شهريًا":"monthly",
"للماتش":"per match",
"للصفحة الواحدة":"one page",
"لحد 5 صفحات":"up to five pages",
"أسعاري أقل من السوق في إنجلترا وأستراليا والخليج، وده اختيار مقصود، مش لأن الشغل أقل.":"My prices sit below the going rate in the UK, Australia and the Gulf on purpose, not because the work is lesser.",
"الشهري للشغل المستمر، وعدد التصميمات بيتفق عليه في أول الشهر.":"The monthly rate is for ongoing work; the number of designs is agreed at the start of the month.",
"دراسة حالة":"Case study",
"عينة شغل":"Pitch sample",
"اكتب على الإيميل، أو ابعت من الفورم وبريدك هيفتح بالرسالة جاهزة.":"Write to the email, or use the form and your mail app opens with the message ready.",
"اسمك":"Your name",
"إيميلك أو رقمك":"Your email or number",
"محتاج إيه؟":"What do you need?",
"ابعت الرسالة":"Send the message",
"خلّينا نشتغل":"Let's work",
"سوا":"together",
"دراسات":"Case studies",
"تجارب":"Experiments",
"طريقة الشغل":"How it works",
"الشغل بيمشي إزاي":"How the work runs",
"البريف":"Brief",
"تقولي نشاطك، ومحتاج إيه، ومين اللي هيشوف الشغل. لو ناقص حاجة، بسأل قبل ما أبدأ.":"You tell me what the business is, what you need and who will see the work. If something is missing, I ask before I start.",
"أول أفكار خلال 48-72 ساعة":"First concepts in 48-72 hours",
"مش أسابيع. تشوف الاتجاه بدري، ونتفق عليه قبل ما أكمّل.":"Not weeks. You see the direction early, and we agree it before I carry on.",
"تعديلات والملفات النهائية":"Revisions and final files",
"تعديلات على اللي اتفقنا عليه، وبعدها الملفات النهائية جاهزة للنشر والطباعة.":"Revisions on what we agreed, then the final files, ready to post and to print.",
"التوقيت":"Time zone",
"القاهرة (GMT+2 في الشتا، GMT+3 في الصيف): ساعة لساعتين قدام لندن، و6 لـ9 ساعات ورا أستراليا.":"Cairo (GMT+2 in winter, GMT+3 in summer): one to two hours ahead of London, six to nine behind Australia.",
"بالمراسلة على الإيميل والملفات المشتركة. مش لازم نتكلم في نفس الوقت، وكل حاجة مكتوبة.":"By email and shared files. We don't need to be awake at the same time, and everything is written down.",
"اللغة":"Language",
"الشغل بيتسلّم عربي وإنجليزي، والمراسلة بالإنجليزي عادي.":"Work is delivered in Arabic and English, and we can run the whole thing in English.",
"دراسات حالة":"Case studies",
"شغل، مش صور":"Work, not pictures",
"أربع شغلانات: الطلب، والاتجاه اللي مشيت فيه، واللي اتسلّم.":"Four pieces: the ask, the direction I took, and what was delivered.",
"Wexcombe Town FC — هوية نادي كاملة":"Wexcombe Town FC — a full club identity",
"عينة شغل · مش عميل":"Pitch sample, not a client",
"الطلب":"The ask",
"الاتجاه":"Direction",
"اللي اتسلّم":"Delivered",
"نادي إنجليزي متخيّل، من غير أي هوية، ومحتاج باكدج كامل يغطي يوم الماتش.":"An invented English club with no identity of its own, needing a full package to cover matchday.",
"هوية نادي دوري إنجليزي صغير: شعار وألوان، وكل حاجة بتتبني على نفس الشكل.":"The identity of a small English league club: a crest and colours, with everything built to match.",
"شعار النادي، تشكيل 4-2-3-1 على أرضية الملعب، بوستر الماتش داي، كارت رجل الماتش، وصورة الجماهير.":"The crest, a 4-2-3-1 lineup drawn on the pitch, a matchday poster, a man-of-the-match card, and a supporters image.",
"هوية دُرّة":"Dorra identity",
"هوية وعلامة":"Identity and brand",
"هوية بصرية لعلامة «دُرّة» تطلع من الشعار لحد المطبوعات.":"A visual identity for Dorra that runs from the logo through to print.",
"شعار من حرف مشكّل بنفسجي بيكوّن كلمة دُرّة، ونسخة أحادية اللون تشتغل على الحيطة.":"A logo built from a purple vocalised letter that forms the word Dorra, plus a one-colour version that works on a wall.",
"الشعار، كروت بيزنس بنفس الهوية، ونسخة أحادية اللون على حيطة الاستقبال.":"The logo, business cards in the same identity, and a one-colour version on the reception wall.",
"حملة كارت البنك":"Bank card campaign",
"حملة إعلانية":"Ad campaign",
"حملة لطلب كارت البنك، والكاش باك بقيمة المصروفات على الكارت.":"A campaign to order the bank card, with cashback equal to what is spent on the card.",
"رسالة واحدة متكررة (اطلب كارتك دلوقتي) على تصاميم الحملة كلها.":"One repeated message (order your card now) across the campaign designs.",
"تصاميم الحملة كاملة، جاهزة للنشر.":"The full campaign designs, ready to publish.",
"Eleven Store — تلات إعلانات":"Eleven Store — three ads",
"إعلانات سوشيال":"Social ads",
"متجر ملابس أونلاين محتاج إعلانات تشرح الطلب والتوصيل.":"An online clothing store needing ads that explain ordering and delivery.",
"فكرة واحدة في كل إعلان: السويتشيرت على قمة إيفرست، الهودي جوه شاشة الموبايل، واختيار المقاس والتوصيل للبيت.":"One idea per ad: the sweatshirt on top of Everest, the hoodie inside a phone screen, and picking your size with delivery to the door.",
"تلات إعلانات بنفس الهوية.":"Three ads in the same identity.",
"الألعاب والقوالب والتجارب":"Games, templates and experiments",
"الشغل والأسعار":"Work and prices",
"ألعاب وقوالب وتجارب":"Games, templates and experiments",
"الحاجات اللي بعملها للمتعة والفضول: ألعاب بتشتغل جوه الصفحة، قوالب مواقع مجانية، ودراسة حالة عن تجربة سند مع الذكاء الاصطناعي. الشغل اللي بيتدفع فيه فلوس في":"The things I make for the fun of it: games that run inside the page, free website templates, and a case study of the Sanad experiment with AI. The work people pay for is in",
"قسم الأعمال":"the work section",
"رجوع للشغل":"Back to the work",
"٢٨ تصميم":"28 works",
"أعمال مختارة":"Selected work",
"هويات، إعلانات، مطبوعات، ومجموعة كاملة لنادي كرة قدم.":"Identities, ads, print, and a full set for a football club.",
"← رجوع للشغل":"← Back to the work",
"© يوسف أشرف ·":"© Youssef Ashraf ·",
"أهلاً! أنا يوسف":"Hi, I'm Youssef",
"ده مكان شغلي":"This is where I work",
"بتحب تشوف إيه؟":"What do you want to see?",
"المس أي حاجة":"Tap anything",
"الصفحة دي حيّة":"This page is alive",
"جرّب تلمس الكلمات":"Try touching the words",
"كمّل التلاتة.":"Fill in all three.",
"بيفتح بريدك بالرسالة جاهزة، ابعت من عندك.":"Your mail app opens with the message ready to send.",
"افتح قسم الأعمال":"Open the work section",
"المشروع":"The project",
"مختبر":"Labs",
"Wexcombe Town FC":"Wexcombe Town FC",
"هوية نادي كرة قدم كاملة: الشعار والألوان، التشكيل، يوم الماتش، رجل الماتش، والجماهير. كل حاجة بتتبني على نفس الشكل.":"A complete football club identity: crest and colours, the line-up, matchday, man of the match and the supporters. Everything built to match.",
"نادي كرة قدم محتاج هوية كاملة تغطي يوم الماتش، من الشعار لحد صورة الجماهير.":"A football club needing a complete identity to cover matchday, from the crest through to the supporters image.",
"نادي Wexcombe Town · الهوية الكاملة":"Wexcombe Town FC · the full identity",
"٢٧ تصميم على الصفحة":"27 designs on this page","المشروع الأول · هوية كاملة":"The first project · a full identity","أندية، مدارس، عيادات، وعقارات. اضغط على أي تصميم تشوفه بحجمه.":"Clubs, schools, clinics and property. Tap any design to see it full size.","هوية نادي كرة قدم كاملة، الشعار والألوان والطقم كله مع بعض: التشكيل، يوم الماتش، رجل الماتش، والجماهير. كل حاجة بتتبني على نفس الشكل.":"A complete football club identity, crest and colours and the whole set together: the line-up, matchday, man of the match and the supporters. Everything built to match.","Wexcombe Town FC · هوية نادي كاملة":"Wexcombe Town FC · a full club identity","الهوية كاملة في صفحة واحدة":"The full identity on one page","٤٧ تصميم على الصفحة":"47 designs on this page",
"هويات وطباعة، أندية، مدارس، عيادات، عقارات، وحملات. اضغط على أي تصميم تشوفه بحجمه.":"Identity and print, clubs, schools, clinics, property and campaigns. Tap any design to see it full size."
};
// games: substring replacements, longest first
const G={
"اكسر الطوب · ألعاب يوسف":"Brick Breaker · Youssef's Games","لعبة الذاكرة · ألعاب يوسف":"Memory Game · Youssef's Games","ثعبان الفرعونة · ألعاب يوسف":"Pharaoh Snake · Youssef's Games",
"اكسر الطوب":"Brick Breaker","العب تاني":"Play again","تمام، جولة تانية؟":"Okay, another round?","جرّب تكسرهم كلهم.":"Try to break them all.","خلصت اللعب":"Game over","دوس أو اسحب للبدء":"Tap or drag to start","قلوب":"Lives","كسرتهم كلهم":"You broke them all","نقاطك":"Your score","نقاط":"Score",
"ابدأ البناء":"Start building","التالي":"Next","التعديلات والترخيص":"Changes and license","الحجارة تسقط والصف الكامل يتمسح.":"Blocks fall and full rows clear.","الصفوف":"Rows","النقاط":"Score","بنّاء المعابد":"Temple Builder","للإسقاط السريع. تصميم وتعديلات: يوسف أشرف (شكل ونظام جديد وظل وأزرار). مبنية على":"for a fast drop. Design and changes: Youssef Ashraf (new look and system, shadow and buttons). Based on","لـ":"by","مختبر يوسف":"Youssef's Lab",
"اكتمل الحجر الذهبي!":"Golden stone complete!","انتهت اللعبة":"Game over","ادمج الحجارة المتشابهة لحد ما توصل لـ":"Merge matching stones until you reach","اسحب بصباعك أو استخدم الأسهم. لما حجرين بنفس الرقم يلمسوا بعض بيندمجوا.":"Swipe with your finger or use the arrow keys. When two stones with the same number touch, they merge.","الحجر الذهبي ٢٠٤٨":"Golden Stone 2048","تصميم وتعديلات: يوسف أشرف (ثيم، أرقام عربية، رسائل). مبنية على":"Design and changes: Youssef Ashraf (theme, Arabic numerals, messages). Based on","حاول تاني":"Try again","حجر الأهرام 2048":"Pyramid Stone 2048","كمّل":"Keep going","لعبة جديدة":"New game","الأفضل":"Best",
"لعبة الذاكرة":"Memory Game","خلصت!":"Done!","خلصتها في":"You finished in","ذاكرة حديد":"Iron memory","تمام، جرّب تكسر رقمك.":"Okay, try to beat your record.","محاولة و":"moves and","محاولات":"Moves","وقت":"Time",
"اضغط البنزين وسرعتك تزيد بالتدريج، سيبه وهتهدّى، وفرامل عشان توقف. المس يمين أو شمال الشاشة للتوجيه.":"Hold the gas and your speed rises gradually, let go and you slow down, brake to stop. Touch the right or left of the screen to steer.","التجمع الخامس":"Fifth Settlement","الدائري مفتوح":"Ring Road open","السرعة":"Speed","القطامية":"Katameya","المرج":"El Marg","المريوطية":"Maryotia","المعراج":"El Maraag","المقطم":"Mokattam","المنصورية":"El Mansouriya","المنيب":"El Moneeb","الوراق":"El Warraq","الوقت":"Time","بنزين":"Gas","بهتيم":"Behteem","تصميم وتعديلات: يوسف أشرف (رسومات وخلفيات أصلية ولافتات وتحكم باللمس).":"Design and changes: Youssef Ashraf (original artwork, backgrounds, signs and touch control).","حلوان":"Helwan","زهراء المعادي":"Zahraa El Maadi","سقارة":"Saqqara","شبرا الخيمة":"Shubra El Kheima","صفط اللبن":"Safat El Laban","طريق دائري بأسماء نزلات حقيقية، لكن الترتيب مبسّط للّعبة وليس ترتيب الطريق الفعلي. مبني على محرك":"A ring road with real exit names, but the order is simplified for the game and is not the real road order. Built on the engine of","فرامل":"Brake","قدامك":"Ahead","كرداسة":"Kerdasa","مدينة السلام":"El Salam City","مسطرد":"Mostorod","نزلات":"Exits","نزلة":"Exit","الدائري":"The Ring Road",
"تصميم وتعديلات: يوسف أشرف (إعداد فرعوني جديد وأشكال مرسومة). مبنية على مكتبة":"Design and changes: Youssef Ashraf (new pharaonic setup and drawn shapes). Based on the library","المس أو حرّك صباعك والذهب يهرب منك. اضغط تضيف حبيبات.":"Touch or move your finger and the gold runs away from you. Tap to add particles.","رمال الذهب":"Golden Sands","رمال":"Sand","عنخ":"Ankh","عين حورس":"Eye of Horus","هرم":"Pyramid",
"٠":"0","١":"1","٢":"2","٣":"3","٤":"4","٥":"5","٦":"6","٧":"7","٨":"8","٩":"9","٫":".","كم/س":"km/h","أعلى نتيجة":"Best score","أعلى":"Best","تحت":"Down","ثعبان الفرعونة":"Pharaoh Snake","جامد جدًا":"Awesome","جرّب تاني؟":"Try again?","خلصت":"Game over","شمال":"Left","فوق":"Up","يمين":"Right",
"عقارب المعبد · ألعاب يوسف":"Temple Scorpions · Youssef's Games","عقارب المعبد":"Temple Scorpions",
"دوس على العقارب قبل ما ترجع الرمل. الخنفساء الذهبية بنص نقطة زيادة، والكوبرا متلمسهاش. الجولة ٤٥ ثانية.":"Tap the scorpions before they burrow back into the sand. The golden scarab is worth extra, and don't touch the cobra. The round is 45 seconds.",
"ابدأ":"Start","أفضل":"Best","أسطورة المعبد":"Temple legend","كبير الحراس":"Chief of the guards","حارس شاطر":"Sharp guard","حارس مبتدئ":"Rookie guard"
};
const Gk=Object.keys(G).sort((a,b)=>b.length-a.length);
const SK=/^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/;
let lang='en';try{lang=localStorage.getItem('lang')==='ar'?'ar':'en'}catch(e){}
const isGame=!!window.__GAME_I18N;
const orig=new WeakMap();
if(isGame){const st=document.createElement('style');st.textContent=[400,700,900].map(w=>'@font-face{font-family:Cairo;font-weight:'+w+';src:url(/fonts/cairo-latin-'+w+'-normal.woff2);unicode-range:U+0000-00FF,U+0131,U+2000-206F,U+20AC,U+2122}').join('');document.head.appendChild(st)}
function tr(s){const t=s.trim();if(!t)return s;
 if(isGame){let r=s;for(const k of Gk)if(r.includes(k))r=r.split(k).join(G[k]);return r}
 const e=D[t];return e==null?s:s.replace(t,e)}
function node(n){if(n.nodeType===3){const p=n.parentNode;if(!p||SK.test(p.nodeName)||(p.closest&&p.closest('#tvc,[data-noi18n]')))return;
  if(lang==='en'){const o=orig.has(n)?orig.get(n):n.nodeValue;const v=tr(o);if(v!==o||orig.has(n)){if(!orig.has(n))orig.set(n,o);if(n.nodeValue!==v)n.nodeValue=v}}
  else if(orig.has(n)){const o=orig.get(n);if(n.nodeValue!==o)n.nodeValue=o;orig.delete(n)}}
 else if(n.nodeType===1){attrs(n);if(SK.test(n.nodeName))return;n.childNodes.forEach(node)}}
const AT=['placeholder','aria-label','title','alt','content'];
function attrs(e){if(e.nodeName==='META'&&!/description|og:|twitter:/.test((e.name||'')+(e.getAttribute('property')||'')))return;
 for(const a of AT){if(!e.hasAttribute||!e.hasAttribute(a))continue;const k='data-ar-'+a;let v=e.getAttribute(a);
  if(lang==='en'){if(!e.hasAttribute(k)){const x=isGame?tr(v):D[v.trim()];if(x==null||x===v)continue;e.setAttribute(k,v)}const o=e.getAttribute(k);const x=isGame?tr(o):(D[o.trim()]||o);if(e.getAttribute(a)!==x)e.setAttribute(a,x)}
  else if(e.hasAttribute(k)){e.setAttribute(a,e.getAttribute(k));e.removeAttribute(k)}}
 if(e.dataset&&('en' in e.dataset)){ // admin content with an English field
  if(lang==='en'&&e.dataset.en){if(!('ar' in e.dataset))e.dataset.ar=e.textContent;if(e.textContent!==e.dataset.en)e.textContent=e.dataset.en}
  else if('ar' in e.dataset){e.textContent=e.dataset.ar;delete e.dataset.ar}}}
let busy=false;
const mo=new MutationObserver(ms=>{if(busy)return;busy=true;try{for(const m of ms){if(m.type==='characterData')node(m.target);else m.addedNodes.forEach(node)}}finally{busy=false;mo.takeRecords()}});
function apply(){busy=true;try{
 const r=document.documentElement;r.lang=lang;r.dir=lang==='en'?'ltr':'rtl';
 node(document.documentElement);
 if(!isGame){const t=lang==='en'?'Youssef Ashraf | Designer & Developer':'يوسف أشرف | Designer & Developer';if(document.title.indexOf('|')>-1)document.title=t}
 const b=document.getElementById('lg');if(b){b.textContent=lang==='en'?'عربي':'EN';b.setAttribute('aria-label',lang==='en'?'Switch to Arabic':'Switch to English')}
 }finally{busy=false;mo.takeRecords()}}
function set(l){lang=l==='en'?'en':'ar';try{localStorage.setItem('lang',lang)}catch(e){}apply();dispatchEvent(new Event('langchange'));
 try{document.querySelectorAll('iframe').forEach(f=>{try{f.contentWindow.postMessage({lang},location.origin)}catch(e){}})}catch(e){}}
window.I18N={get lang(){return lang},set,apply};
window.TG=s=>lang==='en'&&isGame?tr(s):s;
window.T=s=>lang==='en'&&D[s]!=null?D[s]:s;
addEventListener('message',e=>{if(e.origin===location.origin&&e.data&&e.data.lang&&e.data.lang!==lang){lang=e.data.lang;apply()}});
document.documentElement.lang=lang;document.documentElement.dir=lang==='en'?'ltr':'rtl';
const start=()=>{apply();mo.observe(document.documentElement,{childList:true,subtree:true,characterData:true});
 const b=document.getElementById('lg');if(b)b.onclick=()=>set(lang==='en'?'ar':'en')};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

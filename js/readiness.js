/* MKsync IT Readiness Index: scoring runs fully in the browser. When the visitor
   submits the details form, the lead and answers are emailed to the company
   mailbox through the Apps Script endpoint below (no email goes to the visitor). */
(function () {
  "use strict";
  var AR = document.documentElement.lang === "ar", L = AR ? 1 : 0;
  var WA = "201037773039";
  var BOT = "201505992372";
  var T = AR ? {
    start: "ابدأ التقييم", q: "سؤال", of: "من", next: "التالي", back: "السابق", seeRes: "كمّل لبياناتك", prof: "نبذة عن الشركة",
    formTitle: "قبل ما نعرض النتيجة", formSub: "اكتب بياناتك عشان يتجهز تقرير باسم شركتك.",
    name: "الاسم", phone: "رقم الموبايل", company: "اسم الشركة", sector: "مجال الشركة",
    pick: "اختار المجال", consent: "أوافق إن بياناتي وإجاباتي وصلت لفريق MKsync عشان يتواصل معايا بخصوص نتيجة التقييم.",
    consent2: "أوافق إن إجابات شركتي تدخل في إحصائيات مجمّعة من غير اسم ولا بيانات تعريف.",
    show: "اعرض النتيجة", req: "من فضلك اكمل الاسم ورقم الموبايل واسم الشركة والمجال، ووافق على التواصل.",
    badPhone: "رقم الموبايل غير صحيح.",
    wa: "كمّل مع البوت على واتساب", waTeam: "كلّم فريق MKsync", botMsg: "عندي نتيجة تقييم جاهزية IT: قطاع {sec}، النتيجة {s}/100 — أضعف المحاور: {weak} — عايز أعرف أبدأ منين.", botTitle: "الخطوة الجاية: البوت يمشيك على الإصلاحات", botLead: "بوت MKsync على واتساب بيستلم درجتك والمجال، وبعدها يقولك تبدأ منين. بيتفتح مع النتيجة؛ ولو مفتحش، اضغط الزرار.", badge: "حمّل شارة النتيجة", share: "شارك على واتساب", li: "شارك على LinkedIn", liHint: "حمّل الشارة وانشرها مع الرابط. ", badgeLine: "مؤشر جاهزية IT", badgeFoot: "mksync-eg.com/ar/it-readiness", liText: "قِست جاهزية IT في شركتنا بمؤشر MKsync وطلعت درجتنا {s} من 100. جرّب شركتك في 4 دقايق:",board: "شوف متوسطات القطاعات", pdf: "حمّل التقرير PDF", retry: "ابدأ من الأول",
    note: "ده تقييم ذاتي مبني على إجاباتك، مش فحص فني لأنظمة الشركة. الفحص الفعلي بيحتاج زيارة ومراجعة.",
    prep: "تقرير مؤشر جاهزية IT", prepFor: "أُعد لـ", date: "التاريخ", area: "المحور", score: "الدرجة", findings: "ملاحظات وتوصيات",
    contact: "للتواصل", sectorL: "المجال", profile: "نبذة عن البيئة", allgood: "مفيش ملاحظات في الإجابات دي.",
    pr: ["عدد الموظفين", "الدومين", "نوع الأجهزة", "ماركة الأجهزة", "نوع الحماية", "الفايروول", "منتج الحماية", "الباك أب"],
    msgHead: "نتيجة مؤشر جاهزية IT", msgScore: "الدرجة", msgWeak: "أضعف المحاور", msgCo: "الشركة", msgName: "الاسم", msgSec: "المجال", msgPh: "الموبايل", msgEmp: "عدد الموظفين",
    sectors: ["مستشفى / عيادات", "مصنع / إنتاج", "مكتب إداري / خدمات", "مدرسة / تعليم", "تجارة / توزيع", "عقارات / مقاولات", "فندق / مطعم", "أخرى"],
    levels: [[90, "جاهزية عالية", "الأساس قوي. الخطوة الجاية مراجعة دورية عشان يفضل كده."],
             [70, "جاهزية جيدة", "الأساس موجود، وفي نقاط محتاجة تتقفل."],
             [40, "جاهزية متوسطة", "في فجوات واضحة ممكن تعطل الشغل أو تعرّض البيانات للخطر."],
             [0, "جاهزية ضعيفة", "الشركة معرّضة لتوقف الشغل أو ضياع البيانات. الأولوية تقفيل النقاط الأساسية."]]
  } : {
    start: "Start the assessment", q: "Question", of: "of", next: "Next", back: "Back", seeRes: "Continue to your details", prof: "Company profile",
    formTitle: "Before we show your result", formSub: "Enter your details so the report can be prepared for your company.",
    name: "Name", phone: "Mobile number", company: "Company name", sector: "Company sector",
    pick: "Choose a sector", consent: "I agree that my details and answers are sent to the MKsync team so they can contact me about this result.",
    consent2: "I agree that my answers may be included in anonymous, aggregated statistics with no identifying details.",
    show: "Show my result", req: "Please fill in name, mobile, company and sector, and agree to be contacted.",
    badPhone: "Please enter a valid mobile number.",
    wa: "Continue with the bot on WhatsApp", waTeam: "Talk to the MKsync team", botMsg: "Hi MKsync bot. I have an IT Readiness Index result: sector {sec}, score {s}/100 — weakest areas: {weak}. Where should I start?", botTitle: "Your next step: let the bot walk you through the fixes", botLead: "The MKsync bot on WhatsApp gets your score and sector, then tells you where to start. It opens with your result; if it did not, tap the button.", badge: "Download result badge", share: "Share on WhatsApp", li: "Share on LinkedIn", liHint: "Download the badge and post it with the link. ", badgeLine: "IT Readiness Index", badgeFoot: "mksync-eg.com/it-readiness", liText: "We measured our IT readiness with the MKsync IT Readiness Index and scored {s} out of 100. Test your company in 4 minutes:", board: "See sector averages", pdf: "Download the PDF report", retry: "Start again",
    note: "This is a self-assessment based on your answers, not a technical audit of your systems. A real audit needs an on-site review.",
    prep: "IT Readiness Index report", prepFor: "Prepared for", date: "Date", area: "Area", score: "Score", findings: "Findings and recommendations",
    contact: "Contact", sectorL: "Sector", profile: "Environment profile", allgood: "No findings from these answers.",
    pr: ["Employees", "Domain", "Devices", "Device brand", "Endpoint protection", "Firewall", "Endpoint product", "Backup"],
    msgHead: "IT Readiness Index result", msgScore: "Score", msgWeak: "Weakest areas", msgCo: "Company", msgName: "Name", msgSec: "Sector", msgPh: "Mobile", msgEmp: "Employees",
    sectors: ["Hospital / clinics", "Factory / manufacturing", "Office / services", "School / education", "Trading / distribution", "Real estate / contracting", "Hotel / restaurant", "Other"],
    levels: [[90, "Strong readiness", "The base is strong. Keep it that way with regular reviews."],
             [70, "Good readiness", "The base is there, with a few gaps still to close."],
             [40, "Moderate readiness", "Clear gaps that could stop work or put data at risk."],
             [0, "Weak readiness", "The company is exposed to downtime or data loss. Close the basic gaps first."]]
  };
  // [en, ar] pairs. Option = [text, points%, flag]; points null = information only (not scored); "na" = not applicable (left out of the score).
  // flag "skip" = rest of the area is scored 0 and not asked.
  var YN = function (y, n) { return [[y, 100], [n, 0]]; };
  var PROFILE = [
    { t: ["How many employees use computers?", "عدد الموظفين اللي بيستخدموا كمبيوتر؟"], info: "emp",
      o: [[["1-10", "1-10"], null], [["11-25", "11-25"], null], [["26-50", "26-50"], null], [["51-100", "51-100"], null], [["More than 100", "أكتر من 100"], null]] },
    { t: ["Are the computers joined to a domain (Active Directory / Entra ID)?", "الأجهزة داخلة على دومين (Active Directory أو Entra ID)؟"], info: "dom",
      o: [[["Yes, all", "أيوه كلها"], null], [["Some", "بعضها"], null], [["No, standalone / workgroup", "لا، كل جهاز لوحده"], null], [["Not sure", "مش متأكد"], null]] },
    { t: ["What kind of endpoint protection is installed?", "نوع الحماية المركّبة على الأجهزة؟"], info: "ep",
      o: [[["Business endpoint security with a central console", "حماية للشركات بلوحة تحكم مركزية"], null], [["EDR / XDR", "EDR أو XDR"], null], [["Standard antivirus on each PC", "أنتي فايروس عادي على كل جهاز"], null], [["Microsoft Defender only", "Microsoft Defender بس"], null], [["None / not sure", "مفيش أو مش متأكد"], null]] },
    { t: ["How do people connect remotely to the company network?", "الناس بتتصل بشبكة الشركة عن بُعد إزاي؟"], into: 0,
      o: [[["VPN with two-step sign-in, per-user accounts", "VPN بتحقق بخطوتين وحساب لكل مستخدم"], 100], [["VPN with password only", "VPN بباسورد بس"], 50], [["Remote tools (AnyDesk, TeamViewer...) on user PCs", "برامج ريموت (AnyDesk وTeamViewer...) على الأجهزة"], 30], [["Ports opened to the internet (RDP etc.)", "بورتات مفتوحة على الإنترنت (RDP مثلًا)"], 0], [["No remote access", "مفيش دخول عن بُعد"], "na"]],
      r: ["Never expose RDP to the internet. Use a VPN with two-step sign-in and one account per user; limit remote tools to approved, managed ones.", "ماتفتحش RDP على الإنترنت. استخدم VPN بخطوتين وحساب لكل مستخدم، وحدّد برامج الريموت المسموحة."] }
  ];
  var AREAS = [
    { k: ["Firewall and network edge", "الفايروول وحدود الشبكة"], w: 14, q: [
      { t: ["Does the company have a dedicated business firewall?", "هل في فايروول مخصص للشركات؟"],
        o: [[["Yes, a dedicated business firewall", "أيوه، فايروول مخصص للشركات"], 100], [["Only the ISP or standard router", "راوتر الإنترنت العادي بس"], 0, "skip"], [["No / not sure", "مفيش أو مش عارف"], 0, "skip"]],
        r: ["A standard router is not a firewall for a business. Install a business firewall at the network edge.", "الراوتر العادي مش فايروول للشركات. ركّب فايروول مخصص على مدخل الشبكة."] },
      { t: ["Is its security subscription / license active?", "اشتراك الحماية (الترخيص) بتاعه ساري؟"],
        o: [[["Active, with a known expiry date", "ساري ومعروف تاريخ انتهائه"], 100], [["Not sure of the status", "مش متأكد من حالته"], 40], [["Expired or never bought", "منتهي أو ماتشتراش"], 0]],
        r: ["Without an active subscription the firewall loses its security updates (IPS, web filter, antivirus). Renew it and track the expiry date.", "من غير اشتراك ساري الفايروول بيفقد تحديثات الحماية (IPS وفلتر الويب والأنتي فايروس). جدّد الاشتراك وسجّل تاريخ الانتهاء."] },
      { t: ["How are firewall policies applied to employees?", "سياسات الفايروول بتتطبّق على الموظفين إزاي؟"],
        o: [[["Per user/group (identity-based), with web and application filtering", "بحسب المستخدم أو المجموعة مع فلترة للمواقع والتطبيقات"], 100], [["By IP address, one policy for everyone", "بحسب الـIP وسياسة واحدة للكل"], 50], [["Mostly allow-all", "أغلبها مسموح للكل"], 0]],
        r: ["Apply policies per user group (identity-based) with web and application control instead of one rule for everybody.", "طبّق السياسات على مجموعات المستخدمين مع تحكم في المواقع والتطبيقات بدل قاعدة واحدة للكل."] }
    ] },
    { k: ["Endpoint protection (antivirus)", "الحماية من الفيروسات (أنتي فايروس)"], w: 10, q: [
      { t: ["Is there antivirus / endpoint protection on the computers and servers?", "في أنتي فايروس أو حماية على الأجهزة والسيرفرات؟"],
        o: [[["Yes, on all devices", "أيوه، على كل الأجهزة"], 100], [["Only on some devices", "على بعض الأجهزة بس"], 50], [["Only free built-in tools, or none", "الأدوات المجانية الأساسية بس أو مفيش"], 0, "skip"]],
        r: ["Cover every device, servers included, with one business endpoint product.", "غطّي كل الأجهزة بما فيها السيرفرات بمنتج حماية واحد للشركات."] },
      { t: ["Is the license active and managed from one central console?", "الترخيص ساري ومُدار من لوحة تحكم مركزية واحدة؟"],
        o: [[["Active license, central console, alerts reviewed", "ترخيص ساري ولوحة مركزية والتنبيهات بتتراجع"], 100], [["Active, but no central view / not sure", "ساري بس من غير متابعة مركزية أو مش متأكد"], 50], [["Expired or cracked", "منتهي أو غير أصلي"], 0]],
        r: ["An expired or cracked license gives no real protection. Renew a genuine business license and manage all devices from one console.", "الترخيص المنتهي أو غير الأصلي مش بيحمي فعلًا. جدّد ترخيص أصلي للشركات وأدر كل الأجهزة من لوحة واحدة."] }
    ] },
    { k: ["Windows and software licensing", "ويندوز والتراخيص"], w: 12, q: [
      { t: ["Are Windows, Office and server licenses genuine?", "تراخيص ويندوز وأوفيس والسيرفرات أصلية؟"],
        o: [[["All genuine (volume, OEM or subscription)", "كلها أصلية (Volume أو OEM أو اشتراك)"], 100], [["Mostly genuine, some unsure", "أغلبها أصلي وفي ناس مش متأكد منها"], 40], [["Many unlicensed / activators", "كتير غير مرخص أو بتفعيل خارجي"], 0]],
        r: ["Unlicensed software is a legal and security risk and gets no trusted updates. Audit and license it.", "البرامج غير المرخصة خطر قانوني وأمني. اعمل جرد ورخّصها."] },
      { t: ["Are Windows updates applied regularly, with no unsupported systems (Windows 7/8, Server 2008/2012) in use?", "تحديثات ويندوز بتتطبّق بانتظام، ومفيش أجهزة على أنظمة منتهية الدعم (Windows 7/8 أو Server 2008/2012)؟"],
        o: [[["Updated on a managed cycle, no unsupported systems", "بتتحدّث بشكل منظم ومفيش أنظمة منتهية"], 100], [["Updating, but untested or some old systems", "بتتحدّث بس من غير تجربة أو في أنظمة قديمة"], 50], [["Rarely updated / unsupported systems in normal use", "نادرًا بتتحدّث أو في أنظمة منتهية شغالة"], 0]],
        r: ["Use a fixed monthly patch cycle, and replace or isolate unsupported systems like Windows 7 or Server 2012.", "اعمل دورة تحديث شهرية ثابتة، واستبدل أو اعزل الأنظمة المنتهية الدعم زي Windows 7 أو Server 2012."] }
    ] },
    { k: ["Backup and recovery", "الباك أب والاسترجاع"], w: 16, q: [
      { t: ["Do you back up company data?", "بتعملوا باك أب لبيانات الشركة؟"],
        o: [[["Yes, automatically", "أيوه، تلقائي"], 100], [["Yes, manually or occasionally", "أيوه، يدوي أو أحيانًا"], 40], [["No", "لا"], 0, "skip"]],
        r: ["Automate backups on a fixed schedule. Manual backups get forgotten.", "خلّي الباك أب تلقائي بجدول ثابت. اليدوي بيتنسي."] },
      { t: ["Is there a copy outside the office (cloud or offsite, ideally not deletable)?", "في نسخة خارج مقر الشركة (كلاود أو موقع تاني)؟"],
        o: [[["Yes, offsite or cloud copy", "أيوه، نسخة خارجية أو كلاود"], 100], [["A second disk in the same office", "هارد تاني في نفس المكتب"], 40], [["No", "لا"], 0]],
        r: ["Follow 3-2-1: three copies, two media types, one offsite. A copy in the same room is lost in a fire, theft or ransomware.", "اتبع قاعدة 3-2-1: ثلاث نسخ، نوعين تخزين، واحدة بره. النسخة في نفس المكتب بتضيع مع الحريق أو السرقة أو الفدية."] },
      { t: ["When did you last test a restore?", "آخر مرة جرّبتوا الاسترجاع (Restore) كانت إمتى؟"],
        o: [[["Within the last 6 months", "في آخر 6 شهور"], 100], [["Over a year ago", "من أكتر من سنة"], 30], [["Never", "عمرنا ما جرّبنا"], 0]],
        r: ["A backup that was never restored is unproven. Test a restore at least every 6 months and note the time it took.", "الباك أب اللي عمره ما اتجرّب مش مضمون. جرّب الاسترجاع كل 6 شهور على الأقل وسجّل الوقت."] }
    ] },
    { k: ["Identity and accounts", "الحسابات والهوية"], w: 14, q: [
      { t: ["Is two-step sign-in (MFA) on email and admin accounts?", "التحقق بخطوتين (MFA) شغال على الإيميل وحسابات الإدارة؟"],
        o: [[["Yes, for everyone or all admins and email", "أيوه، للكل أو على الأقل الإدارة والإيميل"], 100], [["For some accounts only", "لبعض الحسابات بس"], 50], [["No", "لا"], 0]],
        r: ["Turn on MFA first for email, admin and remote-access accounts. It stops most password-theft attacks.", "فعّل MFA الأول على الإيميل وحسابات الإدارة والدخول عن بُعد. بيوقف أغلب هجمات سرقة الباسورد."] },
      { t: ["Does each person have their own account, with no shared admin passwords?", "كل واحد له حساب خاص ومفيش باسورد أدمن مشترك؟"],
        o: [[["Yes, personal accounts, admin rights limited", "أيوه، حسابات شخصية وصلاحيات الأدمن محدودة"], 100], [["Some shared accounts", "في حسابات مشتركة"], 40], [["Users are local admins / shared passwords are common", "المستخدمين أدمن على أجهزتهم أو الباسوردات مشتركة"], 0]],
        r: ["One account per person. Remove local admin rights from normal users.", "حساب لكل شخص. شيل صلاحية الأدمن من المستخدمين العاديين."] },
      { t: ["When someone leaves, are their accounts closed?", "لما موظف يسيب الشغل، حساباته بتتقفل؟"],
        o: [[["Same day, using a checklist", "في نفس اليوم بقائمة خطوات ثابتة"], 100], [["Eventually, no fixed process", "بعد فترة ومن غير إجراء ثابت"], 40], [["Not done", "مش بيتعمل"], 0]],
        r: ["Use an offboarding checklist: email, VPN, cloud apps, devices and shared passwords, closed on the last day.", "استخدم قائمة خروج موظف: الإيميل والـVPN والتطبيقات والأجهزة والباسوردات المشتركة، تتقفل آخر يوم."] }
    ] },
    { k: ["Email security", "أمان الإيميل"], w: 10, q: [
      { t: ["Which email service does the company use?", "الشركة بتستخدم أنهي خدمة إيميل؟"],
        o: [[["Business email on the company domain (Microsoft 365, Google Workspace, Zoho...)", "إيميل شركات على دومين الشركة (Microsoft 365 أو Google Workspace أو Zoho...)"], 100], [["Company domain on basic hosting", "دومين الشركة على استضافة عادية"], 60], [["Personal Gmail / Yahoo for work", "Gmail أو Yahoo شخصي في الشغل"], 0]],
        r: ["Use business email on the company domain with admin control over accounts.", "استخدم إيميل شركات على دومين الشركة بتحكم إداري في الحسابات."] },
      { t: ["Are SPF, DKIM and DMARC set up for the domain?", "إعدادات SPF و DKIM و DMARC متظبطة للدومين؟"],
        o: [[["All three, DMARC enforced", "التلاتة ومفعّل DMARC"], 100], [["Some of them", "بعضها"], 50], [["No / don't know", "لا أو مش عارف"], 0]],
        r: ["Publish SPF, DKIM and DMARC so nobody can send mail pretending to be your domain, and so your mail reaches inboxes.", "فعّل SPF و DKIM و DMARC عشان محدش ينتحل دومين الشركة وعشان إيميلاتك توصل الـInbox."] }
    ] },
    { k: ["Data protection and privacy", "حماية البيانات والخصوصية"], w: 10, q: [
      { t: ["Is access to shared folders and sensitive data limited by role?", "الوصول للفولدرات والبيانات الحساسة محدود بحسب الوظيفة؟"],
        o: [[["Yes, by group, reviewed regularly", "أيوه، بمجموعات وبيتراجع"], 100], [["Partly", "جزئيًا"], 50], [["Everyone can open everything", "الكل يقدر يفتح كل حاجة"], 0]],
        r: ["Give access by role and review it every 6 months, especially HR, finance and customer data.", "اعمل صلاحيات بحسب الوظيفة وراجعها كل 6 شهور، خصوصًا الموارد البشرية والحسابات وبيانات العملاء."] },
      { t: ["Are laptops and removable drives encrypted?", "اللابتوبات والفلاشات متشفّرة (BitLocker مثلًا)؟"],
        o: [[["Yes, enforced", "أيوه ومفعّل"], 100], [["Some devices", "بعض الأجهزة"], 40], [["No", "لا"], 0], [["No laptops / removable drives", "مفيش لابتوبات أو فلاشات"], "na"]],
        r: ["Enable disk encryption (BitLocker) so a lost laptop does not mean lost data.", "فعّل تشفير الهارد (BitLocker) عشان ضياع لابتوب مايبقاش ضياع بيانات."] }
    ] },
    { k: ["IT operations, monitoring and support", "العمليات والمراقبة والدعم الفني"], w: 8, q: [
      { t: ["Who handles IT problems, and is there an agreed response time?", "مين بيحل مشاكل الـIT وفي زمن رد متفق عليه؟"],
        o: [[["A team or provider under a written agreement", "فريق أو شركة باتفاق مكتوب"], 100], [["An employee or technician when needed", "موظف أو فني عند الحاجة"], 50], [["Nobody specific", "مفيش حد محدد"], 0]],
        r: ["Define who owns IT support and an agreed response time, in writing.", "حدد مين مسؤول عن الدعم وزمن الرد، بشكل مكتوب."] },
      { t: ["Is the network monitored (switches, firewall, servers, UPS)?", "في مراقبة للشبكة (السويتشات والفايروول والسيرفرات والـUPS)؟"],
        o: [[["Yes, with alerts", "أيوه بتنبيهات"], 100], [["We check manually", "بنفحص يدوي"], 40], [["No", "لا"], 0]],
        r: ["Add basic monitoring with alerts so you hear about a failing disk, link or UPS before users do.", "ركّب مراقبة أساسية بتنبيهات عشان تعرف بعطل هارد أو لينك أو UPS قبل المستخدمين."] }
    ] },
    { k: ["Physical security and CCTV", "الأمان الفعلي والكاميرات"], w: 6, q: [
      { t: ["Are the server/network room and cabinets locked, with limited access?", "غرفة السيرفر والشبكة والدواليب مقفولة وبدخول محدود؟"],
        o: [[["Locked, access limited and logged", "مقفولة والدخول محدود ومسجّل"], 100], [["Locked, anyone with a key", "مقفولة ومفتاحها مع ناس كتير"], 50], [["Open / shared space", "مفتوحة أو في مكان مشترك"], 0]],
        r: ["Lock the network cabinet or room and limit who holds keys.", "اقفل غرفة أو دولاب الشبكة وحدّد مين معاه المفتاح."] },
      { t: ["Does the company have CCTV that records, with footage kept 30+ days and the recorder secured (password changed, not exposed to the internet)?", "في كاميرات مراقبة بتسجّل، والتسجيل بيتحفظ 30 يوم أو أكتر، وجهاز التسجيل مأمّن (باسورد متغيّر ومش مفتوح على الإنترنت)؟"],
        o: [[["Yes, recording, 30+ days, recorder secured", "أيوه، بتسجّل 30 يوم أو أكتر والجهاز مأمّن"], 100], [["Recording, but short retention or default password", "بتسجّل بس مدة قصيرة أو باسورد افتراضي"], 40], [["Not recording / exposed / don't know", "مش بتسجّل أو مفتوحة أو مش عارف"], 0], [["No CCTV", "مفيش كاميرات"], "na", "skip"]],
        r: ["Make sure every camera records, keep footage at least 30 days, change default passwords and never expose the recorder to the internet.", "اتأكد إن كل الكاميرات بتسجّل، احتفظ بالتسجيل 30 يوم على الأقل، غيّر الباسوردات الافتراضية وماتفتحش الجهاز على الإنترنت."] }
    ] }
  ];


  var root = document.getElementById("rdx");
  if (!root) return;
  var ans = {}, idx = 0, lead = {}, result = null, autoBot = false;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function show(id) { ["rdx-intro", "rdx-quiz", "rdx-form", "rdx-result"].forEach(function (x) { document.getElementById(x).hidden = x !== id; }); window.scrollTo({ top: root.offsetTop - 20, behavior: "smooth" }); }

  // Visible question list, given the answers so far.
  function seq() {
    var list = [];
    PROFILE.forEach(function (q, i) { list.push({ key: "p" + i, q: q, area: T.prof }); });
    AREAS.forEach(function (a, ai) {
      var skipped = false;
      a.q.forEach(function (q, qi) {
        if (skipped) return;
        var key = "a" + ai + "_" + qi;
        list.push({ key: key, q: q, area: a.k[L] });
        var o = ans[key] != null ? q.o[ans[key]] : null;
        if (o && o[2] === "skip") skipped = true;
      });
    });
    return list;
  }

  function renderQ() {
    var s = seq(), it = s[idx], q = it.q, box = document.getElementById("rdx-quiz");
    var h = '<div class="rdx-progress"><div style="width:' + (idx / s.length * 100) + '%"></div></div>' +
      '<p class="rdx-count">' + esc(it.area) + ' · ' + T.q + " " + (idx + 1) + '</p><h3>' + esc(q.t[L]) + '</h3><div class="rdx-opts">';
    q.o.forEach(function (o, i) {
      h += '<label class="rdx-opt"><input type="radio" name="q" value="' + i + '"' + (ans[it.key] === i ? " checked" : "") + '><span>' + esc(o[0][L]) + '</span></label>';
    });
    var last = idx === s.length - 1;
    h += '</div><div class="rdx-nav">' + (idx > 0 ? '<button type="button" class="btn btn-outline-light" id="rdx-back">' + T.back + '</button>' : '<span></span>') +
      '<button type="button" class="btn btn-primary" id="rdx-next" ' + (ans[it.key] == null ? "disabled" : "") + '>' + T.next + '</button></div>';
    box.innerHTML = h;
    box.querySelectorAll("input").forEach(function (i) { i.addEventListener("change", function () {
      ans[it.key] = +i.value; document.getElementById("rdx-next").disabled = false;
      var n = seq(); if (idx === n.length - 1) document.getElementById("rdx-next").textContent = T.seeRes;
    }); });
    var nb = document.getElementById("rdx-next");
    if (last && ans[it.key] != null) nb.textContent = T.seeRes;
    nb.onclick = function () { var n = seq(); if (idx >= n.length - 1) show("rdx-form"); else { idx++; renderQ(); } };
    var b = document.getElementById("rdx-back"); if (b) b.onclick = function () { idx--; renderQ(); };
  }

  function info(id) {
    var found = null;
    PROFILE.concat(AREAS.reduce(function (a, x) { return a.concat(x.q); }, [])).forEach(function (q) { if (q.info === id) found = q; });
    if (!found) return null;
    var key = null;
    seq().forEach(function (it) { if (it.q === found) key = it.key; });
    return key != null && ans[key] != null ? found.o[ans[key]][0][L] : null;
  }

  function compute() {
    var areas = [], sumW = 0, sumE = 0;
    AREAS.forEach(function (a, ai) {
      var items = [], skipped = false, skipNa = false;
      a.q.forEach(function (q, qi) {
        var key = "a" + ai + "_" + qi, o = ans[key] != null ? q.o[ans[key]] : null;
        if (skipped) { if (!q.info) items.push({ q: q, pct: skipNa ? "na" : 0, hidden: true }); return; }
        if (q.info) return;
        items.push({ q: q, pct: o ? o[1] : 0, o: o });
        if (o && o[2] === "skip") { skipped = true; skipNa = o[1] === "na"; }
      });
      PROFILE.forEach(function (q, pi) { if (q.into === ai) { var o = ans["p" + pi] != null ? q.o[ans["p" + pi]] : null; items.push({ q: q, pct: o ? o[1] : 0, o: o }); } });
      var sc = items.filter(function (x) { return x.pct !== "na"; });
      var pct = sc.length ? sc.reduce(function (s, x) { return s + x.pct; }, 0) / sc.length : null;
      var finds = items.filter(function (x) { return x.pct !== "na" && x.pct < 100 && x.q.r && !x.hidden; });
      if (!finds.length) finds = items.filter(function (x) { return x.pct !== "na" && x.pct < 100 && x.q.r; }).slice(0, 1);
      areas.push({ k: a.k[L], w: a.w, pct: pct, finds: finds });
      if (pct != null) { sumW += a.w; sumE += a.w * pct / 100; }
    });
    var total = sumW ? Math.round(sumE / sumW * 100) : 0;
    var lv = T.levels.filter(function (l) { return total >= l[0]; })[0];
    return { total: total, areas: areas, label: lv[1], text: lv[2] };
  }

  function showResult() {
    result = compute();
    var cls = result.total >= 70 ? "ok" : result.total >= 40 ? "mid" : "bad";
    var now = new Date().toLocaleDateString(AR ? "ar-EG" : "en-GB", { year: "numeric", month: "long", day: "numeric" });
    var prof = [info("emp"), info("dom"), info("dev"), info("brand"), info("ep"), info("fw"), info("av"), info("bk")];
    var ph = "";
    prof.forEach(function (v, i) { if (v) ph += "<span><b>" + T.pr[i] + ":</b> " + esc(v) + "</span>"; });
    var h = '<div class="rdx-report" id="rdx-report">' +
      '<div class="rdx-print-head"><img src="' + (AR ? "/" : "") + 'img/mksync-logo.png" alt="MKsync Solutions"><div>' + T.prep + '</div></div>' +
      '<div class="rdx-meta"><div><b>' + T.prepFor + ":</b> " + esc(lead.company) + '</div><div><b>' + T.date + ":</b> " + now + '</div><div><b>' + T.sectorL + ":</b> " + esc(lead.sector) + '</div></div>' +
      (ph ? '<div class="rdx-prof"><div class="rdx-prof-t">' + T.profile + '</div>' + ph + '</div>' : "") +
      '<div class="rdx-score ' + cls + '"><div class="rdx-num">' + result.total + '<small>/100</small></div><div><h3>' + result.label + '</h3><p>' + result.text + '</p></div></div>' +
      '<table class="rdx-table"><thead><tr><th>' + T.area + '</th><th>' + T.score + '</th><th>' + T.findings + '</th></tr></thead><tbody>';
    result.areas.forEach(function (a) {
      var p = a.pct == null ? null : Math.round(a.pct), c = p == null ? "" : p >= 80 ? "g" : p >= 50 ? "y" : "r";
      h += '<tr><td>' + esc(a.k) + '</td><td class="sc ' + c + '">' + (p == null ? "–" : p + "%") + '</td><td>' +
        (a.finds.length ? "<ul>" + a.finds.map(function (f) { return "<li>" + esc(f.q.r[L]) + "</li>"; }).join("") + "</ul>" : T.allgood) + '</td></tr>';
    });
    var weakA = result.areas.filter(function (a) { return a.pct != null && a.pct < 60; }).sort(function (a, b) { return a.pct - b.pct; }).slice(0, 3);
    var weak = weakA.map(function (a) { return a.k; });
    var weakStr = (weak || []).join(AR ? "، " : ", ");
    var botMsg = T.botMsg.replace("{s}", result.total).replace("{sec}", lead.sector);
    botMsg = weakStr ? botMsg.replace("{weak}", weakStr) : botMsg.replace(/\s*—\s*(أضعف المحاور|weakest areas):\s*\{weak\}/, "");
    var botUrl = "https://wa.me/" + BOT + "?text=" + encodeURIComponent(botMsg);
    h += '</tbody></table><p class="rdx-note">' + T.note + '</p>' +
      '<div class="rdx-foot">MKsync Solutions · ' + T.contact + ": 01037773039 · mksync-eg.com</div></div>" +
      '<div class="rdx-bot"><div class="rdx-bot-copy"><div class="rdx-bot-t">' + T.botTitle + '</div><p>' + T.botLead + '</p></div>' +
      '<a class="btn btn-primary" id="rdx-wa" target="_blank" rel="noopener" href="' + botUrl + '">' + T.wa + '</a></div>' +
      '<div class="rdx-actions">' +
      '<a class="btn btn-outline-light" id="rdx-team" target="_blank" rel="noopener">' + T.waTeam + '</a>' +
      '<button class="btn btn-outline-light" id="rdx-badge" type="button">' + T.badge + '</button>' +
      '<a class="btn btn-outline-light" id="rdx-li" target="_blank" rel="noopener">' + T.li + '</a>' +
      '<a class="btn btn-outline-light" id="rdx-share" target="_blank" rel="noopener">' + T.share + '</a>' +
      '<a class="btn btn-outline-light" href="' + (AR ? "/ar/scoreboard" : "/scoreboard") + '">' + T.board + '</a>' +
      '<button class="btn btn-outline-light" id="rdx-pdf" type="button">' + T.pdf + '</button>' +
      '<button class="btn btn-outline-light" id="rdx-retry" type="button">' + T.retry + '</button></div>';
    document.getElementById("rdx-result").innerHTML = h;
    var extra = [info("fw") && ("Firewall: " + info("fw")), info("av") && ("AV: " + info("av")), info("bk") && ("Backup: " + info("bk"))].filter(Boolean).join(" | ");
    var m = T.msgHead + "\n" + T.msgCo + ": " + lead.company + "\n" + T.msgName + ": " + lead.name + "\n" + T.msgPh + ": " + lead.phone + "\n" + T.msgSec + ": " + lead.sector +
      "\n" + T.msgEmp + ": " + (info("emp") || "-") + "\n" + T.msgScore + ": " + result.total + "/100 (" + result.label + ")\n" + T.msgWeak + ": " + (weak.join("، ") || "-") +
      (extra ? "\n" + extra : "") + "\n[readiness-index" + (lead.stats ? ";stats-ok" : "") + "]";
    document.getElementById("rdx-team").href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(m);
    // Bot hand-off carries score and sector only; the named weaknesses stay on the page and in the team email.
    document.getElementById("rdx-li").href = "https://www.linkedin.com/feed/?shareActive=true&text=" + encodeURIComponent(T.liText.replace("{s}", result.total) + " https://www.mksync-eg.com" + (AR ? "/ar/it-readiness" : "/it-readiness"));
    document.getElementById("rdx-share").href = "https://wa.me/?text=" + encodeURIComponent(T.liText.replace("{s}", result.total) + " https://www.mksync-eg.com" + (AR ? "/ar/it-readiness" : "/it-readiness"));
    document.getElementById("rdx-badge").onclick = function () { makeBadge(); };
    document.getElementById("rdx-pdf").onclick = function () { window.print(); };
    document.getElementById("rdx-retry").onclick = function () { ans = {}; idx = 0; renderQ(); show("rdx-quiz"); };
    sendLead(prof, weak);
    storeStat();
    // Hand the visitor straight to the bot once per page load; the visible button is the fallback if the tab is blocked.
    if (!autoBot) { autoBot = true; try { window.open(botUrl, "_blank"); } catch (e) {} }
    show("rdx-result");
  }

  function storeStat() {
    if (!lead.stats) return;
    var si = T.sectors.indexOf(lead.sector);
    if (si < 0) return;
    try { fetch("/api/result", { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ sector: si, score: result.total, statsOk: true }) }); } catch (e) {}
  }

  function makeBadge() {
    var FF = AR ? '"Cairo","Segoe UI",Tahoma,Arial,sans-serif' : '"Saira","Inter","Segoe UI",Arial,sans-serif';
    var go = function () {
      var W = 1080, c = document.createElement("canvas"); c.width = W; c.height = W;
      var x = c.getContext("2d");
      x.fillStyle = "#0F1013"; x.fillRect(0, 0, W, W);
      x.fillStyle = "#17181C"; x.fillRect(60, 60, W - 120, W - 120);
      x.fillStyle = "#FFD42A"; x.fillRect(60, 60, W - 120, 10);
      x.textAlign = "center"; x.direction = AR ? "rtl" : "ltr";
      x.fillStyle = "#C7CCD8"; x.font = "600 46px " + FF; x.fillText(T.badgeLine, W / 2, 330);
      var cx = W / 2, cy = 560, r = 190, pct = result.total / 100;
      x.lineWidth = 34; x.lineCap = "round";
      x.strokeStyle = "#2A2C33"; x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.stroke();
      x.strokeStyle = "#FFD42A"; x.beginPath(); x.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(pct, 0.01)); x.stroke();
      x.direction = "ltr"; x.fillStyle = "#F4F5F7"; x.font = "700 150px Saira,Inter,Arial,sans-serif"; x.fillText(String(result.total), cx, cy + 40);
      x.fillStyle = "#C7CCD8"; x.font = "500 44px Saira,Inter,Arial,sans-serif"; x.fillText("/ 100", cx, cy + 100);
      x.direction = AR ? "rtl" : "ltr";
      x.fillStyle = "#FFD42A"; x.font = "700 70px " + FF; x.fillText(result.label, cx, 860);
      var logo = new Image();
      logo.onload = function () {
        var lw = 300, lh = lw * logo.naturalHeight / logo.naturalWidth;
        x.drawImage(logo, cx - lw / 2, 105, lw, lh);
        x.direction = "ltr"; x.fillStyle = "#C7CCD8"; x.font = "500 36px Saira,Inter,Arial,sans-serif"; x.fillText(T.badgeFoot, cx, 975);
        c.toBlob(function (b) {
          var a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "mksync-it-readiness-" + result.total + ".png";
          document.body.appendChild(a); a.click(); a.remove();
        }, "image/png");
      };
      logo.onerror = function () { x.direction = "ltr"; x.fillStyle = "#C7CCD8"; x.font = "500 36px Saira,Inter,Arial,sans-serif"; x.fillText(T.badgeFoot, cx, 975); };
      logo.src = "/img/mksync-logo.png";
    };
    if (document.fonts && document.fonts.load) { Promise.all([document.fonts.load("700 70px " + FF, result.label), document.fonts.load("700 150px Saira", "0123456789")]).then(go, go); } else { go(); }
  }

  var ENDPOINT = "https://script.google.com/macros/s/AKfycbwWHWdpTHQG0KXUw2gla1gb95dpA5117LVStRIY0gdspBqpAbyOltYmlntc1BOxViup/exec";
  var sentFor = null;
  function sendLead(prof, weak) {
    if (!ENDPOINT || sentFor === lead) return;
    sentFor = lead;
    var payload = {
      lang: AR ? "ar" : "en", page: location.href, name: lead.name, phone: lead.phone, company: lead.company, sector: lead.sector,
      statsOk: !!lead.stats, total: result.total, label: result.label,
      profile: prof.map(function (v, i) { return [T.pr[i], v || "-"]; }),
      weak: weak,
      areas: result.areas.map(function (a) { return { name: a.k, pct: a.pct == null ? null : Math.round(a.pct), finds: a.finds.map(function (f) { return f.q.r[L]; }) }; })
    };
    try { fetch(ENDPOINT, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) }); } catch (e) {}
  }

  function renderForm() {
    var f = document.getElementById("rdx-form");
    f.innerHTML = '<h3>' + T.formTitle + '</h3><p>' + T.formSub + '</p><form id="rdx-f" novalidate>' +
      '<label>' + T.name + '<input name="name" autocomplete="name" required></label>' +
      '<label>' + T.phone + '<input name="phone" type="tel" inputmode="tel" autocomplete="tel" required></label>' +
      '<label>' + T.company + '<input name="company" autocomplete="organization" required></label>' +
      '<label>' + T.sector + '<select name="sector" required><option value="">' + T.pick + '</option>' + T.sectors.map(function (s) { return "<option>" + s + "</option>"; }).join("") + '</select></label>' +
      '<label class="rdx-chk"><input type="checkbox" name="consent" required><span>' + T.consent + '</span></label>' +
      '<label class="rdx-chk"><input type="checkbox" name="stats"><span>' + T.consent2 + '</span></label>' +
      '<p class="rdx-err" id="rdx-err" hidden></p><button class="btn btn-primary" type="submit">' + T.show + '</button></form>';
    document.getElementById("rdx-f").addEventListener("submit", function (e) {
      e.preventDefault();
      var d = e.target, err = document.getElementById("rdx-err");
      var v = { name: d.name.value.trim(), phone: d.phone.value.trim(), company: d.company.value.trim(), sector: d.sector.value, stats: d.stats.checked };
      if (!v.name || !v.phone || !v.company || !v.sector || !d.consent.checked) { err.textContent = T.req; err.hidden = false; return; }
      if (v.phone.replace(/\D/g, "").length < 10) { err.textContent = T.badPhone; err.hidden = false; return; }
      lead = v; showResult();
    });
  }

  window.addEventListener("beforeprint", function () {
    var r = document.getElementById("rdx-report"); if (!r) return;
    var c = document.createElement("div"); c.id = "rdx-print-root"; c.appendChild(r.cloneNode(true));
    document.body.appendChild(c); document.body.classList.add("rdx-printing");
  });
  window.addEventListener("afterprint", function () {
    var c = document.getElementById("rdx-print-root"); if (c) c.remove(); document.body.classList.remove("rdx-printing");
  });

  document.getElementById("rdx-start").onclick = function () { idx = 0; renderQ(); show("rdx-quiz"); };
  renderForm();
})();

/* MKsync IT Readiness Index: runs fully in the browser. Nothing is sent anywhere
   unless the visitor taps the WhatsApp button. */
(function () {
  "use strict";
  var AR = document.documentElement.lang === "ar", L = AR ? 1 : 0;
  var WA = "201037773039";
  var T = AR ? {
    start: "ابدأ التقييم", q: "سؤال", of: "من", next: "التالي", back: "السابق", seeRes: "كمّل لبياناتك", prof: "نبذة عن الشركة",
    formTitle: "قبل ما نعرض النتيجة", formSub: "اكتب بياناتك عشان يتجهز تقرير باسم شركتك.",
    name: "الاسم", phone: "رقم الموبايل", company: "اسم الشركة", sector: "مجال الشركة",
    pick: "اختار المجال", consent: "أوافق إن بياناتي وإجاباتي وصلت لفريق MKsync عشان يتواصل معايا بخصوص نتيجة التقييم.",
    consent2: "أوافق إن إجابات شركتي تدخل في إحصائيات مجمّعة من غير اسم ولا بيانات تعريف.",
    show: "اعرض النتيجة", req: "من فضلك اكمل الاسم ورقم الموبايل واسم الشركة والمجال، ووافق على التواصل.",
    badPhone: "رقم الموبايل غير صحيح.",
    wa: "ابعت النتيجة لفريق MKsync على واتساب", pdf: "حمّل التقرير PDF", retry: "ابدأ من الأول",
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
    wa: "Send the result to the MKsync team on WhatsApp", pdf: "Download the PDF report", retry: "Start again",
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
    { t: ["What are the main user devices?", "أغلب أجهزة المستخدمين إيه؟"], info: "dev",
      o: [[["Mostly desktops", "أغلبها ديسكتوب"], null], [["Mostly laptops", "أغلبها لابتوب"], null], [["A mix of both", "خليط من الاتنين"], null]] },
    { t: ["Which brand are most of the devices?", "أغلب الأجهزة ماركتها إيه؟"], info: "brand",
      o: [[["Dell", "Dell"], null], [["HP", "HP"], null], [["Lenovo", "Lenovo"], null], [["Mixed brands / assembled", "ماركات مختلفة أو تجميع"], null], [["Other / not sure", "تانية أو مش عارف"], null]] },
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
      { t: ["Which brand is it?", "ماركة الفايروول إيه؟"], info: "fw",
        o: [[["Fortinet", "Fortinet"], null], [["Sophos", "Sophos"], null], [["Cisco / Meraki", "Cisco / Meraki"], null], [["Palo Alto", "Palo Alto"], null], [["SonicWall", "SonicWall"], null], [["MikroTik", "MikroTik"], null], [["Other", "تانية"], null], [["Don't know", "مش عارف"], null]] },
      { t: ["Is its security subscription / license active?", "اشتراك الحماية (الترخيص) بتاعه ساري؟"],
        o: [[["Active, with a known expiry date", "ساري ومعروف تاريخ انتهائه"], 100], [["Not sure of the status", "مش متأكد من حالته"], 40], [["Expired or never bought", "منتهي أو ماتشتراش"], 0]],
        r: ["Without an active subscription the firewall loses its security updates (IPS, web filter, antivirus). Renew it and track the expiry date.", "من غير اشتراك ساري الفايروول بيفقد تحديثات الحماية (IPS وفلتر الويب والأنتي فايروس). جدّد الاشتراك وسجّل تاريخ الانتهاء."] },
      { t: ["How are firewall policies applied to employees?", "سياسات الفايروول بتتطبّق على الموظفين إزاي؟"],
        o: [[["Per user/group (identity-based), with web and application filtering", "بحسب المستخدم أو المجموعة مع فلترة للمواقع والتطبيقات"], 100], [["By IP address, one policy for everyone", "بحسب الـIP وسياسة واحدة للكل"], 50], [["Mostly allow-all", "أغلبها مسموح للكل"], 0]],
        r: ["Apply policies per user group (identity-based) with web and application control instead of one rule for everybody.", "طبّق السياسات على مجموعات المستخدمين مع تحكم في المواقع والتطبيقات بدل قاعدة واحدة للكل."] },
      { t: ["Is the firewall firmware kept updated and tested?", "نظام تشغيل الفايروول (الفيرموير) بيتحدّث ويتجرّب؟"],
        o: [[["Updated within the last 6 months, tested before rollout", "اتحدّث في آخر 6 شهور وبيتجرّب قبل التطبيق"], 100], [["Updated, but rarely or not tested", "بيتحدّث نادرًا أو من غير تجربة"], 50], [["Never updated / don't know", "عمره ما اتحدّث أو مش عارف"], 0]],
        r: ["Firewall firmware has security fixes. Schedule updates, test them in a maintenance window and keep a configuration backup first.", "تحديثات الفيرموير فيها إصلاحات أمنية. حدد موعد ثابت، وجرّب في وقت صيانة، وخد نسخة من الإعدادات قبل التحديث."] }
    ] },
    { k: ["Endpoint protection (antivirus)", "الحماية من الفيروسات (أنتي فايروس)"], w: 10, q: [
      { t: ["Is there antivirus / endpoint protection on the computers and servers?", "في أنتي فايروس أو حماية على الأجهزة والسيرفرات؟"],
        o: [[["Yes, on all devices", "أيوه، على كل الأجهزة"], 100], [["Only on some devices", "على بعض الأجهزة بس"], 50], [["Only free built-in tools, or none", "الأدوات المجانية الأساسية بس أو مفيش"], 0, "skip"]],
        r: ["Cover every device, servers included, with one business endpoint product.", "غطّي كل الأجهزة بما فيها السيرفرات بمنتج حماية واحد للشركات."] },
      { t: ["Which endpoint product is it?", "إيه منتج الحماية؟"], info: "av",
        o: [[["Kaspersky", "Kaspersky"], null], [["Sophos", "Sophos"], null], [["ESET", "ESET"], null], [["Bitdefender", "Bitdefender"], null], [["Microsoft Defender for Business / Endpoint", "Microsoft Defender for Business أو Endpoint"], null], [["Other", "تاني"], null], [["Not sure", "مش عارف"], null]] },
      { t: ["Is the license active and paid?", "الترخيص ساري ومدفوع؟"],
        o: [[["Active, expiry date tracked", "ساري وتاريخ الانتهاء معروف"], 100], [["Not sure", "مش متأكد"], 40], [["Expired or cracked", "منتهي أو غير أصلي"], 0]],
        r: ["An expired or cracked license gives no real protection. Renew a genuine business license.", "الترخيص المنتهي أو غير الأصلي مش بيحمي فعلًا. جدّد ترخيص أصلي للشركات."] },
      { t: ["Which systems does it cover?", "بيغطي أنهي أنظمة؟"],
        o: [[["Workstations, servers and mobile devices", "الأجهزة والسيرفرات والموبايلات"], 100], [["Workstations and servers", "الأجهزة والسيرفرات"], 70], [["Workstations only", "الأجهزة بس"], 40]],
        r: ["Servers and mobile devices need the same protection as workstations.", "السيرفرات والموبايلات محتاجة نفس حماية الأجهزة."] },
      { t: ["Are definitions and agents updated, and managed from one console?", "التعريفات والبرنامج متحدّثين ومُدارين من لوحة واحدة؟"],
        o: [[["Yes, central console, alerts reviewed", "أيوه، لوحة مركزية والتنبيهات بتتراجع"], 100], [["Updating automatically, no central view", "بيتحدّث تلقائي بس من غير متابعة مركزية"], 50], [["Not updated / don't know", "مش بيتحدّث أو مش عارف"], 0]],
        r: ["Use a central console so you see devices that are outdated, unprotected or infected.", "استخدم لوحة تحكم مركزية عشان تشوف الأجهزة القديمة أو غير المحمية أو المصابة."] }
    ] },
    { k: ["Windows and software licensing", "ويندوز والتراخيص"], w: 12, q: [
      { t: ["Are Windows, Office and server licenses genuine?", "تراخيص ويندوز وأوفيس والسيرفرات أصلية؟"],
        o: [[["All genuine (volume, OEM or subscription)", "كلها أصلية (Volume أو OEM أو اشتراك)"], 100], [["Mostly genuine, some unsure", "أغلبها أصلي وفي ناس مش متأكد منها"], 40], [["Many unlicensed / activators", "كتير غير مرخص أو بتفعيل خارجي"], 0]],
        r: ["Unlicensed software is a legal and security risk and gets no trusted updates. Audit and license it.", "البرامج غير المرخصة خطر قانوني وأمني. اعمل جرد ورخّصها."] },
      { t: ["Do you keep a license inventory with renewal dates?", "عندكم سجل بالتراخيص ومواعيد التجديد؟"],
        o: [[["Yes, maintained", "أيوه ومتحدّث"], 100], [["Partly", "جزئيًا"], 50], [["No", "لا"], 0]],
        r: ["Keep a simple register: product, quantity, owner, expiry date.", "اعمل سجل بسيط: المنتج والعدد والمسؤول وتاريخ الانتهاء."] },
      { t: ["Are Windows updates applied regularly?", "تحديثات ويندوز بتتطبّق بانتظام؟"],
        o: [[["Managed: scheduled, tested on a pilot group first", "منظمة: بجدول وبتتجرّب على مجموعة صغيرة الأول"], 100], [["Automatic or manual, not tested", "تلقائي أو يدوي من غير تجربة"], 60], [["Rarely / not managed", "نادرًا أو من غير إدارة"], 0]],
        r: ["Use a fixed monthly patch cycle, test on a pilot group, then roll out to everyone.", "اعمل دورة تحديث شهرية ثابتة، جرّب على مجموعة صغيرة وبعدها عمّم."] },
      { t: ["Any devices running unsupported systems (Windows 7/8, Server 2008/2012)?", "في أجهزة على أنظمة منتهية الدعم (Windows 7/8 أو Server 2008/2012)؟"],
        o: [[["None", "لا"], 100], [["A few, isolated or planned for replacement", "كام جهاز ومعزولين أو مخطط استبدالهم"], 40], [["Yes, in normal use", "أيوه وبتشتغل عادي"], 0]],
        r: ["Replace or upgrade unsupported systems, or isolate them from the main network until you do.", "استبدل أو رقّي الأنظمة المنتهية الدعم، أو اعزلها عن الشبكة لحد ما يتم ده."] }
    ] },
    { k: ["Backup and recovery", "الباك أب والاسترجاع"], w: 16, q: [
      { t: ["Do you back up company data?", "بتعملوا باك أب لبيانات الشركة؟"],
        o: [[["Yes, automatically", "أيوه، تلقائي"], 100], [["Yes, manually or occasionally", "أيوه، يدوي أو أحيانًا"], 40], [["No", "لا"], 0, "skip"]],
        r: ["Automate backups on a fixed schedule. Manual backups get forgotten.", "خلّي الباك أب تلقائي بجدول ثابت. اليدوي بيتنسي."] },
      { t: ["Which backup solution is used?", "حل الباك أب المستخدم إيه؟"], info: "bk",
        o: [[["Veeam", "Veeam"], null], [["Acronis", "Acronis"], null], [["Windows Server Backup / built-in", "Windows Server Backup أو أداة مدمجة"], null], [["NAS built-in tool", "برنامج الـNAS"], null], [["Cloud backup service (Microsoft, Google, other)", "خدمة باك أب كلاود"], null], [["Other / copy files by hand", "تاني أو نسخ ملفات يدوي"], null]] },
      { t: ["What is covered?", "إيه اللي بيتعمله باك أب؟"],
        o: [[["Servers, file shares, databases and key PCs", "السيرفرات والملفات وقواعد البيانات والأجهزة المهمة"], 100], [["Only some folders or one server", "فولدرات معينة أو سيرفر واحد"], 50], [["Not sure what is covered", "مش عارف إيه المغطى"], 0]],
        r: ["List the critical systems and data and confirm each one is in the backup job.", "اعمل قائمة بالأنظمة والبيانات المهمة وتأكد إن كل واحد جوه الباك أب."] },
      { t: ["Is there a copy outside the office (cloud or offsite, ideally not deletable)?", "في نسخة خارج مقر الشركة (كلاود أو موقع تاني)؟"],
        o: [[["Yes, offsite or cloud copy", "أيوه، نسخة خارجية أو كلاود"], 100], [["A second disk in the same office", "هارد تاني في نفس المكتب"], 40], [["No", "لا"], 0]],
        r: ["Follow 3-2-1: three copies, two media types, one offsite. A copy in the same room is lost in a fire, theft or ransomware.", "اتبع قاعدة 3-2-1: ثلاث نسخ، نوعين تخزين، واحدة بره. النسخة في نفس المكتب بتضيع مع الحريق أو السرقة أو الفدية."] },
      { t: ["When did you last test a restore?", "آخر مرة جرّبتوا الاسترجاع (Restore) كانت إمتى؟"],
        o: [[["Within the last 6 months", "في آخر 6 شهور"], 100], [["Over a year ago", "من أكتر من سنة"], 30], [["Never", "عمرنا ما جرّبنا"], 0]],
        r: ["A backup that was never restored is unproven. Test a restore at least every 6 months and note the time it took.", "الباك أب اللي عمره ما اتجرّب مش مضمون. جرّب الاسترجاع كل 6 شهور على الأقل وسجّل الوقت."] }
      ,{ t: ["Are recovery targets defined (how long can the business be down, how much data can be lost)?", "في أهداف استرجاع محددة (أقصى مدة توقف وأقصى بيانات ممكن تضيع)؟"],
        o: [[["Defined and matched to the backup design", "محددة ومتوافقة مع تصميم الباك أب"], 100], [["Informal idea only", "فكرة عامة بس"], 40], [["Never discussed", "عمرنا ما ناقشنا"], 0]],
        r: ["Agree how long each system may be down (RTO) and how much data may be lost (RPO), then design the backup to meet it.", "حدد أقصى مدة توقف لكل نظام (RTO) وأقصى بيانات ممكن تضيع (RPO) وصمّم الباك أب على أساسها."] }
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
        r: ["Use an offboarding checklist: email, VPN, cloud apps, devices and shared passwords, closed on the last day.", "استخدم قائمة خروج موظف: الإيميل والـVPN والتطبيقات والأجهزة والباسوردات المشتركة، تتقفل آخر يوم."] },
      { t: ["Is there a password policy (length, no reuse, a password manager)?", "في سياسة باسورد (طول ومنع التكرار ومدير باسوردات)؟"],
        o: [[["Yes, enforced", "أيوه ومفعّلة"], 100], [["Guidance only, not enforced", "توجيه بس من غير إلزام"], 40], [["No", "لا"], 0]],
        r: ["Enforce a minimum length and no reuse, and give staff a password manager.", "فعّل حد أدنى للطول ومنع التكرار، وادي الموظفين مدير باسوردات."] }
    ] },
    { k: ["Email security", "أمان الإيميل"], w: 10, q: [
      { t: ["Which email service does the company use?", "الشركة بتستخدم أنهي خدمة إيميل؟"],
        o: [[["Business email on the company domain (Microsoft 365, Google Workspace, Zoho...)", "إيميل شركات على دومين الشركة (Microsoft 365 أو Google Workspace أو Zoho...)"], 100], [["Company domain on basic hosting", "دومين الشركة على استضافة عادية"], 60], [["Personal Gmail / Yahoo for work", "Gmail أو Yahoo شخصي في الشغل"], 0]],
        r: ["Use business email on the company domain with admin control over accounts.", "استخدم إيميل شركات على دومين الشركة بتحكم إداري في الحسابات."] },
      { t: ["Is there spam and phishing filtering (including attachment and link scanning)?", "في فلترة للسبام والتصيّد (وفحص المرفقات واللينكات)؟"],
        o: [[["Yes, advanced filtering", "أيوه، فلترة متقدمة"], 100], [["Only the default provider filter", "فلتر الخدمة الأساسي بس"], 50], [["No / not sure", "لا أو مش عارف"], 0]],
        r: ["Turn on advanced phishing and attachment protection (Defender for Office 365 or equivalent).", "فعّل حماية التصيّد والمرفقات المتقدمة (Defender for Office 365 أو مثيلها)."] },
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
        r: ["Enable disk encryption (BitLocker) so a lost laptop does not mean lost data.", "فعّل تشفير الهارد (BitLocker) عشان ضياع لابتوب مايبقاش ضياع بيانات."] },
      { t: ["Is there a written data/incident policy and staff awareness training?", "في سياسة بيانات وخطة طوارئ مكتوبة وتدريب للموظفين؟"],
        o: [[["Both, reviewed this year", "الاتنين ومتراجعين السنة دي"], 100], [["One of them", "واحد منهم"], 50], [["Neither", "ولا واحد"], 0]],
        r: ["Write a one-page incident plan (who calls whom, how work is restored) and train staff on phishing.", "اكتب خطة طوارئ في صفحة (مين يتصل بمين وإزاي نرجّع الشغل) ودرّب الموظفين على التصيّد."] }
    ] },
    { k: ["IT operations, monitoring and support", "العمليات والمراقبة والدعم الفني"], w: 8, q: [
      { t: ["Who handles IT problems, and is there an agreed response time?", "مين بيحل مشاكل الـIT وفي زمن رد متفق عليه؟"],
        o: [[["A team or provider under a written agreement", "فريق أو شركة باتفاق مكتوب"], 100], [["An employee or technician when needed", "موظف أو فني عند الحاجة"], 50], [["Nobody specific", "مفيش حد محدد"], 0]],
        r: ["Define who owns IT support and an agreed response time, in writing.", "حدد مين مسؤول عن الدعم وزمن الرد، بشكل مكتوب."] },
      { t: ["Is the network documented (diagram, IP plan, cabling labels, device list)?", "الشبكة موثّقة (رسم وخطة IP وترقيم الكابلات وقائمة الأجهزة)؟"],
        o: [[["Yes, up to date", "أيوه ومتحدّثة"], 100], [["Partly or outdated", "جزئيًا أو قديمة"], 50], [["No", "لا"], 0]],
        r: ["Document the network: topology, IP/VLAN plan, labeled patch panels and a device list with firmware versions.", "وثّق الشبكة: الطوبولوجي وخطة الـIP والـVLAN وترقيم الباتش بانل وقائمة الأجهزة بإصداراتها."] },
      { t: ["Is the network monitored (switches, firewall, servers, UPS)?", "في مراقبة للشبكة (السويتشات والفايروول والسيرفرات والـUPS)؟"],
        o: [[["Yes, with alerts", "أيوه بتنبيهات"], 100], [["We check manually", "بنفحص يدوي"], 40], [["No", "لا"], 0]],
        r: ["Add basic monitoring with alerts so you hear about a failing disk, link or UPS before users do.", "ركّب مراقبة أساسية بتنبيهات عشان تعرف بعطل هارد أو لينك أو UPS قبل المستخدمين."] }
      ,{ t: ["Are security logs (firewall, directory, email) retained and reviewed?", "سجلات الأمان (الفايروول والدليل والإيميل) بتتحفظ وبتتراجع؟"],
        o: [[["Retained 90+ days and reviewed or alerted", "محفوظة 90 يوم أو أكتر وبتتراجع أو بتنبّه"], 100], [["Retained, but nobody reviews them", "محفوظة بس محدش بيراجعها"], 40], [["No / not sure", "لا أو مش عارف"], 0]],
        r: ["Keep firewall, sign-in and email logs for at least 90 days and review alerts, so an incident can be investigated.", "احتفظ بسجلات الفايروول وتسجيل الدخول والإيميل 90 يوم على الأقل وراجع التنبيهات عشان أي حادثة تتحقق."] }
    ] },
    { k: ["Physical security and CCTV", "الأمان الفعلي والكاميرات"], w: 6, q: [
      { t: ["Are the server/network room and cabinets locked, with limited access?", "غرفة السيرفر والشبكة والدواليب مقفولة وبدخول محدود؟"],
        o: [[["Locked, access limited and logged", "مقفولة والدخول محدود ومسجّل"], 100], [["Locked, anyone with a key", "مقفولة ومفتاحها مع ناس كتير"], 50], [["Open / shared space", "مفتوحة أو في مكان مشترك"], 0]],
        r: ["Lock the network cabinet or room and limit who holds keys.", "اقفل غرفة أو دولاب الشبكة وحدّد مين معاه المفتاح."] },
      { t: ["Does the company have CCTV?", "الشركة فيها كاميرات مراقبة؟"],
        o: [[["Yes, recording", "أيوه وبتسجّل"], 100], [["Yes, but not recording or not working", "أيوه بس مش بتسجّل أو متعطلة"], 20], [["No CCTV", "مفيش كاميرات"], "na", "skip"]],
        r: ["Make sure every camera records and check it regularly.", "اتأكد إن كل الكاميرات بتسجّل وراجعها بانتظام."] },
      { t: ["How long is footage kept, and is the recorder password changed and kept off the open internet?", "التسجيل بيتحفظ قد إيه، وباسورد الجهاز متغيّر ومش مفتوح على الإنترنت؟"],
        o: [[["30+ days, strong password, not exposed", "30 يوم أو أكتر وباسورد قوي ومش مفتوح"], 100], [["Short retention or default password", "مدة قصيرة أو باسورد افتراضي"], 40], [["Exposed to the internet / don't know", "مفتوح على الإنترنت أو مش عارف"], 0]],
        r: ["Change default passwords, keep recordings for at least 30 days, and never expose the recorder directly to the internet.", "غيّر الباسوردات الافتراضية، احتفظ بالتسجيل 30 يوم على الأقل، وماتفتحش الجهاز مباشرة على الإنترنت."] }
    ] }
  ];

  var root = document.getElementById("rdx");
  if (!root) return;
  var ans = {}, idx = 0, lead = {}, result = null;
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
    h += '</tbody></table><p class="rdx-note">' + T.note + '</p>' +
      '<div class="rdx-foot">MKsync Solutions · ' + T.contact + ": 01037773039 · mksync-eg.com</div></div>" +
      '<div class="rdx-actions"><a class="btn btn-primary" id="rdx-wa" target="_blank" rel="noopener">' + T.wa + '</a>' +
      '<button class="btn btn-outline-light" id="rdx-pdf" type="button">' + T.pdf + '</button>' +
      '<button class="btn btn-outline-light" id="rdx-retry" type="button">' + T.retry + '</button></div>';
    document.getElementById("rdx-result").innerHTML = h;
    var weak = result.areas.filter(function (a) { return a.pct != null && a.pct < 60; }).sort(function (a, b) { return a.pct - b.pct; }).slice(0, 3).map(function (a) { return a.k; });
    var extra = [info("fw") && ("Firewall: " + info("fw")), info("av") && ("AV: " + info("av")), info("bk") && ("Backup: " + info("bk"))].filter(Boolean).join(" | ");
    var m = T.msgHead + "\n" + T.msgCo + ": " + lead.company + "\n" + T.msgName + ": " + lead.name + "\n" + T.msgPh + ": " + lead.phone + "\n" + T.msgSec + ": " + lead.sector +
      "\n" + T.msgEmp + ": " + (info("emp") || "-") + "\n" + T.msgScore + ": " + result.total + "/100 (" + result.label + ")\n" + T.msgWeak + ": " + (weak.join("، ") || "-") +
      (extra ? "\n" + extra : "") + "\n[readiness-index" + (lead.stats ? ";stats-ok" : "") + "]";
    document.getElementById("rdx-wa").href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(m);
    document.getElementById("rdx-pdf").onclick = function () { window.print(); };
    document.getElementById("rdx-retry").onclick = function () { ans = {}; idx = 0; renderQ(); show("rdx-quiz"); };
    sendLead(prof, weak);
    show("rdx-result");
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

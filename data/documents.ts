export type Phase = "context" | "identify" | "assess" | "treat" | "govern" | "operate" | "method";
export type Lang = "en" | "ar";

export interface DocumentVersion {
  version: string;
  date: string;
  note: { en: string; ar: string };
  /** Languages this version exists in. Defaults to both. */
  langs?: Lang[];
}

export interface CaseDocument {
  id: string;
  phase: Phase;
  title: { en: string; ar: string };
  format?: "pdf" | "xlsx";
  /** File name stem when it differs from the ID (an annex shown beside its report). */
  fileId?: string;
  planned?: boolean;
  /** Newest first. A version of "1.0" or higher is treated as final. */
  versions: DocumentVersion[];
}

export const phases: Phase[] = ["context", "identify", "assess", "treat", "govern", "operate", "method"];

const first = { en: "First draft", ar: "المسودة الأولى" };
const catastrophic = { en: "Top risk level renamed \"Catastrophic\"", ar: "تسمية أعلى مستوى للمخاطر «كارثي»" };

export const documents: CaseDocument[] = [
  {
    id: "QIS-PRF-001", phase: "context",
    title: { en: "Company Profile and Program Scope", ar: "ملف الشركة ونطاق البرنامج" },
    versions: [
      { version: "0.10", date: "2026-12-27", note: { en: "Services and systems corrected (Client D maintained, Client C hosted only); NCA's penalties table added", ar: "تصحيح الخدمات والأنظمة (صيانة نظام العميل د، واستضافة نظام العميل ج فقط)، وإضافة جدول عقوبات الهيئة" } },
      { version: "0.9", date: "2026-12-15", langs: ["ar"], note: { en: "Arabic: client systems and downtime tolerance, technicians, synced admin accounts, data standards for client data", ar: "أنظمة العملاء وتحمّلها للتوقف، والفنيون، والحسابات الإدارية المتزامنة، ومعايير إدارة البيانات لبيانات العملاء" } },
      { version: "0.8", date: "2026-12-15", langs: ["en"], note: { en: "Client systems and downtime tolerance, technicians, synced admin accounts, data standards for client data", ar: "الإنجليزية: أنظمة العملاء وتحمّلها للتوقف، والفنيون، والحسابات الإدارية المتزامنة" } },
      { version: "0.8", date: "2026-11-23", langs: ["ar"], note: { en: "Arabic: security baseline as found, with its four root causes", ar: "إضافة خط الأساس الأمني كما وُجد، وأسبابه الجذرية الأربعة" } },
      { version: "0.7", date: "2026-11-23", langs: ["en"], note: { en: "Security baseline as found, with its four root causes", ar: "الإنجليزية: إضافة خط الأساس الأمني وأسبابه الجذرية الأربعة" } },
      { version: "0.7", date: "2026-11-22", langs: ["ar"], note: { en: "Arabic: Category B of NCA private-sector controls (NCNICC-1:2025) as legal floor, ECC as target", ar: "تحديد الفئة (ب) من ضوابط الهيئة لجهات القطاع الخاص حداً أدنى نظامياً، والضوابط الأساسية هدفاً" } },
      { version: "0.6", date: "2026-11-22", langs: ["en"], note: { en: "Category B of NCA private-sector controls (NCNICC-1:2025) as legal floor, ECC as target", ar: "الإنجليزية: تحديد الفئة (ب) من ضوابط الهيئة لجهات القطاع الخاص" } },
      { version: "0.6", date: "2026-11-21", langs: ["ar"], note: { en: "Arabic: regulatory currency check; NCA private-sector controls (NCNICC-1:2025) added", ar: "مراجعة حداثة المراجع التنظيمية، وإضافة ضوابط الهيئة لجهات القطاع الخاص (NCNICC-1:2025)" } },
      { version: "0.5", date: "2026-11-21", langs: ["en"], note: { en: "Regulatory currency check; NCA private-sector controls (NCNICC-1:2025) added", ar: "الإنجليزية: مراجعة حداثة المراجع التنظيمية، وإضافة ضوابط الهيئة لجهات القطاع الخاص" } },
      { version: "0.5", date: "2026-11-15", langs: ["ar"], note: { en: "Arabic: scope set as a shared base plus client layers, in two phases", ar: "تحديد النطاق قاعدةً مشتركة تُضاف إليها طبقات العملاء على مرحلتين" } },
      { version: "0.4", date: "2026-11-15", note: { en: "Scope set as a shared base plus client layers, delivered in two phases", ar: "اعتماد الأرقام الهندية وترتيب أرقام الضوابط المتبع لدى الهيئة" } },
      { version: "0.3", date: "2026-11-10", note: { en: "New visual identity, classification and sharing markings", ar: "الهوية البصرية الجديدة، ووسوم التصنيف وإشارة المشاركة" } },
      { version: "0.2", date: "2026-11-04", note: { en: "Open items resolved; contractors and the Jeddah office added", ar: "حسم البنود المفتوحة، وإضافة المتعاقدين ومكتب جدة" } },
    ],
  },
  {
    id: "QIS-AST-001", phase: "identify", format: "xlsx",
    title: { en: "Asset Register", ar: "سجل الأصول" },
    versions: [
      { version: "0.3", date: "2026-12-27", note: { en: "User count, repositories and the Wi-Fi risk link corrected; no rating changed", ar: "تصحيح عدد المستخدمين ونطاق المستودعات وربط خطر الشبكة اللاسلكية، دون تغيير أي تقييم" } },
      { version: "0.2", date: "2026-12-15", note: { en: "Restricted used for مقيد, as in NDMO's classification policy; Arabic sheets name clients with Arabic letters", ar: "تسمية «مقيد» بالإنجليزية Restricted كما في سياسة تصنيف البيانات، والعملاء بالحروف العربية" } },
      { version: "0.1", date: "2026-12-15", note: { en: "First register: 37 assets rated for confidentiality, integrity and availability, with classification, criticality and dependencies", ar: "أول سجل: 37 أصلاً مقيَّمة في السرية والسلامة والتوافر، مع التصنيف والأهمية والاعتماديات" } },
    ],
  },
  {
    id: "QIS-RMM-001", phase: "assess",
    title: { en: "Risk Management Methodology", ar: "منهجية إدارة المخاطر" },
    versions: [
      { version: "0.8", date: "2026-12-30", note: { en: "Likelihood scale corrected, five-year likelihood added, and a rule for reporting to executives; no score changed", ar: "تصحيح مقياس الاحتمالية وإضافة الاحتمال خلال خمس سنوات، وقاعدة لعرضها على الإدارة التنفيذية، دون تغيير أي درجة" } },
      { version: "0.7", date: "2026-11-22", langs: ["ar"], note: { en: "Arabic: NCNICC-1:2025 added to references", ar: "إضافة ضوابط الهيئة لجهات القطاع الخاص إلى المراجع" } },
      { version: "0.6", date: "2026-11-22", langs: ["en"], note: { en: "NCNICC-1:2025 added to references", ar: "الإنجليزية: إضافة ضوابط الهيئة لجهات القطاع الخاص إلى المراجع" } },
      { version: "0.6", date: "2026-11-15", langs: ["ar"], note: { en: "Arabic: risk appetite set on the score scale", ar: "تحديد قابلية تحمّل المخاطر على مقياس الدرجة، مع مؤشرات المخاطر إنذاراً مبكراً" } },
      { version: "0.5", date: "2026-11-15", note: { en: "Risk appetite set on the score scale, with key risk indicators as early warnings", ar: "اعتماد الأرقام الهندية وترتيب أرقام الضوابط المتبع لدى الهيئة" } },
      { version: "0.4", date: "2026-11-10", note: { en: "Larger risk matrix scores for legibility", ar: "تكبير أرقام مصفوفة المخاطر لتحسين وضوحها" } },
      { version: "0.3", date: "2026-11-10", note: { en: "New visual identity, classification and sharing markings", ar: "الهوية البصرية الجديدة، ووسوم التصنيف وإشارة المشاركة" } },
    ],
  },
  {
    id: "QIS-RR-001", phase: "assess", format: "xlsx",
    title: { en: "Risk Register", ar: "سجل المخاطر" },
    versions: [
      { version: "0.12", date: "2026-12-30", note: { en: "R-01 dates split, with the CEO's temporary acceptance recorded; no score changed", ar: "تقسيم مواعيد R-01 وتسجيل القبول المؤقت من الرئيس التنفيذي، دون تغيير أي درجة" } },
      { version: "0.11", date: "2026-12-30", note: { en: "R-01 treatment strengthened: residual score 5, within the client data limit of 7", ar: "تقوية معالجة R-01: الدرجة المتبقية 5، ضمن حد بيانات العملاء وهو 7" } },
      { version: "0.10", date: "2026-12-27", note: { en: "R-10 uses the 3-2-1-1-0 backup standard; R-13 and R-14 cover Client D; no score changed", ar: "اعتماد قاعدة 3-2-1-1-0 في R-10، وشمول العميل (د) في R-13 وR-14، دون تغيير أي درجة" } },
      { version: "0.9", date: "2026-12-15", note: { en: "R-21 shared Wi-Fi added from the asset register; R-18 in treatment", ar: "إضافة الخطر R-21 (الشبكة اللاسلكية المشتركة) من سجل الأصول، والخطر R-18 قيد المعالجة" } },
      { version: "0.8", date: "2026-11-23", note: { en: "Risk owners given as roles, with a responsible unit column", ar: "تحديد مالك الخطر بالدور، وإضافة عمود الوحدة المسؤولة" } },
      { version: "0.7", date: "2026-11-22", note: { en: "NCNICC reference column (Category B) added", ar: "إضافة عمود مرجع ضوابط الهيئة لجهات القطاع الخاص (الفئة ب)" } },
      { version: "0.6", date: "2026-11-15", note: { en: "Supervisory committee named as in ECC-2:2024", ar: "توحيد تسمية اللجنة الإشرافية في النسخة الإنجليزية" } },
      { version: "0.5", date: "2026-11-14", note: { en: "Arabic read-me sheet added", ar: "إضافة ورقة «اقرأني» بالعربية" } },
      { version: "0.4", date: "2026-11-13", note: { en: "Arabic sheets: Arabic-Indic numerals and NCA control-number order", ar: "الأوراق العربية: الأرقام الهندية وترتيب أرقام الضوابط المتبع لدى الهيئة" } },
      { version: "0.3", date: "2026-11-10", note: { en: "New visual identity, classification and sharing markings", ar: "الهوية البصرية الجديدة، ووسوم التصنيف وإشارة المشاركة" } },
      { version: "0.1", date: "2026-11-04", note: { en: "First draft: 20 risks scored on the 5×5 matrix", ar: "المسودة الأولى: 20 خطراً مقيّمة بمصفوفة 5×5" } },
    ],
  },
  { id: "QIS-BIA-001", phase: "assess", planned: true, versions: [], title: { en: "Business Impact Analysis", ar: "تحليل الأثر على الأعمال" } },
  {
    id: "QIS-GAP-001", phase: "assess",
    title: { en: "Gap Assessment (ECC-2:2024 and NCNICC-1:2025)", ar: "تقييم الفجوات (الضوابط الأساسية وضوابط القطاع الخاص)" },
    versions: [
      { version: "0.6", date: "2026-12-30", langs: ["ar"], note: { en: "Arabic: five numbers rewritten in Arabic-Indic digits; no rating changed", ar: "كتابة خمسة أرقام بالأرقام الهندية، دون تغيير أي تقييم" } },
      { version: "0.5", date: "2026-12-27", note: { en: "Action for 2.15.3.5 corrected, evidence date stated, map and figures updated; no rating changed", ar: "تصحيح إجراء الضابط 2-15-3-5، وبيان تاريخ الأدلة، وتحديث الخريطة والأشكال، دون تغيير أي تقييم" } },
      { version: "0.4", date: "2026-12-15", note: { en: "Backup action adopts the 3-2-1-1-0 standard", ar: "إجراء النسخ الاحتياطي يعتمد قاعدة 3-2-1-1-0" } },
      { version: "0.3", date: "2026-11-23", note: { en: "Ratings based on the security baseline in the company profile; no assumptions left", ar: "بناء التقييمات على خط الأساس الأمني في ملف الشركة، دون افتراضات متبقية" } },
      { version: "0.2", date: "2026-11-23", note: { en: "Owners given as roles, with the responsible unit for each action", ar: "تحديد المالك بالدور مع الوحدة المسؤولة عن كل إجراء" } },
      { version: "0.1", date: "2026-11-23", note: { en: "First assessment of every ECC-2:2024 control and the NCNICC Category B controls: 21% and 26%", ar: "أول تقييم لجميع الضوابط الأساسية وضوابط القطاع الخاص للفئة (ب): 21% و26%" } },
    ],
  },
  {
    id: "QIS-GAP-001 · Annex", fileId: "QIS-GAP-001-Annex", phase: "assess", format: "xlsx",
    title: { en: "Gap Assessment annex: every control rated", ar: "ملحق تقييم الفجوات: تقييم كل ضابط" },
    versions: [
      { version: "0.5", date: "2026-12-27", note: { en: "Action for 2.15.3.5 corrected; no rating changed", ar: "تصحيح إجراء الضابط 2-15-3-5، دون تغيير أي تقييم" } },
      { version: "0.4", date: "2026-12-15", note: { en: "Backup action adopts the 3-2-1-1-0 standard", ar: "إجراء النسخ الاحتياطي يعتمد قاعدة 3-2-1-1-0" } },
      { version: "0.3", date: "2026-11-23", note: { en: "Assumptions sheet removed; every basis cites the profile's security baseline", ar: "حذف ورقة الافتراضات، وكل أساس يحيل إلى خط الأساس الأمني في ملف الشركة" } },
      { version: "0.2", date: "2026-11-23", note: { en: "Owner as role, plus a responsible unit column", ar: "المالك بالدور، وإضافة عمود الوحدة المسؤولة" } },
      { version: "0.1", date: "2026-11-23", note: { en: "175 items with basis, gap, action, owner, severity; NCNICC view; 43 assumptions to confirm", ar: "175 بنداً بالأساس والفجوة والإجراء والمالك والخطورة، وعرض ضوابط القطاع الخاص، و43 افتراضاً للتحقق" } },
    ],
  },
  { id: "QIS-RTP-001", phase: "treat", planned: true, versions: [], title: { en: "Risk Treatment Plan", ar: "خطة معالجة المخاطر" } },
  { id: "QIS-STD-001", phase: "govern", planned: true, versions: [], title: { en: "Technical Security Standards", ar: "المعايير التقنية للأمن السيبراني" } },
  {
    id: "QIS-CHR-001", phase: "govern",
    title: { en: "Cybersecurity Charter and Structure", ar: "ميثاق الأمن السيبراني وهيكله التنظيمي" },
    versions: [
      { version: "0.7", date: "2026-12-27", langs: ["en"], note: { en: "Organization charts redrawn; committee named 'supervisory' in the chart", ar: "الإنجليزية: إعادة رسم الهيكلين التنظيميين" } },
      { version: "0.7", date: "2026-11-23", langs: ["ar"], note: { en: "Arabic: ECC subdomain numbers checked against the official text", ar: "مطابقة أرقام المكوّنات الفرعية مع النص الرسمي" } },
      { version: "0.6", date: "2026-11-23", langs: ["en"], note: { en: "ECC subdomain numbers checked against the official text", ar: "الإنجليزية: مطابقة أرقام المكوّنات الفرعية مع النص الرسمي" } },
      { version: "0.6", date: "2026-11-22", langs: ["ar"], note: { en: "Arabic: NCNICC-1:2025 control 1-1-1 cited", ar: "الإشارة إلى الضابط 1-1-1 من ضوابط الهيئة لجهات القطاع الخاص" } },
      { version: "0.5", date: "2026-11-22", langs: ["en"], note: { en: "NCNICC-1:2025 control 1-1-1 cited", ar: "الإنجليزية: الإشارة إلى ضوابط الهيئة لجهات القطاع الخاص" } },
      { version: "0.5", date: "2026-11-15", langs: ["ar"], note: { en: "Arabic: conflict-of-interest rule; document-prefixed indicator codes", ar: "قاعدة تعارض المصالح لأعضاء اللجنة، وإضافة رمز الوثيقة إلى رموز المؤشرات" } },
      { version: "0.4", date: "2026-11-15", note: { en: "Conflict-of-interest rule for committee members; indicator codes prefixed with the document", ar: "اعتماد الأرقام الهندية وترتيب أرقام الضوابط المتبع لدى الهيئة" } },
      { version: "0.3", date: "2026-11-10", note: { en: "New visual identity, classification and sharing markings", ar: "الهوية البصرية الجديدة، ووسوم التصنيف وإشارة المشاركة" } },
    ],
  },
  {
    id: "QIS-POL-001", phase: "govern",
    title: { en: "Data Protection Policy", ar: "سياسة حماية البيانات" },
    versions: [
      { version: "0.8", date: "2026-12-27", note: { en: "24-hour notice counted from the breach declaration, as in the response plan", ar: "احتساب مهلة 24 ساعة من إعلان التسرب كما في خطة الاستجابة" } },
      { version: "0.7", date: "2026-11-23", note: { en: "Clause 9.3.1 corrected: SDAIA notice applies to breaches that may cause harm", ar: "تصحيح البند 9.3.1: يقتصر إبلاغ سدايا على التسرب الذي من شأنه الإضرار" } },
      { version: "0.6", date: "2026-11-22", note: { en: "NCNICC-1:2025 controls added under 2-7 and 2-8 with Category B status", ar: "إضافة ضوابط الهيئة لجهات القطاع الخاص تحت 2-7 و2-8 مع حالتها للفئة (ب)" } },
      { version: "0.5", date: "2026-11-15", note: { en: "Indicator codes prefixed with the document; dashboard named as where they are measured", ar: "إضافة رمز الوثيقة إلى رموز المؤشرات، وتحديد لوحة المؤشرات موضعاً لقياسها" } },
      { version: "0.4", date: "2026-11-11", note: { en: "Section 8 quoted word for word from NCA's official ECC-2:2024 text; Arabic uses Arabic-Indic numerals", ar: "نقل نصوص الضوابط في القسم 8 حرفياً من النص الرسمي للهيئة، واعتماد الأرقام الهندية في النسخة العربية" } },
      { version: "0.3", date: "2026-11-10", note: { en: "Section 8 matched to the official ECC-2:2024 text", ar: "مطابقة القسم 8 مع النص الرسمي للضوابط الأساسية ECC-2:2024" } },
      { version: "0.2", date: "2026-11-10", langs: ["ar"], note: { en: "Rebuilt on the full policy template, mapped to ECC and DCC, PDPL alignment added", ar: "إعادة البناء على قالب السياسة الكامل، وربط البنود بالضوابط الأساسية وضوابط البيانات، وإضافة المواءمة مع نظام حماية البيانات الشخصية" } },
    ],
  },
  {
    id: "QIS-PRC-001", phase: "govern",
    title: { en: "Data Protection Procedure", ar: "إجراءات حماية البيانات" },
    versions: [
      { version: "0.7", date: "2026-12-27", note: { en: "Indicator codes unique to the document; policy reference updated to 0.8", ar: "رموز مؤشرات خاصة بالوثيقة، وتحديث الإحالة إلى الإصدار 0.8 من السياسة" } },
      { version: "0.6", date: "2026-11-23", note: { en: "Reference updated to policy version 0.7", ar: "تحديث الإحالة إلى الإصدار 0.7 من السياسة" } },
      { version: "0.5", date: "2026-11-22", note: { en: "Reference updated to policy version 0.6", ar: "تحديث الإحالة إلى الإصدار 0.6 من السياسة" } },
      { version: "0.4", date: "2026-11-15", note: { en: "Reference to policy v0.5; supervisory committee named as in ECC-2:2024", ar: "تحديث الإحالة إلى الإصدار 0.5 من السياسة" } },
      { version: "0.3", date: "2026-11-11", note: { en: "Reference to policy v0.4; Arabic uses Arabic-Indic numerals and NCA control-number order", ar: "تحديث الإحالة إلى الإصدار 0.4 من السياسة، واعتماد الأرقام الهندية في النسخة العربية" } },
      { version: "0.2", date: "2026-11-10", note: { en: "References updated to the ECC-2:2024 numbering", ar: "تحديث الإحالات وفق ترقيم الإصدار 2024 من الضوابط الأساسية" } },
      { version: "0.1", date: "2026-11-10", langs: ["ar"], note: { en: "First draft: five procedures from contract review to secure disposal", ar: "المسودة الأولى: خمسة إجراءات من مراجعة العقود إلى الإتلاف الآمن" } },
    ],
  },
  {
    id: "QIS-POL-002", phase: "govern",
    title: { en: "AI Usage Policy", ar: "سياسة استخدام الذكاء الاصطناعي" },
    versions: [
      { version: "0.8", date: "2026-12-27", note: { en: "Names in section 8 match NCA's English draft; status of the draft guidelines rechecked", ar: "توحيد المصطلحات مع الضوابط الأساسية، وتحديث حالة مشروع الإرشادات" } },
      { version: "0.7", date: "2026-11-15", langs: ["ar"], note: { en: "Arabic: document-prefixed indicator codes", ar: "إضافة رمز الوثيقة إلى رموز المؤشرات، وتحديد لوحة المؤشرات موضعاً لقياسها" } },
      { version: "0.6", date: "2026-11-15", note: { en: "Indicator codes prefixed with the document; dashboard named as where they are measured", ar: "اعتماد الأرقام الهندية وترتيب أرقام الضوابط المتبع لدى الهيئة" } },
      { version: "0.5", date: "2026-11-10", note: { en: "Change-log fix, centred classification badge, new company name", ar: "تصحيح سجل التعديلات، وتوسيط شارة التصنيف، واعتماد اسم الشركة الجديد" } },
      { version: "0.4", date: "2026-11-09", langs: ["ar"], note: { en: "New visual identity, readability, and NCA's four sharing levels", ar: "الهوية البصرية الجديدة، وتحسين القراءة، ومستويات إشارة المشاركة الأربعة المعتمدة لدى الهيئة" } },
      { version: "0.3", date: "2026-11-09", langs: ["ar"], note: { en: "Rebuilt on the full policy template; steps moved to QIS-PRC-002", ar: "إعادة البناء على قالب السياسة الكامل، ونقل الخطوات إلى QIS-PRC-002" } },
      { version: "0.2", date: "2026-11-09", langs: ["ar"], note: { en: "Classification badge, watermark and sharing signal added", ar: "إضافة شارة التصنيف والعلامة المائية وإشارة المشاركة" } },
    ],
  },
  {
    id: "QIS-PRC-002", phase: "govern",
    title: { en: "AI Usage Procedure", ar: "إجراءات استخدام الذكاء الاصطناعي" },
    versions: [
      { version: "0.6", date: "2026-12-27", note: { en: "Indicator codes unique to the document; policy reference updated to 0.8", ar: "رموز مؤشرات خاصة بالوثيقة، وتحديث الإحالة إلى الإصدار 0.8 من السياسة" } },
      { version: "0.5", date: "2026-11-15", langs: ["ar"], note: { en: "Arabic: reference to policy v0.7", ar: "تحديث الإحالة إلى الإصدار 0.7 من السياسة" } },
      { version: "0.4", date: "2026-11-15", note: { en: "Reference to policy v0.6; supervisory committee named as in ECC-2:2024", ar: "اعتماد الأرقام الهندية وترتيب أرقام الضوابط المتبع لدى الهيئة" } },
      { version: "0.3", date: "2026-11-10", note: { en: "Centred classification badge and new company name", ar: "توسيط شارة التصنيف واعتماد اسم الشركة الجديد" } },
      { version: "0.2", date: "2026-11-09", langs: ["ar"], note: { en: "New visual identity, readability, and NCA's four sharing levels", ar: "الهوية البصرية الجديدة، وتحسين القراءة، ومستويات إشارة المشاركة الأربعة المعتمدة لدى الهيئة" } },
      { version: "0.1", date: "2026-11-09", langs: ["ar"], note: { en: "First draft: five procedures from request to safe shutdown", ar: "المسودة الأولى: خمسة إجراءات من الطلب إلى الإيقاف الآمن" } },
    ],
  },
  {
    id: "QIS-IRP-001", phase: "operate",
    title: { en: "Incident Response Plan", ar: "خطة الاستجابة للحوادث السيبرانية" },
    versions: [
      { version: "0.8", date: "2026-12-27", note: { en: "NCA notified immediately, after its penalties table of October 2026; tools not yet in place stated", ar: "إبلاغ الهيئة فوراً بعد جدول عقوباتها في أكتوبر 2026، وبيان الأدوات التي لم تُطبَّق بعد" } },
      { version: "0.7", date: "2026-11-23", note: { en: "NCA reporting duty matched with ECC 2.13.3.3–4; NCA incident email added as a channel", ar: "مطابقة واجب إبلاغ الهيئة مع الضوابط الأساسية، وإضافة بريد الهيئة للإبلاغ قناةً" } },
      { version: "0.6", date: "2026-11-22", note: { en: "NCA notification now QIS’s own duty under NCNICC-1:2025 (2.13.1.2)", ar: "إبلاغ الهيئة واجب على الشركة نفسها وفق ضوابط الهيئة لجهات القطاع الخاص (2-13-1-2)" } },
      { version: "0.5", date: "2026-11-15", note: { en: "Breach declaration: decided within 2 hours, and the 24-hour notice runs from it", ar: "إعلان الخرق: يُبتّ فيه خلال ساعتين، وتُحتسب مهلة الـ 24 ساعة من وقته" } },
      { version: "0.4", date: "2026-11-11", note: { en: "English: appendices start on their own pages. Arabic: Arabic-Indic numerals and NCA control-number order", ar: "الإنجليزية: كل ملحق يبدأ في صفحة مستقلة. العربية: الأرقام الهندية وترتيب أرقام الضوابط المتبع لدى الهيئة" } },
      { version: "0.3", date: "2026-11-10", note: { en: "New visual identity, classification and sharing markings", ar: "الهوية البصرية الجديدة، ووسوم التصنيف وإشارة المشاركة" } },
      { version: "0.2", date: "2026-11-09", note: { en: "NCA deadline source updated; breach notice now covers every personal data breach", ar: "تحديث مصدر مهلة إبلاغ الهيئة، والإبلاغ عن كل تسرب للبيانات الشخصية" } },
    ],
  },
  {
    id: "QIS-BCP-001", phase: "operate",
    title: { en: "Business Continuity Plan", ar: "خطة استمرارية الأعمال" },
    versions: [
      { version: "0.8", date: "2026-12-27", note: { en: "Measures not yet in place stated; Client D's system and MTPD named", ar: "بيان ما لم يُطبَّق بعد من الإجراءات، وتسمية حد التوقف MTPD" } },
      { version: "0.7", date: "2026-12-15", langs: ["ar"], note: { en: "Arabic: 3-2-1-1-0 backup standard; zero errors as the restore-test pass mark", ar: "قاعدة 3-2-1-1-0 معياراً للنسخ الاحتياطي، وصفر أخطاء معياراً لنجاح اختبار الاستعادة" } },
      { version: "0.6", date: "2026-12-15", langs: ["en"], note: { en: "3-2-1-1-0 backup standard; zero errors as the restore-test pass mark", ar: "الإنجليزية: قاعدة 3-2-1-1-0 معياراً للنسخ الاحتياطي" } },
      { version: "0.6", date: "2026-11-22", langs: ["ar"], note: { en: "Arabic: NCNICC-1:2025 backup and restore-test controls cited", ar: "الإشارة إلى ضوابط النسخ الاحتياطي وفحص الاستعادة في ضوابط الهيئة لجهات القطاع الخاص" } },
      { version: "0.5", date: "2026-11-22", langs: ["en"], note: { en: "NCNICC-1:2025 backup and restore-test controls cited", ar: "الإنجليزية: الإشارة إلى ضوابط النسخ الاحتياطي في ضوابط الهيئة لجهات القطاع الخاص" } },
      { version: "0.5", date: "2026-11-15", langs: ["ar"], note: { en: "Arabic: recovery targets provisional until the business impact analysis", ar: "أهداف التعافي مؤقتة حتى يحددها تحليل الأثر على الأعمال" } },
      { version: "0.4", date: "2026-11-15", note: { en: "Recovery targets marked provisional until the business impact analysis", ar: "اعتماد الأرقام الهندية وترتيب أرقام الضوابط المتبع لدى الهيئة" } },
      { version: "0.3", date: "2026-11-10", note: { en: "New visual identity, classification and sharing markings", ar: "الهوية البصرية الجديدة، ووسوم التصنيف وإشارة المشاركة" } },
    ],
  },
  {
    id: "QIS-KPI-001", phase: "operate", format: "xlsx",
    title: { en: "KPI and KRI Dashboard", ar: "لوحة مؤشرات الأداء والمخاطر" },
    versions: [
      { version: "0.8", date: "2026-12-27", note: { en: "Arabic terms matched with ECC-2:2024 and the procedures", ar: "توحيد المصطلحات العربية مع الضوابط الأساسية ووثائق الإجراءات" } },
      { version: "0.7", date: "2026-11-15", note: { en: "Indicator codes prefixed PRG- to stay unique across the program", ar: "إضافة البادئة PRG- إلى رموز المؤشرات" } },
      { version: "0.6", date: "2026-11-14", note: { en: "Arabic read-me sheet added", ar: "إضافة ورقة «اقرأني» بالعربية" } },
      { version: "0.5", date: "2026-11-14", note: { en: "Arabic trends sheet reads right to left", ar: "ورقة الاتجاهات العربية من اليمين إلى اليسار" } },
      { version: "0.4", date: "2026-11-13", note: { en: "Arabic sheets: Arabic-Indic numerals and NCA control-number order", ar: "الأوراق العربية: الأرقام الهندية وترتيب أرقام الضوابط المتبع لدى الهيئة" } },
      { version: "0.3", date: "2026-11-10", note: { en: "New visual identity, classification and sharing markings", ar: "الهوية البصرية الجديدة، ووسوم التصنيف وإشارة المشاركة" } },
      { version: "0.1", date: "2026-11-05", note: { en: "First draft with six months of illustrative data", ar: "المسودة الأولى ببيانات توضيحية لستة أشهر" } },
    ],
  },
  {
    id: "NAS-HBK-001", phase: "method",
    title: { en: "GRC Methodology Handbook", ar: "دليل منهجيات الحوكمة والمخاطر والالتزام" },
    versions: [
      { version: "0.9", date: "2026-12-30", note: { en: "Rule and example for a residual score above the appetite limit", ar: "قاعدة الدرجة المتبقية فوق حد القابلية ومثالها" } },
      { version: "0.8", date: "2026-12-30", note: { en: "Reasoning behind the likelihood scale added; new chapter on building and rating an asset register", ar: "إضافة أسباب مقياس الاحتمالية، وفصل جديد عن بناء سجل الأصول وتقييمها" } },
      { version: "0.7", date: "2026-12-27", note: { en: "Examples matched with the current registers and policies; replaces the earlier drafts, which are withdrawn", ar: "مطابقة الأمثلة مع السجلات والسياسات الحالية، ويحل محل المسودات السابقة التي سُحبت" } },
    ],
  },
];

export const isFinal = (v: DocumentVersion) => parseFloat(v.version) >= 1;

export function versionFile(doc: CaseDocument, v: DocumentVersion, lang: Lang): string {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const stem = doc.fileId ?? doc.id;
  if (doc.format === "xlsx") return `${base}/docs/${stem}_v${v.version}.xlsx`;
  return `${base}/docs/${stem}_${fileLang(v, lang).toUpperCase()}_v${v.version}.pdf`;
}

/** The language a version is shown in: the page language when it exists, otherwise the first available. */
export function fileLang(v: DocumentVersion, lang: Lang): Lang {
  const langs = v.langs ?? ["ar", "en"];
  return langs.includes(lang) ? lang : langs[0];
}

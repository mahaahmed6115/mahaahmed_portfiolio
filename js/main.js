// ===========================
//   DATA (Maha Ahmed Mohamed)
// ===========================
const DATA = {
    en: {
        nav: {
            home: "Home", about: "About", skills: "Skills",
            projects: "Projects", experience: "Experience", contact: "Contact"
        },
        hero: {
            greeting: "Hi, I'm",
            name: "Maha Ahmed",
            role: "Full-Stack Mobile Developer (Flutter & Firebase)",
            tagline: "Building high-performance, scalable, and user-centric mobile applications using Flutter. Bridging elegant UI/UX design with robust cloud backends.",
            cta_projects: "View Projects",
            cta_contact: "Contact Me",
            cta_cv: "View CV",
            stats: [
                { value: "5+", label: "Projects Shipped" },
                { value: "200/200", label: "Graduation Score" },
                { value: "3.65", label: "Cumulative GPA" }
            ]
        },
        about: {
            title: "About Me", subtitle: "Who I am",
            bio: "Dedicated Full-Stack Mobile Developer with a passion for building high-performance, scalable, and user-centric mobile applications using Flutter. Experienced in bridging the gap between elegant UI/UX design and robust backend integration (Firebase, FastAPI). Graduated with high honors from Egyptian E-Learning University.",
            info: [
                { icon: "📍", text: "Assiut, Egypt (Open to remote)" },
                { icon: "🎓", text: "B.Sc. Computer Science - Egyptian E-Learning University (EELU) (2026)" },
                { icon: "⭐", text: "GPA: 3.65 / 4.0 (Excellent with Honors)" },
                { icon: "🏆", text: "Graduation Project: 200/200 · Full Mark (A+)" },
                { icon: "🌐", text: "Languages: Arabic (Native) · English (Fluent)" },
                { icon: "🏅", text: "EELU Academic Excellence Award", href: "assets/cv.pdf" }
            ],
            stats: [
                { value: "3.65", sub: "GPA / 4.00", label: "Excellent with Honors", gradient: "linear-gradient(135deg,#D946EF,#F0ABFC)" },
                { value: "200/200", label: "Graduation Project Score", gradient: "linear-gradient(135deg,#10b981,#14b8a6)" },
                { value: "5+", label: "Mobile Apps Shipped", gradient: "linear-gradient(135deg,#FF4D80,#ff758f)" },
                { value: "4+", label: "Professional Bootcamps", gradient: "linear-gradient(135deg,#3b82f6,#00E5FF)" },
                { value: "4+", label: "Programming Languages", gradient: "linear-gradient(135deg,#ec4899,#8b5cf6)" }
            ],
            languages: [
                { lang: "Arabic", level: "Native" },
                { lang: "English", level: "Fluent" }
            ]
        },
        skills: {
            title: "Skills", subtitle: "Technologies I work with",
            categories: [
                { icon: "📱", name: "Mobile Development", items: ["Flutter", "Dart", "Riverpod", "BLoC", "Provider", "Flutter Hooks", "Kotlin (Native Android)"] },
                { icon: "☁️", name: "Backend & Cloud", items: ["Firebase Auth", "Cloud Firestore", "Cloud Functions", "Cloud Storage", "RESTful APIs", "FastAPI", "ASP.NET Core"] },
                { icon: "🎨", name: "UI/UX Design", items: ["Figma", "Adobe XD", "Wireframing", "High-Fidelity Mockups", "User Journey Mapping", "Interactive Prototyping"] },
                { icon: "🏗️", name: "Architecture & Design", items: ["Clean Architecture", "SOLID Principles", "MVVM Pattern", "State Management Flow", "Type-Safe Data Modeling", "Repository Pattern"] },
                { icon: "🤖", name: "AI Integration", items: ["Google Gemini API", "LLM Integration", "Prompt Engineering", "AI-Driven UX Flow", "Chatbot Integration"] },
                { icon: "🔧", name: "Tools & DevOps", items: ["Git", "GitHub", "VS Code", "Postman", "Swagger API Tools", "JSON Serialization"] },
                { icon: "💻", name: "Programming Languages", items: ["Dart", "Kotlin", "C#", "Python", "C++", "Java"] }
            ]
        },
        projects: {
            title: "Projects", subtitle: "Things I've built",
            items: [
                {
                    id: 1, featured: true,
                    name: "HireUp: AI Recruitment", icon: "💼",
                    highlight: "Flutter + .NET Core + Figma",
                    desc: "A comprehensive recruitment platform designed for recruiters and job seekers. Features real-time state management, complex data flows, responsive multi-role screens, and integrated REST APIs powered by a .NET Core backend. Prototyped and fully designed in Figma.",
                    tech: ["Flutter", "Dart", ".NET Core", "REST APIs", "Figma UI/UX"],
                    github: "https://github.com/mahaahmed6115",
                    demo: null,
                    status: "Completed"
                },
                {
                    id: 2, featured: true,
                    name: "BMI Tracker App", icon: "⚖️",
                    highlight: "Flutter + Provider & Riverpod",
                    desc: "A health tracking mobile application focusing on precise body index calculations, historical trend tracking, and real-time suggestion feeds. Implements smooth state management using Riverpod and Provider, with high-fidelity Figma styles.",
                    tech: ["Flutter", "Dart", "Provider", "Riverpod", "Figma Design"],
                    github: "https://github.com/mahaahmed6115",
                    demo: null,
                    status: "Completed"
                },
                {
                    id: 3, featured: true,
                    name: "Global & Local News App", icon: "📰",
                    highlight: "Dio / HTTP + API Integration",
                    desc: "A real-time news reader app displaying global and local news articles fetched dynamically via Dio network manager. Highlights robust JSON deserialization, local caching, and category tab filtering.",
                    tech: ["Flutter", "Dart", "REST APIs", "Dio / Http", "JSON Serialization"],
                    github: "https://github.com/mahaahmed6115",
                    demo: null,
                    status: "Completed"
                },
                {
                    id: 4, featured: false,
                    name: "Smart Task Planner", icon: "📝",
                    highlight: "Hive DB + Local Notifications",
                    desc: "Interactive daily task planner that functions offline using Hive database for local caching, supports priority categorizations, and alerts users via local notifications.",
                    tech: ["Flutter", "Dart", "Hive DB", "Local Notifications", "MVVM"],
                    github: "https://github.com/mahaahmed6115",
                    demo: null
                },
                {
                    id: 5, featured: false,
                    name: "Gemini Chat Companion", icon: "🤖",
                    highlight: "Google Gemini API Integration",
                    desc: "An AI-powered conversational application in Flutter that connects directly to the Google Gemini API, allowing streaming chat completions, session history, and prompt templates.",
                    tech: ["Flutter", "Dart", "Gemini API", "Streams", "Markdown Parsing"],
                    github: "https://github.com/mahaahmed6115",
                    demo: null
                },
                {
                    id: 6, featured: false,
                    name: "Weather Cast App", icon: "🌤️",
                    highlight: "OpenWeather API + GPS Locator",
                    desc: "A responsive weather forecasting application that uses geolocation to fetch real-time atmospheric data, displaying interactive weather condition animations and a 7-day outlook table.",
                    tech: ["Flutter", "Dart", "OpenWeather API", "Geolocator", "Animations"],
                    github: "https://github.com/mahaahmed6115",
                    demo: null
                }
            ]
        },
        experience: {
            title: "Experience & Training", subtitle: "My journey",
            items: [
                {
                    role: "Software Developer (Freelance)", company: "Remote Projects",
                    period: "2026 – Present", type: "work",
                    cert: null,
                    points: [
                        "Delivered 5+ production-ready cross-platform mobile applications using Flutter and Firebase, ensuring modular state management and responsive UI.",
                        "Built robust database structures and authentication flows using Firebase Auth, Cloud Firestore, and Cloud Functions.",
                        "Integrated Google Gemini API to build intelligent conversational user experiences, streaming text completions, and smart suggestion cards."
                    ]
                },
                {
                    role: "Freelance Mobile Developer & UI/UX Designer", company: "Independent Work",
                    period: "2025 – 2026", type: "work",
                    cert: null,
                    points: [
                        "Designed and developed highly responsive mobile layouts for local clients, mapping user journeys and translating wireframes to functional Dart code.",
                        "Implemented Clean Architecture and MVVM design patterns in Flutter to ensure highly maintainable, testable, and scalable repositories."
                    ]
                },
                {
                    role: "UI/UX Design Trainee", company: "DEPI - Digital Egypt Pioneers Initiative",
                    period: "2025", type: "training",
                    cert: "assets/depi_cert.jpg",
                    points: [
                        "Completed 500+ hours of advanced training covering Design Systems, wireframing, high-fidelity UI mockup prototyping, and developer handoff processes in Figma."
                    ]
                },
                {
                    role: "Mobile App Development Trainee (Kotlin)", company: "ITI – Information Technology Institute",
                    period: "2024", type: "training",
                    cert: "assets/iti_cert.jpg",
                    points: [
                        "Completed intensive native Android development training, building layouts, handling SQLite databases, and implementing Android Architecture Components (ViewModel, LiveData)."
                    ]
                },
                {
                    role: "Web Designer Trainee", company: "NTI – National Telecommunication Institute",
                    period: "2024", type: "training",
                    cert: "assets/nti_cert.jpg",
                    points: [
                        "Studied modern layout mechanics, including CSS grid, flexbox models, responsive media queries, and cross-browser visual optimization."
                    ]
                },
                {
                    role: "Flutter Development Bootcamp", company: "Atomica Academy",
                    period: "2026", type: "training",
                    cert: "assets/atomica_cert.jpg",
                    points: [
                        "Participated in advanced cross-platform training, focusing on Riverpod and BLoC state management, Flutter hooks, and implementing Clean Architecture principles."
                    ]
                }
            ]
        },
        contact: {
            title: "Contact", subtitle: "Let's work together",
            description: "I am currently open to new mobile development opportunities, freelance projects, and remote roles. Feel free to reach out via any of the channels below!",
            info: [
                { icon: "✉️", label: "Email", value: "meho6115@gmail.com", href: "mailto:meho6115@gmail.com" },
                { icon: "📞", label: "Phone", value: "+20 115 441 9778", href: "tel:+201154419778" },
                { icon: "📍", label: "Location", value: "Assiut, Egypt", href: null }
            ],
            socials: [
                { label: "Email", href: "mailto:meho6115@gmail.com", icon: "envelope" },
                { label: "LinkedIn", href: "http://www.linkedin.com/in/mahaahmeedd", icon: "linkedin" },
                { label: "WhatsApp", href: "https://wa.me/201154419778", icon: "whatsapp" }
            ]
        },
        footer: { made: "Made with ❤️ by Maha Ahmed Mohamed", rights: "All rights reserved." }
    },

    ar: {
        nav: {
            home: "الرئيسية", about: "من أنا", skills: "المهارات",
            projects: "المشاريع", experience: "الخبرة", contact: "اتصل بي"
        },
        hero: {
            greeting: "أهلاً، أنا",
            name: "مها أحمد",
            role: "مطورة تطبيقات جوال متكاملة (Flutter & Firebase)",
            tagline: "متخصصة في بناء تطبيقات جوال متقدمة، عالية الأداء، وقابلة للتوسع باستخدام إطار العمل Flutter. أربط بين واجهات المستخدم الجذابة والسيرفرات السحابية القوية.",
            cta_projects: "عرض المشاريع",
            cta_contact: "تواصل معي",
            cta_cv: "عرض السيرة الذاتية",
            stats: [
                { value: "+5", label: "مشاريع منشورة" },
                { value: "200/200", label: "درجة التخرج" },
                { value: "3.65", label: "المعدل التراكمي" }
            ]
        },
        about: {
            title: "نبذة عني", subtitle: "تعرف عليّ",
            bio: "مطورة تطبيقات هاتف متكاملة شغوفة ببناء تطبيقات جوال مرنة وعالية الأداء وسهلة الاستخدام باستخدام Flutter. أمتلك خبرة في الربط بين تصاميم واجهة المستخدم التفاعلية والشبكات السحابية وقواعد البيانات (Firebase, FastAPI). تخرجت بمرتبة شرف من الجامعة المصرية للتعلم الإلكتروني.",
            info: [
                { icon: "📍", text: "أسيوط، مصر (متاحة للعمل عن بعد)" },
                { icon: "🎓", text: "بكالوريوس علوم الحاسب - الجامعة المصرية للتعلم الإلكتروني الأهلية (EELU) (2026)" },
                { icon: "⭐", text: "المعدل التراكمي: 3.65 / 4.00 (امتياز مع مرتبة الشرف)" },
                { icon: "🏆", text: "مشروع التخرج: 200/200 · درجة كاملة (امتياز مرتفع A+)" },
                { icon: "🌐", text: "اللغات: العربية (لغة الأم) · الإنجليزية (طلاقة)" },
                { icon: "🏅", text: "جائزة التميز الأكاديمي من جامعة EELU", href: "assets/cv.pdf" }
            ],
            stats: [
                { value: "3.65", sub: "المعدل / 4.00", label: "امتياز مع مرتبة الشرف", gradient: "linear-gradient(135deg,#D946EF,#F0ABFC)" },
                { value: "200/200", label: "درجة مشروع التخرج", gradient: "linear-gradient(135deg,#10b981,#14b8a6)" },
                { value: "+5", label: "تطبيقات جوال منجزة", gradient: "linear-gradient(135deg,#FF4D80,#ff758f)" },
                { value: "+4", label: "معسكرات تدريبية مهنية", gradient: "linear-gradient(135deg,#3b82f6,#00E5FF)" },
                { value: "+4", label: "لغات برمجة أساسية", gradient: "linear-gradient(135deg,#ec4899,#8b5cf6)" }
            ],
            languages: [
                { lang: "العربية", level: "اللغة الأم" },
                { lang: "الإنجليزية", level: "طلاقة" }
            ]
        },
        skills: {
            title: "المهارات", subtitle: "التقنيات التي أعمل بها",
            categories: [
                { icon: "📱", name: "تطوير تطبيقات الجوال", items: ["Flutter", "Dart", "Riverpod", "BLoC", "Provider", "Flutter Hooks", "Kotlin (أندرويد أصيل)"] },
                { icon: "☁️", name: "الباك إند والسحابية", items: ["Firebase Auth", "Cloud Firestore", "Cloud Functions", "Cloud Storage", "RESTful APIs", "FastAPI", "ASP.NET Core"] },
                { icon: "🎨", name: "تصميم واجهات UI/UX", items: ["Figma", "Adobe XD", "Wireframing", "تخطيط الهياكل البصرية", "خرائط رحلة المستخدم", "النماذج التفاعلية"] },
                { icon: "🏗️", name: "معمارية البرمجيات", items: ["Clean Architecture", "SOLID Principles", "MVVM Pattern", "إدارة الحالات وهيكلتها", "نماذج البيانات الآمنة", "Repository Pattern"] },
                { icon: "🤖", name: "تكامل الذكاء الاصطناعي", items: ["Google Gemini API", "دمج النماذج اللغوية LLMs", "الهندسة التوجيهية", "تصميم واجهات معززة بالذكاء الاصطناعي", "بناء روبوتات المحادثة الذكية"] },
                { icon: "🔧", name: "الأدوات والإنتاجية", items: ["Git", "GitHub", "VS Code", "Postman", "Swagger API Tools", "معالجة JSON"] },
                { icon: "💻", name: "لغات البرمجة", items: ["Dart", "Kotlin", "C#", "Python", "C++", "Java"] }
            ]
        },
        projects: {
            title: "المشاريع المميزة", subtitle: "ما قمت ببنائه",
            items: [
                {
                    id: 1, featured: true,
                    name: "منصة HireUp للتوظيف بالذكاء الاصطناعي", icon: "💼",
                    highlight: "Flutter + .NET Core + Figma",
                    desc: "منصة توظيف متكاملة تخدم الشركات والمتقدمين للوظائف. تتميز بإدارة الحالات وتدفقات بيانات معقدة، شاشات متجاوبة متعددة الأدوار، وتكامل تام مع سيرفرات الباك إند المبني بـ .NET Core عبر REST APIs. تم تصميم وبناء واجهات المستخدم بالكامل في Figma.",
                    tech: ["Flutter", "Dart", ".NET Core", "REST APIs", "Figma UI/UX"],
                    github: "https://github.com/mahaahmed6115",
                    demo: null,
                    status: "مكتمل"
                },
                {
                    id: 2, featured: true,
                    name: "تطبيق BMI لتتبع الوزن والصحة", icon: "⚖️",
                    highlight: "Flutter + Provider & Riverpod",
                    desc: "تطبيق صحي لحساب كتلة الجسم وتقديم تحليلات تاريخية وتوجيهات فورية للمستخدم. يعتمد على تصميم واجهات مريح وعصري من Figma وتدفق مرن ومستقر للبيانات بـ Riverpod و Provider.",
                    tech: ["Flutter", "Dart", "Provider", "Riverpod", "Figma Design"],
                    github: "https://github.com/mahaahmed6115",
                    demo: null,
                    status: "مكتمل"
                },
                {
                    id: 3, featured: true,
                    name: "تطبيق الأخبار العالمي والمحلي", icon: "📰",
                    highlight: " Dio / HTTP + استهلاك الـ API",
                    desc: "تطبيق إخباري ديناميكي لجلب أحدث الأخبار والمقالات العالمية والمحلية لحظياً عبر Dio. يدعم معالجة JSON الآمنة، وتصنيف المقالات، وحفظها مؤقتاً للتصفح السريع.",
                    tech: ["Flutter", "Dart", "REST APIs", "Dio / Http", "معالجة JSON"],
                    github: "https://github.com/mahaahmed6115",
                    demo: null,
                    status: "مكتمل"
                },
                {
                    id: 4, featured: false,
                    name: "مخطط المهام الذكي", icon: "📝",
                    highlight: "Hive DB + التنبيهات المحلية",
                    desc: "تطبيق لتنظيم المهام اليومية يعمل دون الحاجة للاتصال بالإنترنت بالاعتماد على قاعدة بيانات Hive المحلية، ويدعم ترتيب الأولويات وإرسال إشعارات وتنبيهات فورية للمستخدم.",
                    tech: ["Flutter", "Dart", "Hive DB", "التنبيهات المحلية", "MVVM"],
                    github: "https://github.com/mahaahmed6115",
                    demo: null
                },
                {
                    id: 5, featured: false,
                    name: "مساعد الذكاء الاصطناعي Gemini", icon: "🤖",
                    highlight: "تكامل Google Gemini API",
                    desc: "مساعد ذكي يعتمد على الاتصال المباشر بنماذج Google Gemini API للبث اللحظي للردود النصية، وإدارة جلسات المحادثة وحفظ السجلات، وتنسيق النصوص البرمجية.",
                    tech: ["Flutter", "Dart", "Gemini API", "بث البيانات", "تنسيق النصوص"],
                    github: "https://github.com/mahaahmed6115",
                    demo: null
                },
                {
                    id: 6, featured: false,
                    name: "تطبيق Weather Cast للطقس", icon: "🌤️",
                    highlight: "OpenWeather API + نظام الـ GPS",
                    desc: "تطبيق لعرض أحوال الطقس الفورية ودرجات الحرارة بناءً على الموقع الجغرافي الفعلي للمستعمل، مع رسوم متحركة تفاعلية وجدول توقعات للـ 7 أيام القادمة.",
                    tech: ["Flutter", "Dart", "OpenWeather API", "الموقع الجغرافي", "حركة الواجهات"],
                    github: "https://github.com/mahaahmed6115",
                    demo: null
                }
            ]
        },
        experience: {
            title: "الخبرة والتدريب", subtitle: "مسيرتي المهنية",
            items: [
                {
                    role: "مطورة تطبيقات جوال (عمل حر)", company: "مشاريع مستقلة وعن بعد",
                    period: "2026 – الحالي", type: "work",
                    cert: null,
                    points: [
                        "تطوير وتسليم أكثر من 5 تطبيقات جوال متكاملة تعمل على نظامي أندرويد و iOS باستخدام Flutter و Firebase مع ضمان أعلى مستويات الجودة البرمجية.",
                        "تصميم وهيكلة قواعد البيانات السحابية وحفظ الملفات وعمليات التحقق البرمجية باستخدام خدمات Firebase المتعددة.",
                        "دمج نماذج Google Gemini الذكية لتوفير أدوات محادثة ذكية متجاوبة وبث النصوص البرمجية للعملاء."
                    ]
                },
                {
                    role: "مطورة جوال ومصممة واجهات حرة", company: "عمل حر مستقل",
                    period: "2025 – 2026", type: "work",
                    cert: null,
                    points: [
                        "تصميم وبناء واجهات جوال مرنة وممتعة للمستخدمين، وتخطيط رحلة العميل وتحويل رسومات Figma إلى كود Flutter حقيقي متطابق بالكامل.",
                        "تطبيق مفاهيم المعمارية النظيفة (Clean Architecture) ونمط MVVM البرمجي في Flutter لضمان سهولة مراجعة واختبار وتحديث الأكواد."
                    ]
                },
                {
                    role: "متدربة في تصميم واجهات وتجربة المستخدم UI/UX", company: "مبادرة رواد مصر الرقمية (DEPI)",
                    period: "2025", type: "training",
                    cert: "assets/depi_cert.jpg",
                    points: [
                        "إتمام أكثر من 500 ساعة تدريبية مكثفة تغطي أبحاث تجربة المستخدم، بناء أنظمة التصميم، رسم الواجهات (Wireframing)، وبناء النماذج التفاعلية المتقدمة في Figma."
                    ]
                },
                {
                    role: "متدربة في تطوير تطبيقات الجوال بـ Kotlin", company: "معهد تكنولوجيا المعلومات (ITI)",
                    period: "2024", type: "training",
                    cert: "assets/iti_cert.jpg",
                    points: [
                        "دراسة وتطبيق برمجة أندرويد الأصلية بـ Kotlin، تصميم الشاشات، التعامل مع قواعد البيانات المحلية SQLite، وتوظيف مكونات هندسة أندرويد (ViewModel, LiveData)."
                    ]
                },
                {
                    role: "متدربة في مجال تصميم المواقع الإلكترونية", company: "المعهد القومي للاتصالات (NTI)",
                    period: "2024", type: "training",
                    cert: "assets/nti_cert.jpg",
                    points: [
                        "التركيز على أسس بناء وتنسيق صفحات الويب المتجاوبة، ونماذج CSS Grid و Flexbox، وضمان التوافقية الكاملة للصفحات مع الشاشات والمتصفحات المختلفة."
                    ]
                },
                {
                    role: "معسكر تطوير تطبيقات الهاتف بـ Flutter", company: "أكاديمية أتوميكا (Atomica)",
                    period: "2026", type: "training",
                    cert: "assets/atomica_cert.jpg",
                    points: [
                        "دراسة متقدمة لتطوير تطبيقات الجوال الهجينة، وإدارة الحالات المتقدمة بـ Riverpod و BLoC، وتطبيق معايير الكود النظيف واختبارات الجودة المؤتمتة."
                    ]
                }
            ]
        },
        contact: {
            title: "تواصل معي", subtitle: "دعنا نعمل معاً",
            description: "أنا متاحة حالياً لفرص العمل المستقلة، العقود، أو الوظائف عن بعد لتطوير تطبيقات الهاتف. لا تتردد بالتواصل معي عبر أي من القنوات التالية!",
            info: [
                { icon: "✉️", label: "البريد الإلكتروني", value: "meho6115@gmail.com", href: "mailto:meho6115@gmail.com" },
                { icon: "📞", label: "الهاتف", value: "+20 115 441 9778", href: "tel:+201154419778" },
                { icon: "📍", label: "الموقع الجغرافي", value: "أسيوط، مصر", href: null }
            ],
            socials: [
                { label: "Email", href: "mailto:meho6115@gmail.com", icon: "envelope" },
                { label: "LinkedIn", href: "http://www.linkedin.com/in/mahaahmeedd", icon: "linkedin" },
                { label: "WhatsApp", href: "https://wa.me/201154419778", icon: "whatsapp" }
            ]
        },
        footer: { made: "صُنع بـ ❤️ بواسطة مها أحمد محمد", rights: "جميع الحقوق محفوظة." }
    }
};

// ===========================
//   STATE
// ===========================
let currentLang = localStorage.getItem("maha_lang") || "en";
let currentTheme = localStorage.getItem("maha_theme") || "dark";

function t(path) {
    const keys = path.split(".");
    let val = DATA[currentLang];
    for (const k of keys) { val = val?.[k]; }
    return val;
}

// ===========================
//   THEME
// ===========================
function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const btn = document.getElementById("theme-btn");
    if (!btn) return;
    btn.innerHTML = theme === "dark"
        ? `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="5"/><path stroke-linecap="round" d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
      </svg>`
        : `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>
      </svg>`;
    btn.title = theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode";
}

function initTheme() {
    applyTheme(currentTheme);
    document.getElementById("theme-btn").addEventListener("click", () => {
        currentTheme = currentTheme === "dark" ? "light" : "dark";
        localStorage.setItem("maha_theme", currentTheme);
        applyTheme(currentTheme);
    });
}

// ===========================
//   RENDER FUNCTIONS
// ===========================
function renderNav() {
    const nav = t("nav");
    document.querySelectorAll("[data-nav]").forEach(el => {
        el.textContent = nav[el.dataset.nav];
    });
    document.getElementById("lang-btn").textContent = currentLang === "en" ? "عربي" : "EN";
}

function renderHero() {
    const h = t("hero");
    document.getElementById("hero-greeting").textContent = h.greeting;
    document.getElementById("hero-name").textContent = h.name;
    document.getElementById("hero-tagline").textContent = h.tagline;
    document.getElementById("hero-cta-projects").textContent = h.cta_projects;
    document.getElementById("hero-cta-contact").textContent = h.cta_contact;
    document.getElementById("hero-cta-cv").textContent = h.cta_cv;

    const roleEl = document.getElementById("hero-role");
    roleEl.textContent = "";
    roleEl.style.borderRight = "2px solid var(--primary-light)";
    let i = 0;
    const fullText = h.role;
    clearInterval(window._typewriterInterval);
    window._typewriterInterval = setInterval(() => {
        roleEl.textContent = fullText.slice(0, ++i);
        if (i >= fullText.length) {
            clearInterval(window._typewriterInterval);
            let blink = true;
            window._blinkInterval = setInterval(() => {
                roleEl.style.borderRight = blink ? "2px solid var(--primary-light)" : "2px solid transparent";
                blink = !blink;
            }, 530);
        }
    }, 60);

    document.getElementById("hero-stats").innerHTML = h.stats.map(s => `
    <div>
      <div class="hero-stat-num">${s.value}</div>
      <div class="hero-stat-label">${s.label}</div>
    </div>
  `).join("");
}

function renderAbout() {
    const a = t("about");
    const subtitleEl = document.getElementById("about-subtitle");
    const titleEl = document.getElementById("about-title");
    subtitleEl.textContent = a.subtitle;
    titleEl.textContent = a.title;
    subtitleEl.classList.add("reveal-label");
    titleEl.classList.add("reveal-scale");
    document.getElementById("about-bio").textContent = a.bio;

    document.getElementById("about-info").innerHTML = a.info.filter(i => !i.href).map((i, idx) => {
        return `
    <div class="about-info-item reveal-left" style="transition-delay:${idx * 0.08}s">
      <span class="about-info-icon">${i.icon}</span>
      <span class="about-info-text">${i.text}</span>
    </div>`;
    }).join("");

    document.getElementById("about-langs").innerHTML = a.languages.map(l => `
    <div class="lang-chip reveal-pop">
      <span class="lang-chip-name">${l.lang}</span>
      <span class="lang-chip-sep">·</span>
      <span class="lang-chip-level">${l.level}</span>
    </div>
  `).join("");

    document.getElementById("about-stats").innerHTML = a.stats.map((s, i) => `
    <div class="${i < 2 ? 'col-6' : 'col-4'}">
      <div class="stat-card reveal-stat" style="animation-delay:${i * 0.1}s">
        <div class="stat-card-num" style="background:${s.gradient};-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">
          ${s.value}
        </div>
        ${s.sub ? `<div class="stat-card-sub">${s.sub}</div>` : ""}
        <div class="stat-card-label">${s.label}</div>
      </div>
    </div>
  `).join("");
}

function renderSkills() {
    const s = t("skills");
    const subtitleEl = document.getElementById("skills-subtitle");
    const titleEl = document.getElementById("skills-title");
    subtitleEl.textContent = s.subtitle;
    titleEl.textContent = s.title;
    subtitleEl.classList.add("reveal-label");
    titleEl.classList.add("reveal-scale");

    document.getElementById("skills-grid").innerHTML = s.categories.map((cat, i) => `
    <div class="col-md-6 col-lg-4">
      <div class="skill-card reveal-skill" style="animation-delay:${i * 0.1}s">
        <div class="skill-icon">${cat.icon}</div>
        <div class="skill-name">${cat.name}</div>
        <div class="tags-wrap">
          ${cat.items.map(item => `<span class="tag">${item}</span>`).join("")}
        </div>
      </div>
    </div>
  `).join("");
}

function renderProjects() {
    const p = t("projects");
    const subtitleEl = document.getElementById("projects-subtitle");
    const titleEl = document.getElementById("projects-title");
    subtitleEl.textContent = p.subtitle;
    titleEl.textContent = p.title;
    subtitleEl.classList.add("reveal-label");
    titleEl.classList.add("reveal-scale");

    const featured = p.items.filter(x => x.featured);
    const rest = p.items.filter(x => !x.featured);

    const githubSVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.92.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
  </svg>`;

    const demoSVG = `<svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
  </svg>`;

    const bannerStyles = [
        { bg: "linear-gradient(135deg, #1e0a3c 0%, #4a044e 40%, #0d1b4b 100%)", dots: "rgba(217,70,239,0.5)", dots2: "rgba(0,229,255,0.3)" },
        { bg: "linear-gradient(135deg, #2a0820 0%, #831843 40%, #1c0a25 100%)", dots: "rgba(244,63,94,0.5)", dots2: "rgba(217,70,239,0.3)" },
        { bg: "linear-gradient(135deg, #091a22 0%, #164e63 40%, #071525 100%)", dots: "rgba(0,229,255,0.5)", dots2: "rgba(217,70,239,0.3)" },
        { bg: "linear-gradient(135deg, #1e0b36 0%, #581c87 40%, #0d0f2b 100%)", dots: "rgba(168,85,247,0.5)", dots2: "rgba(0,229,255,0.3)" },
        { bg: "linear-gradient(135deg, #1e0a3c 0%, #3b0764 40%, #0d1b4b 100%)", dots: "rgba(217,70,239,0.5)", dots2: "rgba(0,229,255,0.3)" }
    ];

    const makeBanner = (proj, idx) => {
        const style = bannerStyles[idx % bannerStyles.length];
        return `
        <div class="project-card-banner" style="background:${style.bg}">
          <div class="project-card-banner-inner">
            <svg style="position:absolute;inset:0;width:100%;height:100%;opacity:0.35" viewBox="0 0 400 120" preserveAspectRatio="xMidYMid slice">
              <circle cx="60"  cy="30"  r="55" fill="${style.dots}"  style="filter:blur(20px)"/>
              <circle cx="320" cy="90"  r="65" fill="${style.dots2}" style="filter:blur(25px)"/>
              <circle cx="200" cy="60"  r="40" fill="${style.dots}"  style="filter:blur(15px);opacity:0.4"/>
            </svg>
            <div style="font-family:'JetBrains Mono',monospace;font-size:0.62rem;color:rgba(255,255,255,0.42);position:absolute;bottom:8px;left:14px;letter-spacing:0.06em;line-height:1.6">
              ${proj.tech.slice(0, 2).map(t => `<span>${t}</span>`).join(' · ')}
            </div>
            ${proj.status ? `<div style="position:absolute;top:10px;right:12px;font-family:'JetBrains Mono',monospace;font-size:0.6rem;color:rgba(250,204,21,0.9);background:rgba(250,204,21,0.12);border:1px solid rgba(250,204,21,0.25);padding:2px 8px;border-radius:20px;letter-spacing:0.05em">✨ ${proj.status}</div>` : ""}
          </div>
        </div>`;
    };

    const makeCard = (proj, idx) => `
    <div class="col-md-6 col-lg-4">
      <div class="project-card reveal">
        ${makeBanner(proj, idx)}
        <div class="project-card-body">
          <div class="project-card-top">
            <div class="project-icon">${proj.icon || "📁"}</div>
            <div class="d-flex gap-2 align-items-start" style="padding-top:0.25rem">
              ${proj.demo ? `<a href="${proj.demo}"   target="_blank" class="proj-icon-btn demo-icon-btn" title="Live Demo">${demoSVG}</a>` : ""}
              ${proj.github ? `<a href="${proj.github}" target="_blank" class="proj-icon-btn"               title="GitHub">${githubSVG}</a>` : ""}
            </div>
          </div>
          ${proj.highlight ? `<div class="project-highlight">✦ ${proj.highlight}</div>` : ""}
          <div class="project-name">${proj.name}</div>
          <p class="project-desc">${proj.desc}</p>
          <div class="project-tags">
            ${proj.tech.map(tech => `<span class="tag">${tech}</span>`).join("")}
          </div>
          ${proj.demo ? `
            <div class="project-demo-strip">
              <a href="${proj.demo}" target="_blank" class="demo-strip-link">${demoSVG} Live Demo</a>
            </div>` : ""}
        </div>
      </div>
    </div>
  `;

    document.getElementById("projects-featured").innerHTML = featured.map((p, i) => makeCard(p, i)).join("");

    const restWrap = document.getElementById("projects-rest");
    restWrap.innerHTML = `<div class="row g-4" style="margin-top:1.5rem">${rest.map((p, i) => makeCard(p, featured.length + i)).join("")}</div>`;
    restWrap.style.display = "none";

    const btn = document.getElementById("show-more-btn");
    const moreLabel = currentLang === "ar"
        ? `عرض ${rest.length} مشاريع أخرى`
        : `Show ${rest.length} more projects`;
    btn.textContent = moreLabel;
    btn.onclick = () => {
        restWrap.style.display = "block";
        btn.style.display = "none";
        observeReveal();
    };
}

function renderExperience() {
    const e = t("experience");
    const subtitleEl = document.getElementById("exp-subtitle");
    const titleEl = document.getElementById("exp-title");
    subtitleEl.textContent = e.subtitle;
    titleEl.textContent = e.title;
    subtitleEl.classList.add("reveal-label");
    titleEl.classList.add("reveal-scale");

    const certSVG = `<svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>
  </svg>`;

    const certLabel = currentLang === "ar" ? "الشهادة ورابط التدريب" : "Certificate & Link";

    document.getElementById("timeline").innerHTML = e.items.map((item, idx) => `
    <div class="timeline-item reveal-timeline" style="animation-delay:${idx * 0.12}s">
      <div class="timeline-dot ${item.type}">${item.type === "work" ? "💼" : "🎓"}</div>
      <div class="timeline-content">
        <div class="timeline-header">
          <div>
            <div class="timeline-role">${item.role}</div>
            <div class="timeline-company">${item.company}</div>
          </div>
          <div class="timeline-meta">
            <span class="timeline-period">${item.period}</span>
            <span class="timeline-type ${item.type}">
              ${item.type === "work"
            ? (currentLang === "ar" ? "عمل" : "Work")
            : (currentLang === "ar" ? "تدريب" : "Training")}
            </span>
          </div>
        </div>
        <ul class="timeline-points">
          ${item.points.map(point => `<li>${point}</li>`).join("")}
        </ul>
        ${item.cert ? `
        <div class="cert-links">
          <a href="${item.cert}" target="_blank" class="cert-btn">${certSVG} ${certLabel}</a>
        </div>` : ""}
      </div>
    </div>
  `).join("");
}

function renderContact() {
    const c = t("contact");
    const subtitleEl = document.getElementById("contact-subtitle");
    const titleEl = document.getElementById("contact-title");
    subtitleEl.textContent = c.subtitle;
    titleEl.textContent = c.title;
    subtitleEl.classList.add("reveal-label");
    titleEl.classList.add("reveal-scale");
    document.getElementById("contact-description").textContent = c.description;

    document.getElementById("contact-info").innerHTML = c.info.map(i => `
    <div class="contact-info-item">
      <div class="contact-icon">${i.icon}</div>
      <div>
        <div class="contact-info-label">${i.label}</div>
        ${i.href
            ? `<a href="${i.href}" class="contact-info-value">${i.value}</a>`
            : `<span class="contact-info-value">${i.value}</span>`}
      </div>
    </div>
  `).join("");

    const cvTitle = document.getElementById("cv-cta-title");
    const cvDesc = document.getElementById("cv-cta-desc");
    if (cvTitle) cvTitle.textContent = currentLang === "ar" ? "سيرتي الذاتية" : "My Resume";
    if (cvDesc) cvDesc.textContent = currentLang === "ar"
        ? "تريد معرفة المزيد عن خبرتي ومهاراتي؟ اطّلع على سيرتي الذاتية الكاملة."
        : "Want to know more about my experience and skills? Check out my full CV.";
}

function renderFooter() {
    const f = t("footer");
    document.getElementById("footer-made").textContent = f.made;
    document.getElementById("footer-year").textContent = new Date().getFullYear();
    document.getElementById("footer-rights").textContent = f.rights;
}

function renderAll() {
    renderNav();
    renderHero();
    renderAbout();
    renderSkills();
    renderProjects();
    renderExperience();
    renderContact();
    renderFooter();
    observeReveal();
}

// ===========================
//   SCROLL ANIMATIONS
// ===========================
function observeReveal() {
    const allSelectors = ".reveal, .reveal-scale, .reveal-left, .reveal-right, .reveal-pop, .reveal-label, .word-split, .reveal-stat, .reveal-skill, .reveal-timeline";
    const observer = new IntersectionObserver(
        (entries) => entries.forEach(e => {
            if (e.isIntersecting) {
                const parent = e.target.closest('.row, .timeline, .about-stats-wrap, #skills-grid');
                if (parent) {
                    const siblings = [...parent.querySelectorAll(':scope > * > [class*="reveal"], :scope > [class*="reveal"]')];
                    const idx = siblings.indexOf(e.target);
                    if (idx > -1) {
                        e.target.style.animationDelay = `${idx * 0.1}s`;
                        e.target.style.transitionDelay = `${idx * 0.1}s`;
                    }
                }
                e.target.classList.add("visible");
            }
        }),
        { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(`${allSelectors}:not(.visible)`).forEach(el => observer.observe(el));
}

// ===========================
//   NAVBAR SCROLL + ACTIVE
// ===========================
function initNavbar() {
    const navbar = document.getElementById("navbar");
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {
        navbar.classList.toggle("scrolled", window.scrollY > 30);
        let current = "";
        sections.forEach(s => { if (window.scrollY >= s.offsetTop - 120) current = s.id; });
        navLinks.forEach(l => l.classList.toggle("active", l.dataset.section === current));
    });

    navLinks.forEach(link => {
        link.addEventListener("click", e => {
            e.preventDefault();
            document.getElementById(link.dataset.section)?.scrollIntoView({ behavior: "smooth" });
            closeMobileMenu();
        });
    });
}

// ===========================
//   MOBILE MENU
// ===========================
function initMobileMenu() {
    const hamburger = document.getElementById("hamburger");
    const mobileMenu = document.getElementById("mobile-menu");
    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("open");
        mobileMenu.classList.toggle("open");
        document.body.style.overflow = mobileMenu.classList.contains("open") ? "hidden" : "";
    });
    document.getElementById("close-menu").addEventListener("click", closeMobileMenu);
}
function closeMobileMenu() {
    document.getElementById("hamburger").classList.remove("open");
    document.getElementById("mobile-menu").classList.remove("open");
    document.body.style.overflow = "";
}

// ===========================
//   LANGUAGE TOGGLE
// ===========================
function initLang() {
    document.getElementById("lang-btn").addEventListener("click", () => {
        currentLang = currentLang === "en" ? "ar" : "en";
        localStorage.setItem("maha_lang", currentLang);
        document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
        document.documentElement.lang = currentLang;
        renderAll();
    });
}

// ===========================
//   INIT
// ===========================
document.addEventListener("DOMContentLoaded", () => {
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = currentLang;
    initTheme();
    renderAll();
    initNavbar();
    initMobileMenu();
    initLang();
});

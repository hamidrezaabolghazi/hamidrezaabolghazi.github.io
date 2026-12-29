export type Language = 'fa' | 'en';
export type ProjectCategory = 'creative' | 'technical';

export interface PortfolioProject {
  id: string;
  category: ProjectCategory;
  type: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  tools: string[];
  visual: string;
  status?: string;
  externalUrl?: string;
  videoUrl?: string;
  coverImage?: string;
}

export const APARAT_URL = 'https://www.aparat.com/Lohemat';
export const APARAT_VIDEO_URLS = {
  commercial: 'https://www.aparat.com/v/kdb77p3',
  education: 'https://www.aparat.com/v/lqj8t30',
  motion: 'https://www.aparat.com/v/mev39x9',
} as const;
export const PHONE_PRIMARY = '+989193166984';
export const PHONE_SECONDARY = '+989359188566';

export const projects: PortfolioProject[] = [
  {
    id: 'commercial-film', category: 'creative', type: 'FILM / COMMERCIAL',
    title: 'فیلم و محتوای تبلیغاتی', subtitle: 'روایت تصویری برای برندها و محصولات',
    description: 'تولید محتوای تبلیغاتی و معرفی محصول با تمرکز بر تصویربرداری، تدوین و انتقال روشن پیام برند.',
    details: ['تصویربرداری و طراحی قاب', 'تدوین و پرداخت نهایی', 'تولید محتوای مناسب شبکه‌های اجتماعی'],
    tools: ['Premiere Pro', 'Cinematography', 'Photoshop'], visual: 'visual-film', videoUrl: APARAT_VIDEO_URLS.commercial,
  },
  {
    id: 'education', category: 'creative', type: 'EDUCATION / SERIES',
    title: 'تولید محتوای آموزشی', subtitle: 'بیش از ۴۰۰ قسمت محتوای آموزشی',
    description: 'تجربه برنامه‌ریزی، فیلم‌برداری و تدوین مجموعه‌ای بیش از چهارصد قسمتی برای آموزش زبان انگلیسی.',
    details: ['تداوم بصری در مجموعه‌های چندقسمتی', 'تدوین ساختارمند محتوای آموزشی', 'مدیریت خروجی و تحویل پروژه'],
    tools: ['Premiere Pro', 'Cinematography', 'Production'], visual: 'visual-education', videoUrl: APARAT_VIDEO_URLS.education,
  },
  {
    id: 'motion', category: 'creative', type: 'MOTION / 2D',
    title: 'موشن‌گرافیک و انیمیشن دوبعدی', subtitle: 'حرکت، ریتم و انتقال مفهوم',
    description: 'تولید محتوای متحرک و گرافیک دوبعدی برای همراهی روایت و توضیح مفاهیم بصری.',
    details: ['طراحی و ترکیب عناصر گرافیکی', 'انیمیشن دوبعدی و کاراکتر', 'ترکیب تصویر، حرکت و صدا'],
    tools: ['After Effects', 'Illustrator', 'Character Animator'], visual: 'visual-motion', videoUrl: APARAT_VIDEO_URLS.motion,
  },
  {
    id: 'ai-visuals', category: 'creative', type: 'GENERATIVE AI',
    title: 'آزمایشگاه تصویر و ویدیو با AI', subtitle: 'توسعه ایده تا خروجی بصری',
    description: 'استفاده از ابزارهای هوش مصنوعی مولد برای ایده‌پردازی، تولید عناصر تصویری و توسعه جریان‌های کاری خلاقانه.',
    details: ['پژوهش و طراحی پرامپت', 'تولید و انتخاب خروجی‌های بصری', 'ترکیب خروجی AI با تدوین و پس‌تولید'],
    tools: ['ChatGPT', 'Gemini', 'AI Image / Video Tools'], visual: 'visual-ai',
  },
  {
    id: 'goodwork', category: 'technical', type: 'SOFTWARE / DATA',
    title: 'GOODWORK', subtitle: 'سامانه تحلیل داده و ساختار بازار رمزارز',
    description: 'سامانه تحلیلی بازار رمزارز با معماری مستقل Backend و Frontend. کد پروژه شامل دریافت و اعتبارسنجی داده‌های بازار، پردازش بلادرنگ، نمودار چندتایم‌فریمی و مجموعه‌ای از موتورهای تحلیل ساختار بازار است.',
    details: ['معماری دریافت داده، لایه پردازش و رابط تحلیلی', 'تحلیل Market Regime در 4H و Microstructure در 30m', 'پردازش Order Book، Trades و جریان سفارشات', 'مؤلفه‌های CVD، Absorption و WOBI', 'پنل‌های Backtest، Data Health و مدیریت موتورهای تحلیلی'],
    tools: ['Python', 'FastAPI', 'React', 'TypeScript', 'SQLite', 'WebSocket', 'Zustand', 'Lightweight Charts'], visual: 'visual-goodwork', status: 'در حال توسعه',
  },
  {
    id: 'kronos', category: 'technical', type: 'MT5 / MQL5',
    title: 'KRONOS', subtitle: 'زیرساخت بررسی داده واقعی MetaTrader 5',
    description: 'پروژه تحقیق و توسعه برای اعتبارسنجی داده واقعی MetaTrader 5، نرمال‌سازی زمان، بررسی اختلاف ساعت سرور و سیستم محلی و آزمایش مسیر استنتاج مدل روی داده‌های بازار.',
    details: ['توسعه ابزارهای MQL5 برای عیب‌یابی محیط MT5', 'بررسی زمان سرور، زمان محلی و نرمال‌سازی UTC', 'اعتبارسنجی ساختار OHLC و داده‌های ورودی', 'آزمایش Inference با داده واقعی بازار'],
    tools: ['MQL5', 'MetaTrader 5', 'Data Diagnostics'], visual: 'visual-kronos', status: 'در حال توسعه',
  },
  {
    id: 'local-ai', category: 'technical', type: 'LOCAL AI / LLM',
    title: 'هوش مصنوعی محلی و ارزیابی LLM', subtitle: 'راه‌اندازی و ارزیابی مدل‌های محلی',
    description: 'آزمایش مدل‌های زبانی محلی، کار با مدل‌های Quantized و ارزیابی عملکرد و توانایی استدلال آن‌ها در وظایف تخصصی.',
    details: ['راه‌اندازی مدل با Ollama', 'بررسی مدل‌های GGUF و Quantization', 'طراحی آزمون و ارزیابی خروجی مدل'],
    tools: ['Ollama', 'GGUF', 'ChatGPT', 'Gemini'], visual: 'visual-ai-lab',
  },
  {
    id: 'quant-research', category: 'technical', type: 'QUANTITATIVE RESEARCH',
    title: 'پژوهش کمّی معاملات', subtitle: 'پژوهش و آزمون سیستم‌های معاملاتی',
    description: 'پژوهش مستقل درباره تحلیل کمی بازار، ساختار بک‌تست و ارزیابی الگوریتم‌ها و داده‌های مالی.',
    details: ['تحلیل داده‌های سری زمانی', 'طراحی چارچوب آزمایش استراتژی', 'بررسی Market Regime و Microstructure'],
    tools: ['Python', 'Financial Data Analysis', 'Backtesting'], visual: 'visual-quant', status: 'پژوهش و توسعه',
  },
];

export const experience = [
  { id: 'spad', role: 'فیلم‌بردار و تدوینگر', company: 'Spad Automation Mehr', period: '۱۴۰۳ تا ۱۴۰۴', location: 'همکاری تمام‌وقت', description: 'فیلم‌برداری و تدوین ویدیوهای تبلیغاتی و معرفی محصولات صنعتی و تولید محتوای ویدیویی برای شبکه‌های اجتماعی، به‌ویژه اینستاگرام.' },
  { id: 'stage', role: 'تدوینگر و فیلم‌بردار', company: 'مؤسسه فرهنگی آموزشی استیج', period: '۱۴۰۳ تا ۱۴۰۴', location: 'تهران', description: 'نظارت بر فرایند تولید محتوای ویدیویی، اجرای فیلم‌برداری و تدوین محتوای تبلیغاتی، آموزشی و پوشش رویدادها.' },
  { id: 'rafiei', role: 'تدوینگر و فیلم‌بردار', company: 'کلینیک زبان رفیعی', period: '۱۴۰۲ تا ۱۴۰۳', location: 'تهران', description: 'فیلم‌برداری و تدوین بیش از ۴۰۰ قسمت از دوره‌های آموزش زبان انگلیسی و تولید محتوای شبکه‌های اجتماعی.' },
  { id: 'raymon', role: 'مدیر تولید محتوا', company: 'استودیو رایمون', period: '۱۴۰۱ تا ۱۴۰۲', location: 'تهران', description: 'مدیریت و برنامه‌ریزی تولید محتوا، فیلم‌برداری و تدوین ویدیوهای تبلیغاتی، معرفی و آموزشی.' },
  { id: 'youth', role: 'فیلم‌ساز مستقل', company: 'انجمن سینمای جوانان ایران', period: '۱۳۹۳ تا ۱۳۹۸', location: 'همدان', description: 'تولید فیلم کوتاه مستقل و فعالیت در زمینه کارگردانی، نویسندگی و تدوین؛ حضور در جشنواره‌های سینمایی.' },
];

export const skills = [
  { title: 'تدوین و تولید تصویر', items: ['Adobe Premiere Pro', 'Video Editing', 'Cinematography', 'Commercial Production', 'Educational Video', 'Photography'] },
  { title: 'موشن و طراحی', items: ['After Effects · Intermediate', 'Motion Graphics · Intermediate', '2D Animation · Intermediate', 'Photoshop', 'Illustrator', 'Character Animator'] },
  { title: 'هوش مصنوعی', items: ['ChatGPT', 'Google Gemini', 'Ollama', 'Generative Image & Video', 'Prompt Design'] },
  { title: 'صدا و موسیقی', items: ['FL Studio', 'Steinberg Cubase', 'Music Composition', 'Electronic Music'] },
  { title: 'توسعه نرم‌افزار', items: ['Python', 'JavaScript', 'TypeScript', 'React', 'FastAPI', 'SQLite', 'MQL5'] },
  { title: 'تحلیل بازارهای مالی', items: ['Quantitative Analysis', 'Market Microstructure', 'Order Flow', 'Backtesting', 'Market Regime'] },
  { title: 'زبان‌ها', items: ['فارسی · زبان مادری', 'English · Intermediate'] },
];

export const copy = {
  fa: {
    nav: [{ label: 'خانه', id: 'home' }, { label: 'نمونه‌کارها', id: 'work' }, { label: 'پروژه‌های فنی', id: 'projects' }, { label: 'درباره من', id: 'about' }, { label: 'سوابق', id: 'experience' }],
    availability: 'آماده همکاری دورکاری و پروژه‌ای',
    heroKicker: 'فیلم‌ساز · خالق محتوای دیجیتال · توسعه‌دهنده',
    heroTitle1: 'تصویر را', heroTitle2: 'روایت می‌کنم؛', heroTitle3: 'سیستم را می‌سازم.',
    heroText: 'ترکیب فیلم‌سازی، تدوین و تولید خلاقانه با هوش مصنوعی؛ در کنار طراحی و توسعه سیستم‌های نرم‌افزاری و تحلیلی.',
    viewWork: 'مشاهده نمونه‌کارها', contact: 'ارتباط و همکاری',
    stat1: 'قسمت آموزشی تدوین‌شده', stat2: 'حوزه تخصصی مکمل', stat3: 'سال فعالیت مستقل سینمایی',
    workEyebrow: 'نمونه‌کارهای منتخب', workTitle: 'از قاب سینما تا تصویر مولد', workText: 'مجموعه‌ای از حوزه‌های تولید تصویری و خلاقانه؛ نمونه‌های اختصاصی به‌تدریج به این بخش اضافه می‌شوند.',
    all: 'همه', creative: 'هنری و تصویری', technical: 'فنی و نرم‌افزاری', openArchive: 'مشاهده آرشیو آثار در آپارات',
    details: 'جزئیات پروژه', technologies: 'ابزارها و فناوری‌ها',
    projectsEyebrow: 'توسعه مستقل', projectsTitle: 'مهندسی در کنار خلاقیت', projectsText: 'پروژه‌های مستقل در حوزه نرم‌افزار، داده، هوش مصنوعی و تحلیل بازارهای مالی.',
    aboutEyebrow: 'آشنایی', aboutTitle: 'یک مسیر، چند زبان برای ساختن', aboutText: 'من حمیدرضا ابوالقاضی هستم؛ فعالیت حرفه‌ای‌ام از فیلم‌سازی، تصویربرداری و تدوین آغاز شده و در ادامه به موشن‌گرافیک، تولید محتوای دیجیتال و ابزارهای هوش مصنوعی گسترش پیدا کرده است. در سال‌های اخیر، هم‌زمان روی توسعه نرم‌افزار و سیستم‌های تحلیل داده و بازارهای مالی نیز کار کرده‌ام. وجه مشترک این مسیرها برای من، تبدیل یک ایده یا مسئله به خروجی قابل مشاهده و قابل استفاده است.',
    educationTitle: 'تحصیلات و آموزش', degree: 'کارشناسی سینما · گرایش فیلم‌سازی', university: 'دانشگاه فرهنگ و هنر · ۱۳۹۳ تا ۱۳۹۶ · معدل ۱۷', course: 'دوره جامع فیلم‌سازی', courseOrg: 'انجمن سینمای جوانان ایران · مهر ۱۳۹۱',
    skillsEyebrow: 'مهارت‌ها', skillsTitle: 'ابزارها و توانایی‌ها',
    expEyebrow: 'سوابق کاری', expTitle: 'مسیر حرفه‌ای',
    contactEyebrow: 'همکاری', contactTitle: 'برای ساختن چیزی خوب، گفت‌وگو کنیم.', contactText: 'برای همکاری دورکاری، پروژه‌های تدوین و تولید محتوا، موشن‌گرافیک یا پروژه‌های فنی و نرم‌افزاری در دسترس هستم.',
    call: 'تماس', aparat: 'نمونه‌کارها در آپارات', footer: 'طراحی و توسعه شخصی', backTop: 'بازگشت به بالا', close: 'بستن',
    education: 'تحصیلات', language: 'فارسی',
  },
  en: {
    nav: [{ label: 'Home', id: 'home' }, { label: 'Selected Work', id: 'work' }, { label: 'Tech Projects', id: 'projects' }, { label: 'About', id: 'about' }, { label: 'Experience', id: 'experience' }],
    availability: 'Available for remote & freelance work',
    heroKicker: 'FILMMAKER · DIGITAL CREATOR · DEVELOPER',
    heroTitle1: 'I shape', heroTitle2: 'visual stories;', heroTitle3: 'I build systems.',
    heroText: 'A mix of filmmaking, editing and AI-assisted creative production, alongside software development and analytical systems.',
    viewWork: 'Explore selected work', contact: 'Get in touch',
    stat1: 'educational episodes edited', stat2: 'complementary disciplines', stat3: 'years of independent filmmaking',
    workEyebrow: 'SELECTED WORK', workTitle: 'From cinema frames to generative visuals', workText: 'A selection of visual and creative disciplines. Individual case studies will be added progressively.',
    all: 'All', creative: 'Creative', technical: 'Technical', openArchive: 'View work archive on Aparat',
    details: 'Project details', technologies: 'Tools & technologies',
    projectsEyebrow: 'INDEPENDENT DEVELOPMENT', projectsTitle: 'Engineering meets creativity', projectsText: 'Independent work across software, data, AI and financial-market analysis.',
    aboutEyebrow: 'ABOUT', aboutTitle: 'One path, multiple ways to make', aboutText: 'I’m Hamid Reza Abolghazi. My professional path began in filmmaking, cinematography and editing, and expanded into motion graphics, digital content and AI tools. In recent years, I have also worked on software development, data systems and financial-market analysis. What connects these disciplines is the process of turning an idea or a problem into something tangible and useful.',
    educationTitle: 'Education & Training', degree: 'B.A. in Cinema · Film Directing / Filmmaking', university: 'University of Culture and Art · 1393–1396 SH · GPA 17/20', course: 'Comprehensive Filmmaking Course', courseOrg: 'Iranian Youth Cinema Society · October 2012',
    skillsEyebrow: 'CAPABILITIES', skillsTitle: 'Tools & capabilities',
    expEyebrow: 'EXPERIENCE', expTitle: 'Professional experience',
    contactEyebrow: 'LET’S COLLABORATE', contactTitle: 'Let’s make something meaningful.', contactText: 'Available for remote collaborations, editing and content production, motion graphics, and selected technical projects.',
    call: 'Call', aparat: 'Portfolio on Aparat', footer: 'Designed & developed independently', backTop: 'Back to top', close: 'Close', education: 'Education', language: 'English',
  },
};

import data from "./data.json";

export type Lang = "tr" | "en";
export type Area = "security" | "backend" | "mobile" | "web" | "ai";
export type Project = {
  id: string;
  name: string;
  subtitle: string;
  kind: string;
  desc: string;
  techs: string[];
  areas: string[];
  links: { label: string; url: string }[];
  upcoming?: boolean;
};

const ui = {
  tr: {
    nav: [
      ["#about", "Hakkımda"],
      ["#skills", "Teknolojiler"],
      ["#experience", "Deneyim"],
      ["#projects", "Projeler"],
      ["#contact", "İletişim"],
    ],
    skip: "İçeriğe geç",
    menu: "Menü",
    theme: "Açık veya koyu temaya geç",
    otherLang: "English",
    hello: "Merhaba, ben",
    intro:
      "Backend servisleri geliştiriyorum, sonra onları bir saldırgan gibi deneyip bulduğum açıkları kapatıyorum. Doğuş Üniversitesi Yazılım Mühendisliği 4. sınıf öğrencisiyim.",
    seeProjects: "Projeleri gör",
    contactMe: "İletişime geç",
    cv: "CV indir",
    cvFile: "/cv/Yagmur_Erol_CV_TR.pdf",
    photoAlt: "Yağmur Erol'un portre fotoğrafı",
    projects: "Projeler",
    projectsLead: "Staj, ekip ve kişisel projelerim.",
    filterLabel: "Projeleri alana göre filtrele",
    areas: { all: "Hepsi", security: "Güvenlik", backend: "Backend", mobile: "Mobil", web: "Web", ai: "Yapay zekâ" },
    count: (n: number) => `${n} proje gösteriliyor`,
    privateRepo: "Kaynak kodu gizli",
    upcoming: "Yakında",
    experience: "Deneyim",
    programs: "Programlar ve topluluklar",
    skills: "Teknolojiler",
    about: "Hakkımda",
    facts: {
      education: "Eğitim",
      school: "Doğuş Üniversitesi",
      degree: "Yazılım Mühendisliği Lisans, 2023 – devam ediyor",
      location: "Konum",
      city: "İstanbul",
      country: "Türkiye",
      languages: "Diller",
      languageList: [["Türkçe", "Ana dil"], ["İngilizce", "B1 okuma ve dinleme, A2 konuşma ve yazma"]],
      openTo: "Staj ve junior pozisyonlara açığım",
    },
    contact: "İletişim",
    copy: "E-postayı kopyala",
    copied: "Kopyalandı",
    copyFailed: "Kopyalanamadı, adresi elle seç",
    toTop: "Başa dön",
  },
  en: {
    nav: [
      ["#about", "About"],
      ["#skills", "Technologies"],
      ["#experience", "Experience"],
      ["#projects", "Projects"],
      ["#contact", "Contact"],
    ],
    skip: "Skip to content",
    menu: "Menu",
    theme: "Switch between light and dark theme",
    otherLang: "Türkçe",
    hello: "Hello, I'm",
    intro:
      "I build backend services, then test them the way an attacker would and fix what I find. I am a senior Software Engineering student at Doğuş University.",
    seeProjects: "View projects",
    contactMe: "Contact me",
    cv: "Download CV",
    cvFile: "/cv/Yagmur_Erol_CV_EN.pdf",
    photoAlt: "Portrait photo of Yağmur Erol",
    projects: "Projects",
    projectsLead: "Internship, team and personal projects.",
    filterLabel: "Filter projects by area",
    areas: { all: "All", security: "Security", backend: "Backend", mobile: "Mobile", web: "Web", ai: "AI" },
    count: (n: number) => `Showing ${n} project${n === 1 ? "" : "s"}`,
    privateRepo: "Private source code",
    upcoming: "Coming soon",
    experience: "Experience",
    programs: "Programs and communities",
    skills: "Technologies",
    about: "About me",
    facts: {
      education: "Education",
      school: "Doğuş University",
      degree: "B.Sc. Software Engineering, 2023 – present",
      location: "Location",
      city: "İstanbul",
      country: "Türkiye",
      languages: "Languages",
      languageList: [["Turkish", "Native"], ["English", "B1 reading and listening, A2 speaking and writing"]],
      openTo: "Open to internships and junior roles",
    },
    contact: "Contact",
    copy: "Copy email",
    copied: "Copied",
    copyFailed: "Could not copy, select the address instead",
    toTop: "Back to top",
  },
};

export const demoText = {
  tr: {
    title: "Adresteki numarayı değiştir",
    lead: "Elif olarak giriş yaptın, hesabın 1042. Başka bir numara seç ve sunucunun ne yaptığına bak. Bu açığın adı IDOR; Lite Banka'da bulup kapattığım açıklardan biri.",
    pick: "İstenen hesap",
    own: "senin",
    toggle: "Sunucuda yetki kontrolü",
    on: "Açık",
    off: "Kapalı",
    request: "İstek",
    response: "Yanıt",
    owner: "Hesap sahibi",
    balance: "Bakiye",
    denied: "Bu hesabı görme yetkin yok.",
    explainOwn: "Kendi hesabını görüyorsun. Buraya kadar sorun yok.",
    explainLeak: "Açık bulundu: sunucu hesabın kime ait olduğuna bakmadı, başkasının bakiyesi göründü.",
    explainSafe: "Açık kapandı: sunucu hesabın sana ait olmadığını gördü ve isteği reddetti.",
    note: "Bu bir simülasyon, hesaplar ve kişiler uydurma.",
  },
  en: {
    title: "Change the number in the address",
    lead: "You are signed in as Elif and your account is 1042. Pick another number and watch what the server does. This flaw is called IDOR, one of those I found and fixed in Lite Banka.",
    pick: "Requested account",
    own: "yours",
    toggle: "Server-side access check",
    on: "On",
    off: "Off",
    request: "Request",
    response: "Response",
    owner: "Account holder",
    balance: "Balance",
    denied: "You are not allowed to view this account.",
    explainOwn: "You are looking at your own account. Nothing wrong so far.",
    explainLeak: "Flaw found: the server never checked who owns the account, so someone else's balance leaked.",
    explainSafe: "Flaw closed: the server saw that the account is not yours and refused the request.",
    note: "This is a simulation. The accounts and people are made up.",
  },
};

const skills = {
  tr: [
    ["Uygulama güvenliği", ["Burp Suite", "OWASP Top 10", "IDOR / SQLi / XSS analizi", "Postman API testi", "Girdi doğrulama", "Ağ savunması", "Tehdit analizi", "SOC / SIEM temelleri"]],
    ["Backend", ["C#", ".NET Web API", ".NET Core", "Java", "Spring Boot", "Spring MVC", "Spring Data", "Spring Security", "Python", "C", "C++", "RESTful API", "Mikroservis mimarisi"]],
    ["Veritabanı, bulut ve araçlar", ["SQL Server", "PostgreSQL", "Firebase", "Gemini API", "Google Maps API", "Git ve GitHub", "Linux", "Docker / Kubernetes temelleri", "Sentry"]],
    ["Mobil ve arayüz", ["Flutter", "Dart", "Android (Java / Kotlin)", "React Native", "Angular", "TypeScript", "JavaScript", "HTML ve CSS", "Tailwind CSS", "Figma"]],
  ],
  en: [
    ["Application security", ["Burp Suite", "OWASP Top 10", "IDOR / SQLi / XSS analysis", "Postman API testing", "Input validation", "Network defense", "Threat analysis", "SOC / SIEM fundamentals"]],
    ["Backend", ["C#", ".NET Web API", ".NET Core", "Java", "Spring Boot", "Spring MVC", "Spring Data", "Spring Security", "Python", "C", "C++", "RESTful APIs", "Microservices architecture"]],
    ["Databases, cloud and tools", ["SQL Server", "PostgreSQL", "Firebase", "Gemini API", "Google Maps API", "Git and GitHub", "Linux", "Docker / Kubernetes basics", "Sentry"]],
    ["Mobile and frontend", ["Flutter", "Dart", "Android (Java / Kotlin)", "React Native", "Angular", "TypeScript", "JavaScript", "HTML and CSS", "Tailwind CSS", "Figma"]],
  ],
} as Record<Lang, [string, string[]][]>;

const programs = {
  tr: [
    ["community", "GDG On Campus Doğuş", "Mobil Takım Üyesi", "Ocak 2026 – Ekim 2026"],
    ["security", "Akbank Gençlik Akademisi", "Siber Güvenlik Analisti eğitimi", "Ocak 2026 – Haziran 2026"],
    ["lock", "CyberRise Women", "Siber güvenlik eğitimi", "2026"],
    ["network", "Cisco Networking Academy", "Ağ teknisyenliği ve siber güvenlik", ""],
    ["terminal", "SGA2 ve Linux Unhatched", "Linux temelleri", "2026"],
  ],
  en: [
    ["community", "GDG On Campus Doğuş", "Mobile Team Member", "January 2026 – October 2026"],
    ["security", "Akbank Youth Academy", "Cybersecurity Analyst Trainee", "January 2026 – June 2026"],
    ["lock", "CyberRise Women", "Cybersecurity training", "2026"],
    ["network", "Cisco Networking Academy", "Network Technician and CyberSec", ""],
    ["terminal", "SGA2 and Linux Unhatched", "Linux fundamentals", "2026"],
  ],
} as Record<Lang, [string, string, string, string][]>;

export function getContent(lang: Lang) {
  const { about: aboutText, role, contactDesc, experiences, projects } = data[lang];
  return {
    ...ui[lang], aboutText, role, contactDesc, experiences, projectList: projects as Project[], skillGroups: skills[lang], programList: programs[lang] };
}

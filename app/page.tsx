'use client';

import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Mail, 
  Terminal, 
  Database, 
  ArrowRight,
  Menu,
  X,
  Layers,
  Lock,
  Clock
} from 'lucide-react';

export default function Home() {
  const [lang, setLang] = useState<'tr' | 'en'>('tr');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Typewriter text
  const fullText = 'const developer = "Yağmur Erol";';
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (!isDeleting && displayText.length < fullText.length) {
      timer = setTimeout(() => {
        setDisplayText(fullText.slice(0, displayText.length + 1));
      }, 90);
    } else if (!isDeleting && displayText.length === fullText.length) {
      timer = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && displayText.length > 0) {
      timer = setTimeout(() => {
        setDisplayText(fullText.slice(0, displayText.length - 1));
      }, 45);
    } else {
      timer = setTimeout(() => setIsDeleting(false), 45);
    }
    return () => clearTimeout(timer);
  }, [displayText, isDeleting]);

  // Çok dilli içerik sözlüğü
  const content = {
    tr: {
      role: "Backend Geliştirici & Uygulama Güvenliği",
      aboutTitle: "Hakkımda",
      aboutP1: "Doğuş Üniversitesi Yazılım Mühendisliği 4. sınıf öğrencisi olarak backend geliştirme ve uygulama güvenliği alanlarında uzmanlaşmayı hedefliyorum. Intertech, VakıfBank ve Ulutek Teknopark stajlarımda .NET, C#, SQL Server ve PostgreSQL ile katmanlı web servisleri geliştirdim.",
      aboutP2: "Burp Suite ve Postman ile IDOR, SQLi ve XSS gibi güvenlik açıklarını tespit edip backend katmanında çözümledim. Akbank Gençlik Akademisi ve Cisco eğitimleriyle teorik altyapımı güçlendirdim.",
      aboutP3: "Öğrenmeye ve araştırmaya tutkulu, analitik düşünmeyi seven biriyim. Teknik odağımı düzenli spor yaparak, yüzerek ve doğayla iç içe kalarak dengeliyorum. Amacım, güvenli ve yüksek performanslı mimariler inşa ederken çalıştığım ekiplere dinamik bir katkı sunmak.",
      techTitle: "Teknolojiler",
      expTitle: "Deneyim",
      projTitle: "Projeler",
      contactTitle: "İletişim",
      contactSub: "Benimle İletişime Geçin",
      contactDesc: "Backend geliştirme, staj, yazılım geliştirici pozisyonları ve proje iş birlikleri için benimle doğrudan iletişime geçebilirsiniz.",
      sendMail: "E-posta Gönder",
      viewProfile: "Profili Ziyaret Et",
      viewProjects: "Projeleri Gör",
      privateRepo: "Kaynak kodu gizli",
      upcomingRepo: "Yakında",
      eduTitle: "Eğitim ve Sertifika Programları",
      eduBadge: "Eğitim & Sertifikalar",
      menuItems: ["Hakkımda", "Teknolojiler", "Deneyim", "Projeler", "İletişim"],
      experiences: [
        {
          badge: "Backend & Mobil Geliştirme",
          role: "Software Developer",
          company: "Ulutek Teknopark",
          date: "20/07/2026 – 01/09/2026",
          desc: "VetTrack projesi kapsamında veteriner klinik süreçlerini dijitalleştiren kapsamlı mobil ve backend sistem mimarisinde görev aldım.",
          bullets: [
            "Spring Boot mimarisi kullanarak ölçeklenebilir ve katmanlı RESTful backend servisleri geliştirdim.",
            "Flutter ile pet sahipleri ve klinikler için mobil öncelikli kullanıcı arayüzleri inşa ettim.",
            "Gemini API entegrasyonu ile evcil hayvan sağlığına yönelik akıllı öneri ve analiz modülünü sisteme dahil ettim.",
            "Firebase App Distribution ve anlık bildirim (notification) servisleriyle operasyonel süreçleri optimize ettim."
          ]
        },
        {
          badge: "Backend & Güvenlik Stajı",
          role: "Software Engineer",
          company: "VakıfBank",
          date: "12/01/2026 – 06/02/2026",
          desc: "Lite Banka projesinde katmanlı web bankacılığı backend servisleri ve uygulama güvenliği analizleri üzerinde çalıştım.",
          bullets: [
            "Angular, .NET Web API ve SQL Server teknolojileriyle katmanlı mimaride bankacılık işlemlerini geliştirdim.",
            "Hesap yönetimi, para transferleri ve kullanıcı doğrulama süreçleri için güvenli RESTful uç noktalar oluşturdum.",
            "Burp Suite ve Postman ile IDOR, SQL Injection ve XSS gibi 11 kritik web açığını analiz edip raporladım.",
            "Giriş doğrulamaları (input validation) ve backend yetkilendirme kontrolleri ile tespit edilen güvenlik zafiyetlerini giderdim."
          ]
        },
        {
          badge: "Mobil & Backend Entegrasyonu",
          role: "Software Engineer Intern",
          company: "Intertech",
          date: "04/08/2025 – 12/09/2025",
          desc: "Chatbot mobil bankacılık projesinde mobil arayüz etkileşimleri ve arka plan servis akışları üzerine geliştirmeler yaptım.",
          bullets: [
            "Android mobil platformunda chatbot kullanıcı arayüzü ve diyalog akışlarını geliştirdim.",
            "Agent Backend mimarisinde mesajlaşma kuyrukları, agent operasyonları ve servis entegrasyonlarını yürüttüm.",
            "Python tabanlı modül tasarımları ve test odaklı geliştirme (TDD) adımlarını uyguladım."
          ]
        }
      ],
      projects: [
        {
          tag: "API Güvenliği",
          title: "Radde – REST API Yetki Testi Aracı",
          desc: "REST API'lerdeki yetki açıklarını otomatik arayan güvenlik testi aracı. Kullanıcının erişmemesi gereken kayıt ve işlemlere ulaşıp ulaşamadığını, iş akışının adımlarını da hesaba katarak denetler (OWASP BOLA ve BFLA). Ayşe Nur Kendirci ile iki kişilik ekip projesi.",
          techs: ["Python", "FastAPI", "OpenAPI", "pytest", "React", "Docker"],
          upcoming: true,
          links: []
        },
        {
          tag: "Siber Güvenlik & Yapay Zekâ",
          title: "AI-Guard – Çevrim İçi Sınav Güvenliği",
          desc: "Çevrim içi sınavlar için sıfır güven yaklaşımına dayalı, görüntü işleme destekli risk değerlendirme platformu. Beş kişilik ekipte Windows güvenlik ajanı, sıfır güven bileşenleri, Docker ortamı ve güvenlik testleri üzerinde çalıştım.",
          techs: [".NET 8", "React", "Python", "PostgreSQL", "Docker"],
          links: [{ label: "Repoyu Gör", url: "https://github.com/AI-Guard-Team/ai-guard" }]
        },
        {
          tag: "Android & Spring Boot",
          title: "Memory Lane – Dijital Anı Defteri",
          desc: "Anıları fotoğraf, duygu ve konumla saklayan Android uygulaması ve REST API. Zaman çizelgesi, harita, takvim ve Türkçe arama içerir; her hesap yalnızca kendi verisini görür. Dört kişilik ekiple, kod incelemesi ve CI süreciyle geliştirildi.",
          techs: ["Java", "Android", "Spring Boot", "PostgreSQL", "Flyway", "CI"],
          links: [{ label: "Repoyu Gör", url: "https://github.com/software-lecture-labs/memory-lane" }]
        },
        {
          tag: "Kurumsal Web Sitesi",
          title: "Lojistik Firması Web Sitesi",
          desc: "Uluslararası taşımacılık yapan bir firma için dört dilli kurumsal site. Palet yerleşim hesabı, güzergâh haritası, sefer planlayıcı ve WhatsApp'a hazır mesaj gönderen teklif formu içerir.",
          techs: ["HTML5", "CSS3", "JavaScript", "Node.js", "Playwright"],
          links: []
        },
        {
          tag: ".NET Web API & AppSec",
          title: "Lite Banka – Secure Web Banking",
          desc: "Katmanlı web bankacılığı prototipi. Burp Suite ve Postman ile IDOR, SQLi ve transfer bypass dahil 11 kritik güvenlik açığı analiz edilip backend katmanında çözüldü. Güncel sürümde iki adımlı doğrulama, HttpOnly çerezli oturum, hesap kilidi ve günlük transfer limiti bulunur.",
          techs: [".NET Web API", "Angular", "SQL Server", "Burp Suite", "OWASP"],
          links: [{ label: "Backend", url: "https://github.com/Yagmurerol/BankLite.Api" }, { label: "Arayüz", url: "https://github.com/Yagmurerol/banklite-client" }, { label: "Açıklı Eğitim Sürümü", url: "https://github.com/Yagmurerol/BankLite.Api---vulnerable" }]
        },
        {
          tag: "Spring Boot & Flutter",
          title: "VetTrack – Pet Health Management",
          desc: "Veteriner klinikleri ve evcil hayvan sahipleri için mobil ve web platformu. Ziyaret, tedavi ve aşı takibi, Firebase bildirimleri ve Gemini destekli bilgilendirme asistanı içerir. Ulutek stajında ekip çalışmasıyla geliştirildi.",
          techs: ["Spring Boot", "Flutter", "Gemini API", "Firebase", "PostgreSQL"],
          links: [{ label: "Repoyu Gör", url: "https://github.com/Yagmurerol/VetTrack" }]
        },
        {
          tag: "Yapay Zekâ & Sürdürülebilirlik",
          title: "EcoGrab – Food Waste Reduction Platform",
          desc: "Gıda israfını önlemeye yönelik restoran ve müşteri platformu. Google Maps lokasyon entegrasyonu, arka plan rezervasyon servisleri ve Gemini AI chatbot öneri modülü barındırır.",
          techs: ["Flutter", ".NET Core", "SQL Server", "Google Maps", "Gemini AI"],
          links: [{ label: "Repoyu Gör", url: "https://github.com/Yagmurerol/food_waste_platform" }]
        },
        {
          tag: "C# & .NET Mimarisi",
          title: "HeyDOU – School Campus Website",
          desc: "Üniversite öğrencilerinin akademik ve sosyal ihtiyaçlarını tek merkezde toplayan web tabanlı dijital asistan. Akademik takvim filtreleme, duyuru, yemekhane ve oylama servisleri içerir.",
          techs: ["C#", "ASP.NET Core MVC", "Entity Framework Core", "SQL Server", "HTML/JS"],
          links: [{ label: "Repoyu Gör", url: "https://github.com/Yagmurerol/Heydou_kamp-s" }]
        },
        {
          tag: "Flutter & Mobil Bankacılık",
          title: "interBank – Chatbot'lu Mobil Bankacılık",
          desc: "Intertech stajında ekipçe geliştirilen, sohbet asistanlı mobil bankacılık uygulaması prototipi. Projede QR ile işlem akışı, QR'ın sohbet ekranına bağlanması ve oturum yönetimi üzerinde çalıştım.",
          techs: ["Flutter", "Dart", "REST API", "QR"],
          links: [{ label: "Repoyu Gör", url: "https://github.com/Yagmurerol/interBank" }]
        },
        {
          tag: "Python & Yapay Zekâ Agent",
          title: "Mobil Asistan Agent – Bankacılık Asistanı",
          desc: "Mobil bankacılık sohbet asistanının arka planında çalışan çoklu agent sistemi. Intertech stajında ekipçe geliştirildi; agent yapısı, yönlendirme ve prompt tasarımı üzerinde çalıştım.",
          techs: ["Python", "FastAPI", "LangGraph", "MCP"],
          links: []
        },
        {
          tag: "C# & Masaüstü",
          title: "Sinema Rezervasyon Sistemi",
          desc: "Film ve seans yönetimi, koltuk seçimi ve rezervasyon takibi yapan masaüstü uygulaması. Müşteri ve yönetici için ayrı ekranlar içerir.",
          techs: ["C#", "Windows Forms", ".NET Framework"],
          links: [{ label: "Repoyu Gör", url: "https://github.com/Yagmurerol/Algoritma-Analizi" }]
        }
      ]
    },
    en: {
      role: "Backend Developer & Application Security",
      aboutTitle: "About Me",
      aboutP1: "As a senior Software Engineering student at Doğuş University, I specialize in backend development and application security. During my internships at Intertech, VakıfBank, and Ulutek Teknopark, I developed layered web services using .NET, C#, SQL Server, and PostgreSQL.",
      aboutP2: "Using Burp Suite and Postman, I identified and resolved critical vulnerabilities including IDOR, SQL Injection, and XSS at the backend architecture level. I reinforced my foundational knowledge through Akbank Youth Academy and Cisco programs.",
      aboutP3: "Passionate about continuous learning and analytical problem solving. I maintain a balanced lifestyle through swimming, sports, and nature. My goal is to build secure, robust, and high-performance architectures while contributing dynamically to engineering teams.",
      techTitle: "Technologies",
      expTitle: "Experience",
      projTitle: "Projects",
      contactTitle: "Contact",
      contactSub: "Get In Touch",
      contactDesc: "Feel free to reach out for backend development opportunities, internships, software engineer roles, or project collaborations.",
      sendMail: "Send Email",
      viewProfile: "Visit Profile",
      viewProjects: "View Projects",
      privateRepo: "Private source code",
      upcomingRepo: "Coming soon",
      eduTitle: "Education & Certifications",
      eduBadge: "Education & Programs",
      menuItems: ["About", "Technologies", "Experience", "Projects", "Contact"],
      experiences: [
        {
          badge: "Backend & Mobile Engineering",
          role: "Software Developer",
          company: "Ulutek Teknopark",
          date: "20/07/2026 – 01/09/2026",
          desc: "Contributed to VetTrack, an end-to-end pet healthcare and clinic workflow digital management platform.",
          bullets: [
            "Designed and implemented scalable, layered RESTful backend microservices with Spring Boot.",
            "Constructed mobile-first user interfaces for pet owners and veterinarians using Flutter.",
            "Integrated Gemini API to deliver AI-powered health recommendations and automated insights.",
            "Optimized clinic notifications and distribution processes using Firebase App Distribution."
          ]
        },
        {
          badge: "Backend & AppSec Intern",
          role: "Software Engineer",
          company: "VakıfBank",
          date: "12/01/2026 – 06/02/2026",
          desc: "Engineered web banking services and conducted application penetration testing within Lite Banka.",
          bullets: [
            "Developed core banking modules with Angular, .NET Web API, and Microsoft SQL Server.",
            "Implemented secure RESTful endpoints for account management, transfers, and authentication.",
            "Discovered and documented 11 critical web vulnerabilities including IDOR, SQLi, and XSS using Burp Suite and Postman.",
            "Remediated security issues via strict input validation and backend authorization controls."
          ]
        },
        {
          badge: "Mobile & Backend Intern",
          role: "Software Engineer Intern",
          company: "Intertech",
          date: "04/08/2025 – 12/09/2025",
          desc: "Worked on conversational banking assistant interface and backend integration workflows.",
          bullets: [
            "Enhanced mobile chatbot interface and interaction flows on Android.",
            "Constructed message routing queues, agent operations, and backend microservices.",
            "Applied Python module design and Test-Driven Development (TDD) best practices."
          ]
        }
      ],
      projects: [
        {
          tag: "API Security",
          title: "Radde – REST API Authorization Testing Tool",
          desc: "Security testing tool that automatically looks for authorization flaws in REST APIs. It checks whether users can reach records and actions they should not, taking workflow steps into account (OWASP BOLA and BFLA). A two-person project with Ayşe Nur Kendirci.",
          techs: ["Python", "FastAPI", "OpenAPI", "pytest", "React", "Docker"],
          upcoming: true,
          links: []
        },
        {
          tag: "Cybersecurity & AI",
          title: "AI-Guard – Online Exam Security",
          desc: "Risk assessment platform for online exams, based on a zero-trust approach and supported by computer vision. In a team of five, I worked on the Windows security agent, zero-trust components, Docker environment and security testing.",
          techs: [".NET 8", "React", "Python", "PostgreSQL", "Docker"],
          links: [{ label: "View Repository", url: "https://github.com/AI-Guard-Team/ai-guard" }]
        },
        {
          tag: "Android & Spring Boot",
          title: "Memory Lane – Digital Memory Journal",
          desc: "Android app and REST API for keeping memories with photos, moods and locations. Includes a timeline, map, calendar and search, with each account limited to its own data. Built by a team of four using code reviews and CI.",
          techs: ["Java", "Android", "Spring Boot", "PostgreSQL", "Flyway", "CI"],
          links: [{ label: "View Repository", url: "https://github.com/software-lecture-labs/memory-lane" }]
        },
        {
          tag: "Corporate Website",
          title: "Logistics Company Website",
          desc: "Corporate site in four languages for an international freight company. Features a pallet space calculator, route map, departure planner and a quote form that prepares a WhatsApp message.",
          techs: ["HTML5", "CSS3", "JavaScript", "Node.js", "Playwright"],
          links: []
        },
        {
          tag: ".NET Web API & AppSec",
          title: "Lite Banka – Secure Web Banking",
          desc: "Layered web banking prototype. 11 critical vulnerabilities, including IDOR, SQLi and transfer bypass, were analysed with Burp Suite and Postman and fixed in the backend. The current version has two-factor authentication, HttpOnly cookie sessions, account lockout and daily transfer limits.",
          techs: [".NET Web API", "Angular", "SQL Server", "Burp Suite", "OWASP"],
          links: [{ label: "Backend", url: "https://github.com/Yagmurerol/BankLite.Api" }, { label: "Frontend", url: "https://github.com/Yagmurerol/banklite-client" }, { label: "Vulnerable Training Version", url: "https://github.com/Yagmurerol/BankLite.Api---vulnerable" }]
        },
        {
          tag: "Spring Boot & Flutter",
          title: "VetTrack – Pet Health Management",
          desc: "Mobile and web platform for veterinary clinics and pet owners. Covers visit, treatment and vaccination tracking, Firebase notifications and a Gemini-based information assistant. Built as a team during the Ulutek internship.",
          techs: ["Spring Boot", "Flutter", "Gemini API", "Firebase", "PostgreSQL"],
          links: [{ label: "View Repository", url: "https://github.com/Yagmurerol/VetTrack" }]
        },
        {
          tag: "AI & Sustainability",
          title: "EcoGrab – Food Waste Reduction Platform",
          desc: "Food waste reduction platform connecting restaurants with consumers. Features Google Maps location discovery, background reservation tasks, and a Gemini AI chatbot.",
          techs: ["Flutter", ".NET Core", "SQL Server", "Google Maps", "Gemini AI"],
          links: [{ label: "View Repository", url: "https://github.com/Yagmurerol/food_waste_platform" }]
        },
        {
          tag: "C# & .NET Architecture",
          title: "HeyDOU – School Campus Website",
          desc: "Web-based campus digital assistant centralizing academic calendar filtering, announcements, cafeteria schedules, and student voting modules.",
          techs: ["C#", "ASP.NET Core MVC", "Entity Framework Core", "SQL Server", "HTML/JS"],
          links: [{ label: "View Repository", url: "https://github.com/Yagmurerol/Heydou_kamp-s" }]
        },
        {
          tag: "Flutter & Mobile Banking",
          title: "interBank – Mobile Banking with Chatbot",
          desc: "Mobile banking app prototype with a chat assistant, built as a team during the Intertech internship. I worked on the QR transaction flow, its integration with the chat screen, and session management.",
          techs: ["Flutter", "Dart", "REST API", "QR"],
          links: [{ label: "View Repository", url: "https://github.com/Yagmurerol/interBank" }]
        },
        {
          tag: "Python & AI Agents",
          title: "Mobile Assistant Agent – Banking Assistant",
          desc: "Multi-agent system behind a mobile banking chat assistant. Built as a team during the Intertech internship; I worked on the agent structure, routing and prompt design.",
          techs: ["Python", "FastAPI", "LangGraph", "MCP"],
          links: []
        },
        {
          tag: "C# & Desktop",
          title: "Cinema Reservation System",
          desc: "Desktop application for managing movies and screenings, choosing seats and tracking reservations, with separate customer and admin screens.",
          techs: ["C#", "Windows Forms", ".NET Framework"],
          links: [{ label: "View Repository", url: "https://github.com/Yagmurerol/Algoritma-Analizi" }]
        }
      ]
    }
  };

  const t = content[lang];

  return (
    <div className="min-h-screen bg-[#F4EFEB] text-[#2D2A26] font-sans antialiased selection:bg-[#7D8B78] selection:text-[#FBF9F5]">
      
      {/* Şekilli Arsenica & Editorial Serif Fontlar */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700&family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Playfair+Display:ital,wght@0,600;0,800;1,600;1,800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
        
        .font-editorial {
          font-family: 'Playfair Display', 'Cormorant Garamond', Georgia, serif;
          letter-spacing: -0.02em;
        }

        .font-decorative {
          font-family: 'Cinzel Decorative', 'Playfair Display', Georgia, serif;
          letter-spacing: 0.02em;
        }
      `}</style>

      {/* Üst Bar (Navbar) */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#F4EFEB]/90 border-b border-[#E3DCD3] px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="font-mono text-xs text-[#606E5C] min-h-[1.5rem] flex items-center font-semibold">
            <span>{displayText}</span>
            <span className="inline-block w-1.5 h-3.5 bg-[#606E5C] ml-1 animate-pulse"></span>
          </div>

          <div className="flex items-center gap-3">
            {/* TR / EN Dil Değiştirme Butonu */}
            <button 
              onClick={() => setLang(lang === 'tr' ? 'en' : 'tr')}
              className="px-3 py-1.5 rounded-lg bg-[#E8E1D7] hover:bg-[#DDD4C8] border border-[#D0C6B8] text-xs font-bold text-[#2D2A26] transition flex items-center gap-1 shadow-sm"
              title="Dili Değiştir / Switch Language"
            >
              <span className={lang === 'tr' ? 'text-[#4E5B49] font-extrabold' : 'text-[#8A847C]'}>TR</span>
              <span className="text-[#B0A79B]">/</span>
              <span className={lang === 'en' ? 'text-[#4E5B49] font-extrabold' : 'text-[#8A847C]'}>EN</span>
            </button>

            {/* Menü Butonu */}
            <button 
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-1.5 rounded-lg bg-[#E8E1D7] hover:bg-[#DDD4C8] border border-[#D0C6B8] text-[#2D2A26] transition"
              aria-label="Menü"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Açılır Menü Listesi */}
        {menuOpen && (
          <div className="max-w-4xl mx-auto pt-4 pb-2 space-y-2 border-t border-[#E3DCD3] mt-3">
            {t.menuItems.map((item, idx) => {
              const anchors = ["#about", "#tech", "#experience", "#projects", "#contact"];
              return (
                <a
                  key={idx}
                  href={anchors[idx]}
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2.5 rounded-xl bg-[#7D8B78] text-[#FBF9F5] font-semibold text-sm hover:bg-[#6E7C69] transition shadow-sm font-editorial"
                >
                  {item}
                </a>
              );
            })}
          </div>
        )}
      </header>

      {/* Hero Bölümü */}
      <section className="max-w-4xl mx-auto px-6 pt-12 pb-14 text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-[#7D8B78] font-semibold mb-3">
          {lang === 'tr' ? 'Merhaba, ben' : "Hello, I'm"}
        </p>
        
        {/* Arsenica Yazı Tipi */}
        <h1 className="font-decorative text-6xl sm:text-8xl tracking-tight text-[#2B2925] mb-3 select-none">
          Yağmur Erol
        </h1>
        
        <p className="font-editorial italic text-xl sm:text-2xl text-[#606E5C] mb-8 font-semibold">
          {t.role}
        </p>

        {/* Kemerli (Arch) Fotoğraf Çerçevesi */}
      <div className="flex justify-center mb-8">
  <div className="w-72 sm:w-80 bg-[#7D8B78] border border-[#6E7C69] rounded-3xl p-4 shadow-md text-left">
    
    {/* İç Dikdörtgen Fotoğraf Çerçevesi */}
    <div className="w-full h-80 rounded-xl bg-[#6E7C69] border-2 border-[#8C9A87] overflow-hidden relative shadow-inner">
      <img 
        src="/profile.jpg" 
        alt="Yağmur Erol" 
        className="w-full h-full object-cover object-top relative z-10"
        style={{
          imageRendering: 'auto',
          transform: 'translateZ(0)'
        }}
      />
    </div>

    {/* İsim ve Ünvan Alanı */}
    <div className="pt-3.5 pb-1 text-center">
      <p className="font-decorative font-bold text-base text-[#FBF9F5] tracking-wide">YAĞMUR EROL</p>
      <p className="text-xs text-[#E5EBE2] mt-0.5 font-medium">{t.role}</p>
    </div>
  </div>
</div>

        {/* Butonlar */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
          <a 
            href="#projects" 
            className="px-7 py-3 rounded-xl bg-[#7D8B78] hover:bg-[#6E7C69] text-[#FBF9F5] text-sm font-semibold transition shadow-sm font-editorial"
          >
            {t.viewProjects}
          </a>
          <a 
            href="mailto:yagmurerol57@gmail.com" 
            className="px-7 py-3 rounded-xl bg-[#E8E1D7] hover:bg-[#DDD4C8] border border-[#D0C6B8] text-[#2D2A26] text-sm font-semibold transition font-editorial shadow-sm"
          >
            {lang === 'tr' ? 'İletişime Geç' : 'Contact Me'}
          </a>
        </div>

        {/* Sosyal Medya İkon Butonları */}
        <div className="flex items-center justify-center gap-3">
          <a 
            href="https://github.com/Yagmurerol" 
            target="_blank" 
            rel="noreferrer"
            className="p-3.5 rounded-2xl bg-[#7D8B78] hover:bg-[#6E7C69] text-[#FBF9F5] transition shadow-sm flex items-center justify-center hover:scale-105"
            aria-label="GitHub"
            title="GitHub"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
            </svg>
          </a>

          <a 
            href="https://linkedin.com/in/yağmur-erol-83847b33a" 
            target="_blank" 
            rel="noreferrer"
            className="p-3.5 rounded-2xl bg-[#7D8B78] hover:bg-[#6E7C69] text-[#FBF9F5] transition shadow-sm flex items-center justify-center hover:scale-105"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
          </a>

          <a 
            href="mailto:yagmurerol57@gmail.com" 
            className="p-3.5 rounded-2xl bg-[#7D8B78] hover:bg-[#6E7C69] text-[#FBF9F5] transition shadow-sm flex items-center justify-center hover:scale-105"
            aria-label="Email"
            title="E-posta"
          >
            <Mail size={20} />
          </a>
        </div>
      </section>

      {/* Hakkımda */}
      <section id="about" className="max-w-3xl mx-auto px-6 py-12 text-center border-t border-[#E3DCD3]">
        <h2 className="font-decorative text-3xl sm:text-5xl font-bold text-[#2B2925] mb-6">
          {t.aboutTitle}
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-[#524E48] leading-relaxed text-justify sm:text-center">
          <p>{t.aboutP1}</p>
          <p>{t.aboutP2}</p>
          <p>{t.aboutP3}</p>
        </div>
      </section>

      {/* Teknolojiler */}
      <section id="tech" className="max-w-3xl mx-auto px-6 py-12">
        <h2 className="font-decorative text-3xl sm:text-5xl font-bold text-center text-[#2B2925] mb-10">
          {t.techTitle}
        </h2>
        
        <div className="space-y-6">
          <div className="bg-[#7D8B78] border border-[#6E7C69] rounded-2xl p-6 shadow-sm text-[#FBF9F5]">
            <h3 className="font-editorial text-2xl font-bold text-[#FBF9F5] mb-4 flex items-center gap-2">
              <Terminal className="w-5 h-5 text-[#E5EBE2]" /> {lang === 'tr' ? 'Programlama Dilleri & Backend' : 'Programming Languages & Backend'}
            </h3>
            <div className="flex flex-wrap gap-2">
              {[
                "C#", ".NET Web API", ".NET Core", 
                "Java", "Spring Boot", "Spring MVC", "Spring Data", "Spring Security", 
                "Python", "C", "C++", 
                "RESTful APIs", "Microservices Architecture"
              ].map((tech, idx) => (
                <span key={idx} className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#6E7C69] text-[#FBF9F5] border border-[#8C9A87]">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-[#7D8B78] border border-[#6E7C69] rounded-2xl p-6 shadow-sm text-[#FBF9F5]">
            <h3 className="font-editorial text-2xl font-bold text-[#FBF9F5] mb-4 flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#E5EBE2]" /> {lang === 'tr' ? 'Frontend, Mobil & UI/UX' : 'Frontend, Mobile & UI/UX'}
            </h3>
            <div className="flex flex-wrap gap-2">
              {[
                "Flutter", "Dart", "Android (Java/Kotlin)", "React Native", 
                "Angular", "HTML5", "CSS3", "JavaScript", "TypeScript", 
                "Figma", "Tailwind CSS"
              ].map((item, idx) => (
                <span key={idx} className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#6E7C69] text-[#FBF9F5] border border-[#8C9A87]">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-[#7D8B78] border border-[#6E7C69] rounded-2xl p-6 shadow-sm text-[#FBF9F5]">
            <h3 className="font-editorial text-2xl font-bold text-[#FBF9F5] mb-4 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#E5EBE2]" /> {lang === 'tr' ? 'Uygulama Güvenliği & Test' : 'AppSec & Penetration Testing'}
            </h3>
            <div className="flex flex-wrap gap-2">
              {[
                "Burp Suite", "OWASP Top 10", lang === 'tr' ? "IDOR / SQLi / XSS Analizi" : "IDOR / SQLi / XSS Analysis", 
                "Postman API Testing", "Network Defense", "Threat Analysis", 
                "SOC / SIEM Fundamentals", "Input Validation & Verification"
              ].map((item, idx) => (
                <span key={idx} className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#6E7C69] text-[#FBF9F5] border border-[#8C9A87]">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-[#7D8B78] border border-[#6E7C69] rounded-2xl p-6 shadow-sm text-[#FBF9F5]">
            <h3 className="font-editorial text-2xl font-bold text-[#FBF9F5] mb-4 flex items-center gap-2">
              <Database className="w-5 h-5 text-[#E5EBE2]" /> {lang === 'tr' ? 'Veritabanı, Cloud & DevOps' : 'Database, Cloud & DevOps'}
            </h3>
            <div className="flex flex-wrap gap-2">
              {[
                "Microsoft SQL Server", "PostgreSQL", "SQL", 
                "Firebase (App Distribution & Cloud Messaging)", 
                "Google Gemini AI API", "Google Maps API", 
                "Git & GitHub", "Linux (Ubuntu/Debian)", lang === 'tr' ? "Docker / Kubernetes (k8s) Temelleri" : "Docker / Kubernetes (k8s) Basics", "Sentry"
              ].map((item, idx) => (
                <span key={idx} className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#6E7C69] text-[#FBF9F5] border border-[#8C9A87]">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Deneyim */}
      <section id="experience" className="max-w-3xl mx-auto px-6 py-12">
        <h2 className="font-decorative text-3xl sm:text-5xl font-bold text-center text-[#2B2925] mb-10">
          {t.expTitle}
        </h2>
        
        <div className="space-y-6">
          {t.experiences.map((exp, idx) => (
            <div key={idx} className="bg-[#7D8B78] border border-[#6E7C69] rounded-2xl p-6 sm:p-8 shadow-sm text-[#FBF9F5]">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-xs font-semibold px-3.5 py-1 rounded-full bg-[#5D6B5A] text-[#FBF9F5] border border-[#8C9A87]">
                  {exp.badge}
                </span>
                <span className="text-xs font-mono text-[#E5EBE2]">{exp.date}</span>
              </div>
              
              <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#FBF9F5] mt-1">{exp.role}</h3>
              <p className="text-base font-semibold text-[#D5E0D2] mb-3">{exp.company}</p>
              
              <p className="text-sm text-[#F4F7F2] leading-relaxed mb-5">
                {exp.desc}
              </p>

              <ul className="space-y-2.5 text-xs sm:text-sm text-[#E5EBE2]">
                {exp.bullets.map((b, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2.5">
                    <span className="text-[#FBF9F5] mt-1 font-bold text-sm leading-none">•</span>
                    <span className="leading-relaxed">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Eğitim ve Sertifikalar Kartı */}
          <div className="bg-[#7D8B78] border border-[#6E7C69] rounded-2xl p-6 sm:p-8 shadow-sm text-[#FBF9F5]">
            <span className="text-xs font-semibold px-3.5 py-1 rounded-full bg-[#5D6B5A] text-[#FBF9F5] border border-[#8C9A87]">
              {t.eduBadge}
            </span>
            <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#FBF9F5] mt-3 mb-2">{t.eduTitle}</h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#E5EBE2] mt-4">
              <li className="flex items-center gap-2.5">
                <span className="text-[#FBF9F5] font-bold">•</span>
                <span><strong>{lang === 'tr' ? 'Doğuş Üniversitesi' : 'Doğuş University'}</strong> — {lang === 'tr' ? 'Yazılım Mühendisliği (2023 – devam ediyor)' : 'Software Engineering (2023 – Present)'}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="text-[#FBF9F5] font-bold">•</span>
                <span><strong>Akbank Youth Academy</strong> — Cybersecurity Analyst Trainee (2026)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="text-[#FBF9F5] font-bold">•</span>
                <span><strong>CyberRise Women 2026</strong> — Cybersecurity Training</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="text-[#FBF9F5] font-bold">•</span>
                <span><strong>Cisco Networking Academy</strong> — Network Technician & CyberSec</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="text-[#FBF9F5] font-bold">•</span>
                <span><strong>SGA2 & Linux Unhatched</strong> — Linux Fundamentals 2026</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Projeler */}
      <section id="projects" className="max-w-3xl mx-auto px-6 py-12">
        <h2 className="font-decorative text-3xl sm:text-5xl font-bold text-center text-[#2B2925] mb-10">
          {t.projTitle}
        </h2>

        <div className="space-y-6">
          {t.projects.map((proj, idx) => (
            <div key={idx} className="bg-[#7D8B78] border border-[#6E7C69] rounded-2xl p-6 sm:p-8 shadow-sm text-[#FBF9F5]">
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#5D6B5A] text-[#FBF9F5] border border-[#8C9A87]">
                {proj.tag}
              </span>
              <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#FBF9F5] mt-3 mb-2">{proj.title}</h3>
              <p className="text-xs sm:text-sm text-[#F4F7F2] leading-relaxed mb-5">
                {proj.desc}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {proj.techs.map((tech, tIdx) => (
                  <span key={tIdx} className="text-xs font-medium px-3 py-1 rounded-lg bg-[#6E7C69] text-[#FBF9F5] border border-[#8C9A87]">
                    {tech}
                  </span>
                ))}
              </div>

              {proj.links.length > 0 ? (
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                  {proj.links.map((l) => (
                    <a
                      key={l.url}
                      href={l.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E5EBE2] hover:text-[#FBF9F5] transition"
                    >
                      {l.label} <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  ))}
                </div>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E5EBE2]">
                  {proj.upcoming ? <Clock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />} {proj.upcoming ? t.upcomingRepo : t.privateRepo}
                </span>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* İletişim */}
      <section id="contact" className="max-w-3xl mx-auto px-6 py-16 text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-[#7D8B78] font-semibold mb-2">{t.contactSub}</p>
        <h2 className="font-decorative text-4xl sm:text-6xl font-bold text-[#2B2925] mb-4">
          {t.contactTitle}
        </h2>
        <p className="text-sm text-[#524E48] max-w-lg mx-auto mb-10 leading-relaxed">
          {t.contactDesc}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
          {/* E-posta */}
          <div className="bg-[#7D8B78] border border-[#6E7C69] rounded-2xl p-6 shadow-sm text-[#FBF9F5]">
            <div className="w-10 h-10 rounded-xl bg-[#6E7C69] text-[#FBF9F5] border border-[#8C9A87] flex items-center justify-center mb-4">
              <Mail className="w-5 h-5" />
            </div>
            <p className="text-xs text-[#E5EBE2] font-semibold">Email</p>
            <p className="text-sm font-bold text-[#FBF9F5] truncate my-1">yagmurerol57@gmail.com</p>
            <a 
              href="mailto:yagmurerol57@gmail.com" 
              className="inline-flex items-center gap-1 text-xs font-bold text-[#DCE7D9] hover:underline mt-2 font-editorial"
            >
              {t.sendMail} <ArrowRight className="w-3 h-3" />
            </a>
          </div>

          {/* GitHub */}
          <div className="bg-[#7D8B78] border border-[#6E7C69] rounded-2xl p-6 shadow-sm text-[#FBF9F5]">
            <div className="w-10 h-10 rounded-xl bg-[#6E7C69] text-[#FBF9F5] border border-[#8C9A87] flex items-center justify-center mb-4">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
              </svg>
            </div>
            <p className="text-xs text-[#E5EBE2] font-semibold">GitHub</p>
            <p className="text-sm font-bold text-[#FBF9F5] truncate my-1">github.com/Yagmurerol</p>
            <a 
              href="https://github.com/Yagmurerol" 
              target="_blank" 
              rel="noreferrer" 
              className="inline-flex items-center gap-1 text-xs font-bold text-[#DCE7D9] hover:underline mt-2 font-editorial"
            >
              {t.viewProfile} <ArrowRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E3DCD3] py-8 text-center text-xs text-[#807A72]">
        © 2026 Yağmur Erol. All rights reserved.
      </footer>

    </div>
  );
}
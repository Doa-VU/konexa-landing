export type Lang = "pl" | "en";

export type LandingSeo = {
  title: string;
  ogTitle: string;
  description: string;
};

export const content = {
  pl: {
    seo: {
      title: "Konexa — Prywatny klub networkingowy",
      ogTitle: "Konexa — Prywatny Klub",
      description:
        "Prawdziwi ludzie, prawdziwe okazje. Poznaj ludzi z którymi zrobisz realny deal lub nawiążesz przyjaźń.",
    } satisfies LandingSeo,
    nav: { how: "Jak to działa", why: "Dlaczego Konexa", faq: "FAQ", cta: "Poproś o zaproszenie" },
    hero: {
      eyebrow: "Klub tylko z zaproszenia · Na całym świecie",
      title: "Prawdziwi ludzie. Prawdziwe okazje.",
      titleAccent: "Jedna aplikacja.",
      sub: "Konexa łączy zweryfikowanych profesjonalistów według wspólnego celu — nieruchomości, giełda i krypto, biznes, pasje. Pierwsze 350 miejsc, wyłącznie z zaproszenia.",
      cta: "Poproś o zaproszenie",
      note: "Bez spamu. Zaproszenia wysyłamy falami.",
      stat: "350 miejsc w pierwszej fali",
      downloadLabel: "Pobierz aplikację",
      appStoreBadge: "Pobierz w App Store",
      playStoreBadge: "Pobierz w Google Play",
    },
    partners: {
      kicker: "Partnerzy",
      title: "Zaufani partnerzy biznesowi",
      sub: "Współpracujemy z organizacjami, które wspierają profesjonalistów w inwestycjach, biznesie i codziennej pracy.",
      slotTitle: "Twój brand tutaj",
      slotBody: "Szukasz partnerstwa z Konexa? Napisz do nas.",
      slotCta: "hello@konexa.space",
    },
    problem: {
      kicker: "Problem",
      title: "Networking dziś działa przypadkiem",
      items: [
        {
          t: "Nieustanny szum",
          d: "Feed pełen treści, a wartościowa rozmowa zdarza się raz na sto wiadomości.",
        },
        {
          t: "Losowe konferencje",
          d: "Wychodzisz z garścią wizytówek i zero wspólnych tematów, które można domknąć.",
        },
        {
          t: "Brak systemu",
          d: "Nie ma sposobu, by celowo znaleźć wspólnika do konkretnego projektu.",
        },
      ],
    },
    how: {
      kicker: "Jak to działa",
      title: "Trzy kroki do właściwej osoby",
      steps: [
        { t: "Wybierz obszar", d: "Zaznacz, czego szukasz i co wnosisz do stołu." },
        { t: "Dopasuj się", d: "Pokazujemy tylko profile z realnym punktem wspólnym." },
        { t: "Zacznij rozmowę", d: "Rozmowa startuje dopiero, gdy obie strony chcą." },
      ],
    },
    personas: {
      kicker: "Dla kogo",
      title: "Cztery obszary, konkretne cele",
      items: [
        {
          t: "Nieruchomości",
          d: "Znajdź współinwestora do konkretnej transakcji, zanim trafi na rynek.",
        },
        {
          t: "Giełda i krypto",
          d: "Wymieniaj tezy inwestycyjne z ludźmi, którzy naprawdę mają pozycje.",
        },
        { t: "Biznes", d: "Poznaj wspólnika, klienta lub dostawcę pasującego do etapu firmy." },
        { t: "Pasje", d: "Partner do tenisa, żeglarstwa czy podróży z tego samego kręgu." },
      ],
    },
    why: {
      kicker: "Dlaczego Konexa",
      title: "Zbudowane wokół zaufania, nie zasięgów",
      items: [
        {
          t: "Wielopoziomowa weryfikacja",
          d: "Tożsamość i doświadczenie sprawdzane etapami. Bez pustych profili.",
        },
        {
          t: "Dopasowanie obustronne",
          d: "Kontakt otwiera się tylko przy wzajemnym zainteresowaniu. Zero zimnych DM-ów.",
        },
        {
          t: "Osobiste rekomendacje",
          d: "Część połączeń podpowiada zespół z wieloletnią siecią kontaktów.",
        },
      ],
    },
    credibility: {
      kicker: "Kto za tym stoi",
      title: "Ludzie z branży, nie tylko z produktu",
      body: "Konexa powstaje w Polsce, budowana przez zespół z doświadczeniem w nieruchomościach, inwestycjach i rozwoju biznesu. Jeszcze nie chwalimy się liczbami — aplikacja nie jest publicznie dostępna. Zamiast tego zaczynamy od małej, starannie dobranej grupy i rośniemy powoli.",
      points: ["Zasięg globalny", "Pierwsza fala: 350 osób", "Zgodność z RODO"],
    },
    ambassador: {
      kicker: "Ambasadorzy",
      title: "Pierwszych 50 członków otrzyma program poleceń",
      body: "Ekskluzywne korzyści dla osób, które pomogą zbudować pierwszy krąg: przedłużony dostęp premium i wyróżnienie w społeczności.",
    },
    membership: {
      kicker: "Członkostwo",
      title: "Zacznij bezpłatnie, rozwiń gdy zechcesz",
      free: {
        t: "Standard",
        p: "0 zł",
        items: [
          "Przeglądaj wszystkie 4 obszary — nieruchomości, giełda i krypto, biznes, pasje",
          "Zobacz, kto jest w sieci, wraz z odznakami zweryfikowanych profili",
          "Podejrzyj, co dana osoba wnosi i czego szuka",
        ],
      },
      paid: {
        t: "Premium",
        p: "10 zł/mies.",
        items: [
          "Pełny dostęp do profili — żadnych zamazanych szczegółów",
          "Dopasowania i wiadomości bezpośrednie, bez limitów",
          "Inteligentne dopasowanie — najlepiej pasujące osoby na początku",
          "Publikuj artykuły i okazje, komentuj i angażuj się w społeczność",
          "Priorytet przy osobistych rekomendacjach od zespołu",
        ],
        badge: "Pierwsza fala",
      },
      enterprise: {
        t: "Enterprise",
        p: "Wycena ind.",
        body: "Dla firm i organizacji — indywidualna wycena, miejsca dla zespołu i możliwości partnerskie. Skontaktuj się z nami.",
        cta: "Skontaktuj się",
      },
    },

    faq: {
      kicker: "FAQ",
      title: "Krótkie odpowiedzi",
      items: [
        {
          q: "Kiedy dostanę zaproszenie?",
          a: "Zapraszamy falami, zaczynając od pierwszych 350 osób. Odezwiemy się mailem, gdy przyjdzie Twoja kolej.",
        },
        {
          q: "Czym to się różni od zwykłych sieci zawodowych?",
          a: "Publiczne portale to CV i feed. Konexa to zamknięty krąg z jednym celem: dopasować dwie osoby do konkretnej współpracy.",
        },
        {
          q: "Czy to aplikacja randkowa?",
          a: "Nie. Mechanika dopasowania służy wyłącznie celom zawodowym i tematycznym, a ton jest profesjonalny.",
        },
        {
          q: "Czy moje dane są bezpieczne?",
          a: "Tak. Działamy zgodnie z RODO/GDPR, dane przechowujemy w UE i nie sprzedajemy ich nikomu.",
        },
        {
          q: "Ile to kosztuje?",
          a: "Podstawowe członkostwo jest bezpłatne. Premium pojawi się po starcie — członkowie pierwszej fali dostaną lepsze warunki.",
        },
      ],
    },
    form: {
      kicker: "Dołącz",
      title: "Poproś o zaproszenie",
      sub: "Napiszemy, gdy Twoje zaproszenie będzie gotowe.",
      email: "Adres e-mail",
      role: "Obszar zainteresowań",
      roles: ["Nieruchomości", "Giełda i krypto", "Biznes", "Pasje"],
      lang: "Preferowany język",
      submit: "Poproś o zaproszenie",
      success: "Dziękujemy — jesteś na liście. Napiszemy, gdy zaproszenie będzie gotowe.",
      submitting: "Wysyłanie…",
      error: "Coś poszło nie tak. Spróbuj ponownie.",
      rateLimited: "Zbyt wiele prób. Spróbuj ponownie później.",
      consentRequired: "Zaakceptuj politykę prywatności, aby kontynuować.",
      consentLabel: "Akceptuję",
      privacy: "politykę prywatności",
      privacyLink: "politykę prywatności",
      downloadLabel: "Pobierz aplikację",
      downloadSub: "Masz już zaproszenie? Zainstaluj Konexa i zaloguj się.",
      sectionCta: "Poproś o zaproszenie",
    },
    apply: {
      progress: ["1 · E-MAIL", "2 · O TOBIE", "3 · GOTOWE"],
      requiredHint: "Pola oznaczone * są wymagane.",
      step1: {
        title: "Poproś o zaproszenie",
        desc: "Zacznij od e-maila. Zapiszemy Cię od razu — resztę możesz uzupełnić w następnym kroku.",
        email: "Adres e-mail",
        emailRequired: "Podaj prawidłowy adres e-mail.",
        langLabel: "Język komunikacji",
        langPills: { pl: "Polski", en: "English" },
        consent:
          "Akceptuję politykę prywatności. Dane służą wyłącznie do rozpatrzenia wniosku i są usuwane po 12 miesiącach, jeśli nie dołączę.",
        next: "Dalej →",
        submitting: "Wysyłanie…",
      },
      step2: {
        onList: "✓ Jesteś na liście",
        title: "Uzupełnij wniosek, by zostać rozpatrzonym szybciej",
        desc: "Około 2 minut. Te informacje trafią potem do Twojego profilu w aplikacji.",
        fullName: "Imię i nazwisko",
        fullNameRequired: "Podaj imię i nazwisko.",
        linkedin: "Profil LinkedIn",
        linkedinHint: "linkedin.com/in/…",
        linkedinNormalized: "✓ linkedin.com/in/",
        noLinkedIn: "Nie mam profilu LinkedIn",
        linkedinCompany:
          "To link do strony firmy. Podaj swój profil osobisty.",
        linkedinShort:
          "Wklej pełny link do profilu (linkedin.com/in/…).",
        jobTitle: "Stanowisko",
        company: "Firma",
        city: "Miasto",
        scale: "Skala (opcjonalnie)",
        scaleOptions: [
          { value: "lt_250k" as const, label: "Do 250 tys. zł" },
          { value: "250k_1m" as const, label: "250 tys. – 1 mln zł" },
          { value: "1m_5m" as const, label: "1 – 5 mln zł" },
          { value: "gt_5m" as const, label: "Powyżej 5 mln zł" },
        ],
        focus: "Obszary (maks. 2)",
        focusOptions: [
          { value: "real_estate" as const, label: "Nieruchomości" },
          { value: "stocks_crypto" as const, label: "Akcje i krypto" },
          { value: "business" as const, label: "Biznes" },
          { value: "personal_interest" as const, label: "Pasje" },
        ],
        offer: "Co wnosisz?",
        seek: "Czego szukasz?",
        referredBy: "Kto Cię polecił? (opcjonalnie)",
        referredByPlaceholder: "Imię lub kod KNX-…",
        submit: "Wyślij wniosek",
        skip: "Uzupełnię później",
        submitting: "Wysyłanie…",
        linkedinInvalid:
          "Podaj link do profilu LinkedIn, np. linkedin.com/in/jan-kowalski",
        focusRequired: "Wybierz co najmniej jeden obszar.",
      },
      step3: {
        thanks: "Dziękujemy",
        body:
          "Twój wniosek trafił do zespołu Konexa. Napiszemy, gdy Twoje zaproszenie będzie gotowe. Sprawdź też folder Spam.",
        bodySkipped:
          "Jesteś na liście. Napiszemy, gdy Twoje zaproszenie będzie gotowe. Sprawdź też folder Spam.",
        downloadTitle: "Pobierz aplikację, zanim przyjdzie zaproszenie",
        downloadBody:
          "Gdy dostaniesz e-mail z zaproszeniem, wystarczy kliknąć link — aplikacja otworzy się z Twoim kodem.",
        referralHint: "Znasz kogoś, kto pasuje do Konexy? Polecenie od Ciebie przyspieszy jego wniosek.",
      },
      error: "Coś poszło nie tak. Spróbuj ponownie.",
      rateLimited: "Zbyt wiele prób. Spróbuj ponownie później.",
      consentRequired: "Zaznacz zgodę, aby kontynuować.",
      close: "Zamknij",
    },
    footer: {
      privacy: "Polityka prywatności",
      support: "Wsparcie",
      contact: "hello@konexa.space",
      rights: "Wszelkie prawa zastrzeżone.",
    },
  },
  en: {
    seo: {
      title: "Konexa — Private networking club",
      ogTitle: "Konexa — Private club",
      description:
        "Real people, real opportunities. Meet people you'll do real deals with — or build genuine friendships.",
    } satisfies LandingSeo,
    nav: { how: "How it works", why: "Why Konexa", faq: "FAQ", cta: "Request an invite" },
    hero: {
      eyebrow: "Invite-only club · Worldwide",
      title: "Real people. Real opportunities.",
      titleAccent: "One app.",
      sub: "Konexa matches verified professionals by shared intent — real estate, stocks & crypto, business, personal interests. First 350 seats, by invitation only.",
      cta: "Request an invite",
      note: "No spam. Invitations go out in waves.",
      stat: "350 seats in the first wave",
      downloadLabel: "Get the app",
      appStoreBadge: "Download on the App Store",
      playStoreBadge: "Get it on Google Play",
    },
    partners: {
      kicker: "Partners",
      title: "Trusted business partners",
      sub: "We work with organizations that support professionals in investing, business, and everyday work.",
      slotTitle: "Your brand here",
      slotBody: "Interested in partnering with Konexa? Get in touch.",
      slotCta: "hello@konexa.space",
    },
    problem: {
      kicker: "The problem",
      title: "Networking today runs on luck",
      items: [
        {
          t: "Endless noise",
          d: "An endless feed where one useful conversation hides behind a hundred messages.",
        },
        {
          t: "Random events",
          d: "You leave with business cards and nothing concrete to build on.",
        },
        {
          t: "No system",
          d: "There is no deliberate way to find the right partner for a specific deal.",
        },
      ],
    },
    how: {
      kicker: "How it works",
      title: "Three steps to the right person",
      steps: [
        { t: "Choose your focus", d: "Tell us what you're looking for and what you bring." },
        { t: "Match with relevant people", d: "You only see profiles with a real overlap." },
        { t: "Start the conversation", d: "Conversations open only when both sides opt in." },
      ],
    },
    personas: {
      kicker: "Who it's for",
      title: "Four focus areas, specific outcomes",
      items: [
        { t: "Real estate", d: "Find a co-investor for a specific deal before it hits the market." },
        {
          t: "Stocks & crypto",
          d: "Trade investment theses with people who actually hold positions.",
        },
        { t: "Business", d: "Meet a co-founder, client or supplier who fits your current stage." },
        { t: "Personal interest", d: "A tennis, sailing or travel partner from the same circle." },
      ],
    },
    why: {
      kicker: "Why Konexa",
      title: "Built around trust, not reach",
      items: [
        {
          t: "Multi-tier verification",
          d: "Identity and experience checked in stages. No hollow profiles.",
        },
        {
          t: "Mutual matching",
          d: "Contact opens only on mutual interest. No cold DMs, ever.",
        },
        {
          t: "Curated introductions",
          d: "Some connections are made personally by a team with a deep network.",
        },
      ],
    },
    credibility: {
      kicker: "Who's behind it",
      title: "Operators first, product second",
      body: "Konexa is built in Poland by a team with hands-on experience in real estate, investing and business development. We're not quoting member numbers — the app isn't public yet. Instead we're starting with a small, carefully chosen group and growing slowly.",
      points: ["Global reach", "First wave: 350 people", "GDPR / RODO compliant"],
    },
    ambassador: {
      kicker: "Ambassadors",
      title: "The first 50 members get exclusive referral rewards",
      body: "Perks for those who help build the first circle: extended premium access and recognition inside the community.",
    },
    membership: {
      kicker: "Membership",
      title: "Start free, expand when it's worth it",
      free: {
        t: "Standard",
        p: "0 PLN",
        items: [
          "Browse all 4 focus areas — real estate, stock & crypto, business, personal interest",
          "See who's in the network, with verified profile badges",
          "Preview what people have and what they're looking for",
        ],
      },
      paid: {
        t: "Premium",
        p: "10 PLN/mo",
        items: [
          "Full profile access — no blurred details, ever",
          "Match and message directly, no limits",
          "Smart matching — see your best-fit connections first",
          "Post articles and deals, comment and engage with the community",
          "Priority for personal introductions from our team",
        ],
        badge: "First wave",
      },
      enterprise: {
        t: "Enterprise",
        p: "Custom pricing",
        body: "For companies and organizations — custom pricing, team seats, and partnership opportunities. Contact us.",
        cta: "Contact us",
      },
    },
    faq: {
      kicker: "FAQ",
      title: "Short answers",
      items: [
        {
          q: "When will I get invited?",
          a: "We invite in waves, starting with the first 350 people. You'll get an email when your turn comes.",
        },
        {
          q: "How is this different from other professional networks?",
          a: "Public networks are a CV and a feed. Konexa is a closed circle with one job: matching two people for a specific collaboration.",
        },
        {
          q: "Is this a dating app?",
          a: "No. Matching exists purely for professional and topical goals, and the tone stays professional.",
        },
        {
          q: "Is my data safe?",
          a: "Yes. We operate under GDPR/RODO, store data in the EU and never sell it.",
        },
        {
          q: "What does it cost?",
          a: "Standard membership is free. Premium arrives after launch, with better terms for first-wave members.",
        },
      ],
    },
    form: {
      kicker: "Join",
      title: "Request an invite",
      sub: "We'll email you when your invitation is ready.",
      email: "Email address",
      role: "Focus area",
      roles: ["Real estate", "Stocks & crypto", "Business", "Personal interest"],
      lang: "Preferred language",
      submit: "Request an invite",
      success: "Thank you — you're on the list. We'll email you when your invitation is ready.",
      submitting: "Submitting…",
      error: "Something went wrong. Please try again.",
      rateLimited: "Too many attempts. Please try again later.",
      consentRequired: "Please accept the Privacy Policy to continue.",
      consentLabel: "I agree to the",
      privacy: "Privacy Policy",
      privacyLink: "Privacy Policy",
      downloadLabel: "Get the app",
      downloadSub: "Already invited? Install Konexa and sign in.",
      sectionCta: "Request an invite",
    },
    apply: {
      progress: ["1 · EMAIL", "2 · ABOUT YOU", "3 · DONE"],
      requiredHint: "Fields marked * are required.",
      step1: {
        title: "Request an invite",
        desc: "Start with your email. We'll add you to the list right away — you can complete the rest in the next step.",
        email: "Email address",
        emailRequired: "Enter a valid email address.",
        langLabel: "Communication language",
        langPills: { pl: "Polski", en: "English" },
        consent:
          "I accept the Privacy Policy. My data is used solely to review my application and is deleted after 12 months if I do not join.",
        next: "Continue →",
        submitting: "Submitting…",
      },
      step2: {
        onList: "✓ You're on the list",
        title: "Complete your application to be reviewed sooner",
        desc: "About 2 minutes. This information will later go into your app profile.",
        fullName: "Full name",
        fullNameRequired: "Enter your full name.",
        linkedin: "LinkedIn profile",
        linkedinHint: "linkedin.com/in/…",
        linkedinNormalized: "✓ linkedin.com/in/",
        noLinkedIn: "I don't have a LinkedIn profile",
        linkedinCompany:
          "This is a company page. Please enter your personal profile.",
        linkedinShort:
          "Paste the full profile link (linkedin.com/in/…).",
        jobTitle: "Job title",
        company: "Company",
        city: "City",
        scale: "Scale (optional)",
        scaleOptions: [
          { value: "lt_250k" as const, label: "Up to PLN 250k" },
          { value: "250k_1m" as const, label: "PLN 250k – 1M" },
          { value: "1m_5m" as const, label: "PLN 1M – 5M" },
          { value: "gt_5m" as const, label: "Above PLN 5M" },
        ],
        focus: "Focus areas (max. 2)",
        focusOptions: [
          { value: "real_estate" as const, label: "Real estate" },
          { value: "stocks_crypto" as const, label: "Stocks & crypto" },
          { value: "business" as const, label: "Business" },
          { value: "personal_interest" as const, label: "Personal interest" },
        ],
        offer: "What do you bring?",
        seek: "What are you looking for?",
        referredBy: "Who referred you? (optional)",
        referredByPlaceholder: "Name or KNX-… code",
        submit: "Submit application",
        skip: "I'll complete this later",
        submitting: "Submitting…",
        linkedinInvalid:
          "Enter your LinkedIn profile link, e.g. linkedin.com/in/jan-kowalski",
        focusRequired: "Choose at least one area.",
      },
      step3: {
        thanks: "Thank you",
        body:
          "Your application is with the Konexa team. We'll email you when your invitation is ready. Check your spam folder too.",
        bodySkipped:
          "You're on the list. We'll email you when your invitation is ready. Check your spam folder too.",
        downloadTitle: "Get the app before your invite arrives",
        downloadBody:
          "When you receive the invitation email, tap the link — the app will open with your code ready.",
        referralHint:
          "Know someone who fits Konexa? Your referral can speed up their application.",
      },
      error: "Something went wrong. Please try again.",
      rateLimited: "Too many attempts. Please try again later.",
      consentRequired: "Please accept to continue.",
      close: "Close",
    },
    footer: {
      privacy: "Privacy Policy",
      support: "Support",
      contact: "hello@konexa.space",
      rights: "All rights reserved.",
    },
  },
} as const;

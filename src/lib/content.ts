/**
 * PONO — Testi centralizzati.
 * Modifica qui tutte le stringhe senza toccare i componenti.
 * Struttura predisposta per l'internazionalizzazione (IT / EN).
 */

export const content = {
  meta: {
    title: "PONO — Coming Soon",
    description:
      "La piattaforma che mette in contatto business owner, operatori della ristorazione ed enti certificatori. Iscriviti per essere tra i primi.",
  },

  hero: {
    badge: "In arrivo",
    headline: "Il futuro della ristorazione\ninizia da una connessione.",
    subheadline:
      "PONO è la piattaforma B2B che collega business owner, operatori del settore ristorazione ed enti certificatori in un unico ecosistema professionale.",
    cta: "Iscriviti alla lista d'attesa",
    scrollHint: "Scopri di più",
  },

  valueProps: {
    title: "Chi è PONO per te?",
    items: [
      {
        id: "business_owner",
        icon: "🏪",
        title: "Business Owner",
        description:
          "Trova fornitori certificati, consulenti e professionisti del settore selezionati. Gestisci le tue relazioni commerciali in un unico posto.",
        tag: "Proprietari di locali e attività",
      },
      {
        id: "restaurant_operator",
        icon: "👨‍🍳",
        title: "Operatori della Ristorazione",
        description:
          "Chef, fornitori, staff e consulenti: costruisci la tua rete professionale e accedi a nuove opportunità di collaborazione.",
        tag: "Chef, fornitori, consulenti, staff",
      },
      {
        id: "certifier",
        icon: "✅",
        title: "Enti Certificatori",
        description:
          "Porta le tue certificazioni dove servono davvero. Connettiti con le aziende che cercano qualità verificata e standardizzata.",
        tag: "Organismi di certificazione",
      },
    ],
  },

  howItWorks: {
    title: "Come funziona",
    steps: [
      {
        number: "01",
        title: "Crea il tuo profilo",
        description:
          "Registrati come business owner, operatore o ente certificatore. Il profilo è il tuo biglietto da visita professionale.",
      },
      {
        number: "02",
        title: "Connettiti con i giusti",
        description:
          "Il nostro sistema di matching ti suggerisce partner, fornitori e certificatori in linea con il tuo settore e le tue esigenze.",
      },
      {
        number: "03",
        title: "Costruisci relazioni reali",
        description:
          "Scambia documenti, gestisci collaborazioni e mantieni un registro verificato delle tue relazioni commerciali.",
      },
    ],
  },

  emailCapture: {
    title: "Sii tra i primi ad accedere.",
    subtitle:
      "PONO apre a inviti limitati. Lascia la tua email e ti avvisiamo quando è il tuo momento.",
    categories: [
      { value: "business_owner", label: "Business Owner" },
      { value: "restaurant_operator", label: "Operatore della Ristorazione" },
      { value: "certifier", label: "Ente Certificatore" },
    ],
    fields: {
      name: "Nome (opzionale)",
      email: "Indirizzo email",
      category: "Sono un/a...",
      privacy:
        "Ho letto e accetto la <a>Privacy Policy</a>. Acconsento al trattamento dei miei dati per essere ricontattato/a in merito al lancio di PONO.",
    },
    submit: "Iscriviti alla lista d'attesa",
    submitting: "Iscrizione in corso...",
    success: {
      title: "Sei dentro!",
      message:
        "Grazie per esserti iscritto/a. Ti avvisiamo non appena PONO sarà disponibile.",
    },
    error: {
      generic:
        "Qualcosa è andato storto. Riprova tra qualche minuto o scrivici a info@pono.it.",
      duplicate: "Sei già in lista! Ti avviseremo al lancio.",
    },
    validation: {
      emailRequired: "L'indirizzo email è obbligatorio.",
      emailInvalid: "Inserisci un indirizzo email valido.",
      categoryRequired: "Seleziona la tua categoria.",
      privacyRequired: "Devi accettare la Privacy Policy per procedere.",
    },
  },

  footer: {
    tagline: "Connettere il mondo della ristorazione.",
    links: {
      privacy: "Privacy Policy",
      contact: "Contatti",
    },
    contactEmail: "info@pono.it",
    social: {
      linkedin: "#",
      instagram: "#",
    },
  },
} as const;

export type UserCategory = "business_owner" | "restaurant_operator" | "certifier";

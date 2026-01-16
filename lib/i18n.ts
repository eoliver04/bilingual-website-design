export const translations = {
  es: {
    nav: {
      home: "Inicio",
      news: "Noticias",
      events: "Eventos",
      parishes: "Parroquias",
      contact: "Contacto",
      document: "Publicaciones",
    },
    hero: {
      title: "Diócesis de Ciego de Ávila",
      subtitle: "San Eugenio de la Palma",
      description:
        "Bienvenido a la comunidad diocesana. Somos una familia unida en la fe, dedicada al servicio pastoral y espiritual.",
      cta: "Conoce nuestra Diócesis",
    },
    news: {
      title: "Noticias",
      readMore: "Leer Más",
    },
    events: {
      title: "Eventos Próximos",
      details: "Detalles",
    },
    parishes: {
      title: "Parroquias",
      massSchedules: "Horarios de Misas",
      otherServices: "Otras Celebraciones",
      parishContact: "Contacto Parroquial",
      address: "Dirección",
      phone: "Teléfono",
      schedule: "Horario",
      tuesday: "Martes",
      wednesday: "Miércoles",
      thursday: "Jueves",
      friday: "Viernes",
      saturday: "Sábado",
      sunday: "Domingo",
      confessions: "Confesiones",
      rosary: "Rosario",
      personInCharge: "Encargado",
    },
    contact: {
      title: "Contacto",
      name: "Nombre",
      email: "Correo Electrónico",
      message: "Mensaje",
      send: "Enviar",
    },
    documents:{
      title:"Publicaciones",
      vida_cristiana: "Vida Cristiana",
      programa_radio: "Programa de Radio",
      revista_lumen: "Revista Lumen",
    },
    footer: {
      copyright: "© 2025 Diócesis de Ciego de Ávila. Todos los derechos reservados.",
      address: "Dirección: Calle Joaquín de Agüero #52 % Narciso López y Abrham Delgado",
    },
  },
  en: {
    nav: {
      home: "Home",
      news: "News",
      events: "Events",
      parishes: "Parishes",
      contact: "Contact",
      document: "Publications",
    },
    hero: {
      title: "Diocese of Ciego de Ávila",
      subtitle: "San Eugenio de la Palma",
      description:
        "Welcome to our diocesan community. We are a family united in faith, dedicated to pastoral and spiritual service.",
      cta: "Learn about our Diocese",
    },
    news: {
      title: "News",
      readMore: "Read More",
    },
    events: {
      title: "Upcoming Events",
      details: "Details",
    },
    parishes: {
      title: "Parishes",
      massSchedules: "Mass Schedules",
      otherServices: "Other Services",
      parishContact: "Parish Contact",
      address: "Address",
      phone: "Phone",
      schedule: "Schedule",
      tuesday: "Tuesday",
      wednesday: "Wednesday",
      thursday: "Thursday",
      friday: "Friday",
      saturday: "Saturday",
      sunday: "Sunday",
      confessions: "Confessions",
      rosary: "Rosary",
      personInCharge:"Person in Charge"
    },
    contact: {
      title: "Contact",
      name: "Name",
      email: "Email",
      message: "Message",
      send: "Send",
    },
     documents:{
      title:"Publications",
      vida_cristiana: "Christian Life",
      programa_radio: "Radio Program",
      revista_lumen: "Lumen Magazine",
    },
    footer: {
      copyright: "© 2025 Diocese of Ciego de Ávila. All rights reserved.",
      address: "Address: Calle Joaquín de Agüero #52 % Narciso López y Abrham Delgado",
    },
  },
}

export type Language = "es" | "en"
export type TranslationKey = keyof typeof translations.es

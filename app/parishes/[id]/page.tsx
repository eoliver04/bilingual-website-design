"use client"

import { useLanguage } from "@/contexts/language-context"
import { translations } from "@/lib/i18n"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useParams } from "next/navigation"
import { useState } from "react"

const parishDetails = {
  1: {
    name: "San Eugenio de la Palma",
    image: "/cathedral.jpg",
    es: { description: "Catedral  - Corazón de la diócesis" },
    en: { description: "Metropolitan  - Heart of the diocese" },
    address: "Independencia # 3, (Oeste). Apdo. 5",
    phone: "33222372",
    massSchedules: [
      { day: "Viernes / Friday", time: "06:00 PM" },
      { day: "Sábado / Saturday", time: "06:00 PM" },
      { day: "Domingo / Sunday", time: "10:00 AM" },
      { day: "Domingo / Sunday", time: "06:00 PM" },
    ],
    otherServices: [
      {
        service: "Confesiones / Confessions",
        time: "Sábados 3-5 PM / Saturdays 3-5 PM",
      },
      { service: "Rosario / Rosary", time: "Diarios 5:30 PM / Daily 5:30 PM" },
    ],
    communities: [
      {
        name: "Nuestra Señora de Fátima",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Hna. Irma Flores MSC y Roberto Velázquez",
        phone: "Not Found",
      },
      {
        name: "Nuestra Señora de Lourdes",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Hna. Lilia Sigüenza MSC, Laritza Fernández y Adriana Fernández",
        phone: "Not Found",
      },
      {
        name: "San Juan Bosco",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Hna. Lilia Sigüenza MSC e Idania Machado",
        phone: "Not Found",
      },
      {
        name: "Espíritu Santo",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Rvdo. Julio Rodríguez y Sonia Baños",
        phone: "Not Found",
      },
      {
        name: "Divina Misericordia",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Rvdo. Julio Rodríguez y Silvio García",
        phone: "Not Found",
      },
      {
        name: "San José",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Rvdo. Julio Rodríguez y Estela Marrero",
        phone: "Not Found",
      },
      {
        name: "San Francisco",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Anahis Sanabria y Humberto Ramos",
        phone: "Not Found",
      },{
        name: "Jicotea",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Rvdo. Julio Rodríguez",
        phone: "Not Found"
      },
      {
        name: "El Cedro",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Misioneras de la Caridad",
        phone: "33222338",
      },
      {
        name:"La Dominica",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Misioneras de la Caridad",
        phone: "33222338",
      },
      {
        name: "Guayacanes",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Misioneras de la Caridad",
        phone: "33222338",
      },
      {
        name: "Vicente",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Misioneras de la Caridad",
        phone: "33222338",
      }
    ],
  },
  2: {
    name: "Nuestra Señora de la Candelaria (Morón)",
    image: "/Moron.jpg",
    es: { description: "Iglesia Parroquial" },
    en: { description: "Parish Church" },
    address: "Calle Martí 16 e/ Gonzalo Marín y Pedro Medina",
    phone: "33503634",
    massSchedules: [
      { day: "Lunes / Monday", time: "08:30 AM", description: "📍 Templo - Laudes" },
      { day: "Lunes / Monday", time: "09:00 AM", description: "📍 Templo - Celebración de la Palabra / Word Celebration" },
      { day: "Martes / Tuesday", time: "08:30 AM", description: "📍 Templo - Laudes" },
      { day: "Martes / Tuesday", time: "09:00 AM", description: "📍 Templo - Misa / Mass" },
      { day: "Martes / Tuesday", time: "Tarde / Afternoon", description: "📍 Pequeñas comunidades de barrio / Small neighborhood communities" },
      { day: "Miércoles / Wednesday", time: "08:30 AM", description: "📍 Templo - Laudes" },
      { day: "Miércoles / Wednesday", time: "09:00 AM", description: "📍 Templo - Misa / Mass" },
      { day: "Jueves / Thursday", time: "09:00 AM", description: "📍 Capilla Madre del Verbo - Misa / Mass" },
      { day: "Jueves / Thursday", time: "04:00 PM", description: "📍 Templo - Hora Santa con Confesiones / Holy Hour with Confessions" },
      { day: "Jueves / Thursday", time: "05:00 PM", description: "📍 Templo - Misa / Mass" },
      { day: "Viernes / Friday", time: "08:30 AM", description: "📍 Templo - Laudes" },
      { day: "Viernes / Friday", time: "09:00 AM", description: "📍 Templo - Misa / Mass" },
      { day: "Sábado / Saturday", time: "03:00 PM", description: "📍 Casa Parroquial - Catequesis" },
      { day: "Domingo / Sunday", time: "08:30 AM", description: "📍 Templo - Rosario" },
      { day: "Domingo / Sunday", time: "09:00 AM", description: "📍 Templo - Misa / Mass" },
      { day: "Domingo / Sunday", time: "11:00 AM", description: "📍 Capilla Madre del Verbo - Misa / Mass" },
    ],
    otherServices: [
      {
        service: "Sacramento del Bautismo / Baptism Sacrament",
        time: "Dos sábados al mes / Two Saturdays per month",
      },
      {
        service: "Formación Pastoral Juvenil / Youth Pastoral Formation",
        time: "Segundos y cuarto domingo de cada mes / Second and fourth Sunday of each month",
      },
      {
        service: "Formación Pastoral de Familia / Family Pastoral Formation",
        time: "Tercer domingo de cada mes / Third Sunday of each month",
      },
      {
        service: "Oficina Parroquial / Parish Office",
        time: "Martes a Viernes 9:00am - 12:00pm / Tuesday to Friday 9:00am - 12:00pm",
      },
    ],
    communities: [
      {
        name: "Morón. Capilla Madre del Verbo",
        description: "Comunidad Parroquial",
        location: "Ave. Tarafa 169 e/ calle 6 y calle 7",
        personInCharge: "P. Sylwestre Marek Wydra, SVD",
        phone: "33503634",
      },
      {
        name: "Isla de Turiguanó. Capilla Cristo Rey",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Jiordanys Ríos Pulido",
        phone: "Not Found",
      },
      {
        name: "Ranchuelos. Capilla San Antonio de Padua",
        description: "Comunidad Parroquial",
        location: "Circuito norte, carretera central Chambas",
        personInCharge: "Pedro Santiago Pérez",
        phone: "Not Found",
      },{
        name: "Patria. Santa Rita de Casia",
        description: "Comunidad Parroquial",
        location: "Calle 4ta. 15 pasaje 2, barrio Catalina, Central Patria",
        personInCharge: "Hna. Jocerlane Silveira Dos Santos ",
        phone: "Not Found",
      },
      {
        name: "Saladrigas",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Hna. Rosalina Menegheti",
        phone: "Not Found",
      },
      {
        name: "Divina Misericordia",
        description: "Comunidad Parroquial",
        location: "Calle Padre Cano 76",
        personInCharge: "Marta Robinson",
        phone: "Not Found",
      },
      {
        name: "Sagrada Familia",
        description: "Comunidad Parroquial",
        location: "Calle Martí 45 e/ Salomé Machado y Cisneros",
        personInCharge: "María de los Dolores Mendez López",
        phone: "Not Found",
      },
      {
        name: "Espíritu Santo",
        description: "Comunidad Parroquial",
        location: "Carretera Ciego de Ávila",
        personInCharge: "María de los Ángeles Setién Zamora",
        phone: "Not Found",
      },
      {
        name: "Sagrado Corazón de Jesús",
        description: "Comunidad Parroquial",
        location: "Calle Narciso López 305 e/ Callejas y Serafín Sánchez",
        personInCharge: "Ismavys Jiménez Menéndez",
        phone: "Not Found",
      }
    ],
  },
  3: {
    name: "Parroquia de San José Obrero (Arroyo Blanco y Jatibonico)",
    image: "/jatibonico.jpg",
    es: { description: "Iglesia Parroquial" },
    en: { description: "Parish Church" },
    address: "Céspedes # 80 e/ Maceo y Cisneros",
    phone: "41883387",
    massSchedules: [
      { day: "Martes / Tuesday", time: "06:00 PM" },
      { day: "Viernes / Friday", time: "06:00 PM" },
      { day: "Domingo / Sunday", time: "09:00 AM" },
    ],
    otherServices: [
      {
        service: "Grupos Comunitarios / Community Groups",
        time: "Miércoles 6:00 PM / Wednesdays 6:00 PM",
      },
    ],
    communities: [
      {
        name: "San Felipe",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Narmi Aragón Pérez",
        phone: "Not Found",
      },
      {
        name: "El Majá. Beato José López Piteira",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "María Reyes",
        phone: "41871191",
      },
      {
        name: "Arroyo Blanco. San José",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Emma Enrique Acosta",
        phone: "41899488",
      },{
        name: "La Yaya. Inmaculada Concepción de María",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Yanet Almenares Almenares",
        phone: "Not Found",
      },
      {
        name: "Melones. Nuestra Señora de la Caridad",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Marelvis Betancourt Torres",
        phone: "Not Found",
      }
    ],
  },
  4: {
    name: "Parroquia Nuestra Señora del Carmen (Gaspar)",
    image: "/gaspar.jpg",
    es: { description: "Iglesia Parroquial" },
    en: { description: "Parish Church" },
    address: "Calle Paseo, No. 44, e/ Segunda y Tercera, Gaspar.",
    phone: "33 435120",
    massSchedules: [
      { day: "Jueves / Thursday", time: "06:00 PM" },
      { day: "Domingo / Sunday", time: "11:00 AM" },
    ],
    otherServices: [
      {
        service: "Not Found",
        time: "Not Found",
      },
    ],
    communities: [
      {
        name: "Capilla de la Santa Cruz (Baraguá)",
        description: "Comunidad Parroquial",
        location: "Calle Camilo Cienfuegos, S/N, Esquina a calle D, Baraguá",
        personInCharge: "Mons. José Manuel García Sardiñas (Administrador Parroquial)",
        phone: "33 43 3633",
      },
      {
        name: "Comunidad San Judas Tadeo (Colorado)",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Not Found",
        phone: "Not Found",
      },
      {
        name: "Comunidad San Francisco de Asís (San Francisco)",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Not Found",
        phone: "Not Found",
      },{
        name: "Comunidad San Rafael Arcángel (San Rafael)",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Not Found",
        phone: "Not Found",
      },
      {
        name: "Comunidad San Francisco Javier (La Güira)",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Not Found",
        phone: "Not Found",
      },
      {
        name: "Comunidad San Juan Bautista (Jiquimal)",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Not Found",
        phone: "Not Found",
      },
      {
        name: "CComunidad Santa Rita de Casia (La Cuba Vieja)",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Not Found",
        phone: "Not Found",
      }
    ],
  },
  5: {
    name: "Parroquia Nuestra Señora de la Merced (Violeta)",
    image: "/placeholder.jpg",
    es: { description: "Iglesia Parroquial" },
    en: { description: "Parish Church" },
    address: "",
    phone: "(33) 622415 / (33) 622766",
    massSchedules: [
      { day: "Lunes y Viernes / Monday and Friday", time: "07:00 AM", description: "📍 Violeta - Dos veces al mes / Twice a month" },
      { day: "Domingo / Sunday", time: "09:00 AM", description: "📍 Violeta - Cada semana / Every week" },
      { day: "Jueves / Thursday", time: "07:00 AM", description: "📍 Velasco - Una vez al mes / Once a month" },
      { day: "Domingo / Sunday", time: "11:00 AM", description: "📍 Velasco - Cada semana / Every week" },
      { day: "Miércoles / Wednesday", time: "07:00 AM", description: "📍 Cunagua - Una vez al mes / Once a month" },
      { day: "Domingo / Sunday", time: "04:00 PM", description: "📍 Cunagua - Cada semana / Every week" },
      { day: "Sábado / Saturday", time: "09:00 AM", description: "📍 El Mamey - Dos veces al mes / Twice a month" },
      { day: "Sábado / Saturday", time: "08:00 AM", description: "📍 Miraflores Nuevo - Dos veces al mes / Twice a month" },
      { day: "Sábado / Saturday", time: "08:00 AM", description: "📍 Miraflores Viejo - Dos veces al mes / Twice a month" },
      { day: "Domingo / Sunday", time: "03:00 PM", description: "📍 San Antonio, Liborio - Celebración de la Palabra / Word Celebration - Una vez al mes / Once a month" },
      { day: "Domingo / Sunday", time: "03:00 PM", description: "📍 La Loma 1, La Loma 2 - Una vez al mes / Once a month" },
    ],
    otherServices: [
      {
        service: "Rezo del Rosario / Rosary Prayer",
        time: "30 min antes de misas dominicales: Violeta 8:30am, Velasco 10:30am, Cunagua 3:30pm / 30 min before Sunday masses",
      },
      {
        service: "Adoración al Santísimo / Adoration of the Blessed Sacrament",
        time: "Jueves 8:00am - 11:00am / Thursdays 8:00am - 11:00am",
      },
      {
        service: "Primer Viernes y Sábado del mes / First Friday and Saturday",
        time: "Violeta y Cunagua - Reflexión al Sagrado Corazón de Jesús e Inmaculado Corazón de María / Reflection on Sacred Heart and Immaculate Heart",
      },
      {
        service: "Sacramento del Bautismo / Baptism Sacrament",
        time: "Último domingo de cada mes / Last Sunday of each month",
      },
      {
        service: "Misa para los difuntos / Mass for the deceased",
        time: "Violeta: Viernes 7:00am | Velasco: Jueves 7:00am | Cunagua: Miércoles 7:00am",
      },
      {
        service: "Comedores / Dining Halls",
        time: "Violeta: Desayuno Lun-Vie 7:00am, Almuerzo Jue 10:00am | Cunagua y El Mamey: Desayuno Lun-Vie / Breakfast Mon-Fri",
      },
    ],
    communities: [
      {
        name: "Miraflores Viejo",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Not Found",
        phone: "Not Found",
        massSchedules: [
          { day: "Sábado / Saturday", time: "08:00 AM", description: "Santa Misa - Dos veces al mes / Twice a month" },
        ],
      },
      {
        name: "Miraflores Nuevo",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Not Found",
        phone: "Not Found",
        massSchedules: [
          { day: "Sábado / Saturday", time: "08:00 AM", description: "Santa Misa - Dos veces al mes / Twice a month" },
        ],
      },
      {
        name: "El Mamey",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Not Found",
        phone: "Not Found",
        massSchedules: [
          { day: "Sábado / Saturday", time: "09:00 AM", description: "Santa Misa - Dos veces al mes / Twice a month" },
        ],
      },
      {
        name: "Velazco",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Not Found",
        phone: "Not Found",
        massSchedules: [
          { day: "Jueves / Thursday", time: "07:00 AM", description: "Santa Misa - Una vez al mes / Once a month" },
          { day: "Domingo / Sunday", time: "11:00 AM", description: "Santa Misa - Todas las semanas / Every week" },
        ],
      },
      {
        name: "Liborio",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Not Found",
        phone: "Not Found",
        massSchedules: [
          { day: "Domingo / Sunday", time: "03:00 PM", description: "Celebración de la Palabra / Word Celebration - Una vez al mes / Once a month" },
        ],
      },
      {
        name: "San Antonio",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Not Found",
        phone: "Not Found",
        massSchedules: [
          { day: "Domingo / Sunday", time: "03:00 PM", description: "Celebración de la Palabra / Word Celebration - Una vez al mes / Once a month" },
        ],
      },
      {
        name: "Cunagua",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Not Found",
        phone: "Not Found",
        massSchedules: [
          { day: "Miércoles / Wednesday", time: "07:00 AM", description: "Santa Misa - Una vez al mes / Once a month" },
          { day: "Domingo / Sunday", time: "04:00 PM", description: "Santa Misa - Toda semana / Every week" },
        ],
      },
      {
        name: "La 28",
        description: "Not Found",
        location: "Not Found",
        personInCharge: "Not Found",
        phone: "Not Found",
      },
      {
        name: "La 26",
        description: "Not Found",
        location: "Not Found",
        personInCharge: "Not Found",
        phone: "Not Found",
      },
      {
        name: "La 30",
        description: "Not Found",
        location: "Not Found",
        personInCharge: "Not Found",
        phone: "Not Found",
      },
      {
        name: "La Loma 1",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Not Found",
        phone: "Not Found",
        massSchedules: [
          { day: "Domingo / Sunday", time: "03:00 PM", description: "Santa Misa - Una vez al mes / Once a month" },
        ],
      },
      {
        name: "La Loma 2",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Not Found",
        phone: "Not Found",
        massSchedules: [
          { day: "Domingo / Sunday", time: "03:00 PM", description: "Santa Misa - Una vez al mes / Once a month" },
        ],
      },
      {
        name: "La 21",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Not Found",
        phone: "Not Found",
        massSchedules: [
          { day: "Domingo / Sunday", time: "Por confirmar / To be confirmed", description: "Santa Misa" },
        ],
      },
      {
        name: "La Victoria",
        description: "Not Found",
        location: "Not Found",
        personInCharge: "Not Found",
        phone: "Not Found",
      },
      {
        name: "Veracruz",
        description: "Not Found",
        location: "Not Found",
        personInCharge: "Not Found",
        phone: "Not Found",
      },
      {
        name: "La isabelita",
        description: "Not Found",
        location: "Not Found",
        personInCharge: "Not Found",
        phone: "Not Found",
      }
    ],
  },
  6: {
    name: "Zona Pastoral San José (Majagua)",
    image: "/placeholder.jpg",
    es: { description: "Iglesia Parroquial" },
    en: { description: "Parish Church" },
    address: "Antonio Maceo #64 e/ Paseo Martí y Justo Sánchez",
    phone: "(33) 399105",
    massSchedules: [
      { day: "Miércoles / Wednesday", time: "05:00 PM", description: "Misa de difuntos / Mass for the deceased" },
      { day: "Sábado / Saturday", time: "03:00 PM", description: "Catequesis / Catechism" },
      { day: "Domingo / Sunday", time: "03:00 PM", description: "Misa dominical / Sunday Mass" },
      { day: "4to Domingo / 4th Sunday", time: "02:00 PM", description: "Bautizo / Baptism" },
    ],
    otherServices: [
      {
        service: "Bautizos / Baptisms",
        time: "4to domingo del mes 2:00 PM / 4th Sunday 2:00 PM",
      },
      {
        service: "Catequesis / Catechism",
        time: "Sábados 3:00 PM / Saturdays 3:00 PM",
      },
    ],
    communities: [
      {
        name: "Algodones",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Not Found",
        phone: "Not Found",
      },
      {
        name: "Las Trozas",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Not Found",
        phone: "Not Found",
      },
      {
        name: "Limones Palmero",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Not Found",
        phone: "Not Found",
      },
      {
        name: "Derramadero",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Not Found",
        phone: "Not Found",
      }
    ],
  },
  7: {
    name: "Parroquia Nuestra Señora de la Caridad (Pina)",
    image: "/Pina.jpg",
    es: { description: "Iglesia Parroquial" },
    en: { description: "Parish Church" },
    address: "Cándido González # 46",
    phone: "63866824",
    massSchedules: [
      { day: "Viernes / Friday", time: "04:00 PM", description: "📍 Parroquia / Parish" },
      { day: "Domingo / Sunday", time: "09:00 AM", description: "📍 Parroquia / Parish" },
      { day: "Sábado / Saturday", time: "09:00 AM", description: "📍 Comunidad Ceballos" },
      { day: "4to Domingo / 4th Sunday", time: "03:00 PM", description: "📍 Comunidad Naranjo" },
      { day: "2do Domingo / 2nd Sunday", time: "03:00 PM", description: "📍 Comunidad Guanito" },
    ],
    otherServices: [
      {
        service: "Catequesis niños / Children's Catechism",
        time: "Domingos después de la misa / Sundays after Mass",
      },
      {
        service: "Catecúmenos / Catechumens",
        time: "1er y último domingo del mes después de la misa / 1st and last Sunday after Mass",
      },
    ],
    communities: [
      {
        name: "Ceballos. San Juan de Dios ",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Dorellis Cruz García",
        phone: "Not Found",
        massSchedules: [
          { day: "Sábado / Saturday", time: "09:00 AM" },
        ],
      },
      {
        name: "Guanito",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Grexi Hernández Alonso",
        phone: "Not Found",
        massSchedules: [
          { day: "2do Domingo / 2nd Sunday", time: "03:00 PM" },
        ],
      },
      {
        name: "Naranjo",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Liuba Gandarela",
        phone: "Not Found",
        massSchedules: [
          { day: "4to Domingo / 4th Sunday", time: "03:00 PM" },
        ],
      }
    ],
  },
  8: {
    name: "Zona Pastoral Sagrado Corazón (Venezuela)",
    image: "/placeholder.jpg",
    es: { description: "Iglesia Parroquial" },
    en: { description: "Parish Church" },
    address: "Ave. José Martí # 39",
    phone: "33492315 / 5017 2480",
    massSchedules: [
      { day: "Miércoles / Wednesday", time: "04:30 PM", description: "📍 Venezuela" },
      { day: "Domingo / Sunday", time: "09:00 AM", description: "📍 Venezuela" },
      { day: "1er Domingo / 1st Sunday", time: "03:00 PM", description: "📍 La Ofelia, La Isidora y La Eduviges - Misa o Celebración de la Palabra / Mass or Word Celebration" },
    ],
    otherServices: [
      {
        service: "Confesiones / Confessions",
        time: "Miércoles después de la misa / Wednesdays after Mass",
      },
    ],
    communities: [
      {
        name: "Júcaro. Nuestra Señora de la Caridad",
        description: "Comunidad Parroquial",
        location: "Calle 4 # 32. Palmarito",
        personInCharge: "Mayra Hernández Hernández y Manuel Pérez Fidalgo",
        phone: "3349 8290",
      },
      {
        name: "Macizo. Nuestra Señora de Fátima",
        description: "Comunidad Parroquial",
        location: "Edificio 5 Apto 9",
        personInCharge: "Zoraida Baños y Faustino Zamora Sardinas",
        phone: "Not Found",
      },
      {
        name: "La Eduviges. Madre Teresa de Calcuta",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "María Rosa Torres Milián",
        phone: "Not Found",
        massSchedules: [
          { day: "1er Domingo / 1st Sunday", time: "03:00 PM", description: "Misa o Celebración de la Palabra / Mass or Word Celebration" },
        ],
      },
      {
        name: "La Ofelia.  Santa Teresita del  Niño Jesús",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Rafaela (Lunga) Ramírez Méndez y Carlos Luis López Arias",
        phone: "Not Found",
        massSchedules: [
          { day: "1er Domingo / 1st Sunday", time: "03:00 PM", description: "Misa o Celebración de la Palabra / Mass or Word Celebration" },
        ],
      },
      {
        name: "La Isidora.  San Isidro Labrador",
        description: "Comunidad Parroquial",
        location: "Not Found",
        personInCharge: "Freddy Cisneros",
        phone: "Not Found",
        massSchedules: [
          { day: "1er Domingo / 1st Sunday", time: "03:00 PM", description: "Misa o Celebración de la Palabra / Mass or Word Celebration" },
        ],
      }
    ],
  },
  9: {
    name: "Parroquia Inmaculada Concepción (Chambas)",
    image: "/Chambas.jpg",
    es: { description: "Iglesia Parroquial" },
    en: { description: "Parish Church" },
    address: "Agramonte # 25 e/ Las Palmas y Jesús Espinosa",
    phone: "53422125",
    massSchedules: [
      { day: "Lunes a Jueves / Monday to Thursday", time: "04:00 PM", description: "📍 Chambas" },
      { day: "Viernes / Friday", time: "03:00 PM", description: "📍 Piedra" },
      { day: "Sábado / Saturday", time: "09:00 AM", description: "📍 Nelly" },
      { day: "Sábado / Saturday", time: "03:00 PM", description: "📍 Tamarindo y Florencia" },
      { day: "Domingo / Sunday", time: "09:00 AM", description: "📍 Chambas y Falla" },
      { day: "Domingo / Sunday", time: "02:00 PM", description: "📍 Punta Alegre" },
      { day: "Domingo / Sunday", time: "03:00 PM", description: "📍 El Asiento y Los Perros" },
      { day: "Domingo / Sunday", time: "03:30 PM", description: "📍 Punta San Juan" },
      { day: "Otras Comunidades / Other Communities", time: "Visitas programadas / Scheduled visits", description: "📍 El Calvario, Biscucia, Mabuya" },
    ],
    otherServices: [
      {
        service: "Sacramento de Reconciliación / Sacrament of Reconciliation",
        time: "Antes o después de la Eucaristía / Before or after Mass",
      },
      {
        service: "Rezo del Rosario / Rosary Prayer",
        time: "Chambas: Domingos 8:30am | En comunidades cuando no hay Agentes de Pastoral o sacerdote / In communities when no Pastoral Agents or priest",
      },
      {
        service: "Catequesis de Niños / Children's Catechesis",
        time: "El Calvario: Mié 3pm | Biscucia: Jue 3pm | Mabuya: Jue 3pm | Piedra: Jue 4pm | Chambas: Sáb 3pm | Florencia y Tamarindo: Sáb 2:30pm | El Asiento: Dom 3pm",
      },
      {
        service: "Catequesis de Adultos y Acompañamiento Prematrimonial / Adult Catechesis and Pre-Marriage Accompaniment",
        time: "Chambas: Domingos 11:00am | En comunidades: material y reuniones programadas / In communities: materials and scheduled meetings",
      },
      {
        service: "Sacramento del Bautismo / Baptism Sacrament",
        time: "Chambas: 1 vez al mes, Domingos 9:00am (2 reuniones previas con padre y madre) / Once a month, Sundays 9:00am (2 prior meetings with parents) | Comunidades: Durante la Eucaristía / In communities: During Mass",
      },
      {
        service: "Misas de Difuntos / Masses for the Deceased",
        time: "Se requiere presencia de quien hace la intención. No se admiten segundos estipendios / Requires presence of person requesting. No second stipends accepted",
      },
      {
        service: "Responsos en el Cementerio / Cemetery Prayers",
        time: "Chambas: En coordinación con las familias / In coordination with families",
      },
      {
        service: "Oficina Parroquial / Parish Office",
        time: "Lunes a Viernes 8:30am - 12:00pm / Monday to Friday 8:30am - 12:00pm",
      },
      {
        service: "Atención de Medicamentos / Medicine Distribution",
        time: "Chambas: Lun-Vie 8:30am-9:30am | En comunidades en coordinación con Chambas (prioridad: casos urgentes, personas acompañadas por agentes de pastoral de la salud) / In communities coordinated with Chambas (priority: urgent cases, people accompanied by health pastoral agents)",
      },
      {
        service: "Comedor Social / Social Dining Hall",
        time: "Sábados 11:30am (se lleva a ancianos o encamados) / Saturdays 11:30am (delivered to elderly or bedridden)",
      },
    ],
    communities: [
      {
        name: "Falla. Capilla San Laureano",
        description: "Comunidad Parroquial",
        location: "C/ Enrique varona 17",
        personInCharge: "Aurora Elgis Villares Núñez",
        phone: "33568407",
      },
      {
        name: "Tamarindo. Capilla Nuestra Señora de Fátima",
        description: "Comunidad Parroquial",
        location: "C/  Indalecio Borroto 6",
        personInCharge: "Ramona Medina Valdivia",
        phone: "Not Found",
      },
      {
        name: "Florencia. Capilla Nuestra Señora de la Caridad",
        description: "Comunidad Parroquial",
        location: "C/ Martí 169",
        personInCharge: "Ruth Félida Oquendo Jiménez",
        phone: "Not Found",
      },
      {
        name: "Piedra. Capilla Nuestra Señora de la Caridad",
        description: "Comunidad Parroquial",
        location: "La Gallería. Chambas",
        personInCharge: "Mariela Urquijo  Rodríguez",
        phone: "Not Found",
      },
      {
        name: "Mabuya. Capilla María Milagrosa",
        description: "Comunidad Parroquial",
        location: "Callejón antes de la Capilla, tercera casa",
        personInCharge: "Xiomara Pérez",
        phone: "Not Found",
      },
      {
        name: "Biscusia. Capilla Santa Mónica",
        description: "Comunidad Parroquial",
        location: "Calle tercera, paralela a la de la Capilla",
        personInCharge: "Alicia Pérez Orisondo",
        phone: "Not Found",
      },
      {
        name: "El Asiento. Capilla San Agustín",
        description: "Comunidad Parroquial",
        location: "Al otro lado del puente, segunda calle, izquierda",
        personInCharge: "Yumisleidy Imbert",
        phone: "Not Found",
      },
      {
        name: "Los Perros. Casa de Misión",
        description: "Comunidad Parroquial",
        location: "Primer callejón de tierra pasado la curva, a la derecha",
        personInCharge: "Ericelia Fuentes Jiménez",
        phone: "Not Found",
      },
      {
        name: "Punta Alegre. Capilla Nuestra Señora de la Caridad",
        description: "Comunidad Parroquial",
        location: "C/ Martí 2",
        personInCharge: "María Eugenia Hernández Aja",
        phone: "Not Found",
      },
      {
        name: "Nelly. Oratorio Nuestra Señora de la Caridad",
        description: "Comunidad Parroquial",
        location: "Finca Quiñones, Chambas",
        personInCharge: "Omaida Estévez Solí",
        phone: "Not Found",
      }
    ],
  },
};

export default function ParishPage() {
  const { language } = useLanguage()
  const t = translations[language]
  const params = useParams()
  const parishId = Number.parseInt(params.id as string)
  const parish = parishDetails[parishId as keyof typeof parishDetails]
  const [showAllCommunities, setShowAllCommunities] = useState(false)
  
  const INITIAL_COMMUNITIES_COUNT = 3
  const hasMoreCommunities = parish?.communities && parish.communities.length > INITIAL_COMMUNITIES_COUNT
  const displayedCommunities = showAllCommunities 
    ? parish?.communities 
    : parish?.communities?.slice(0, INITIAL_COMMUNITIES_COUNT)

  if (!parish) {
    return (
      <>
        <Header />
        <main className="container mx-auto px-4 py-12">
          <p className="text-center text-muted-foreground">
            Parroquia no encontrada / Parish not found
          </p>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="min-h-screen relative overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">
        {/* iOS-style animated background mesh */}
        <div className="fixed inset-0 -z-10 overflow-hidden opacity-40">
          <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-gradient-to-br from-primary/30 via-primary/20 to-transparent rounded-full blur-[80px] animate-float" />
          <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-gradient-to-tr from-secondary/30 via-accent/20 to-transparent rounded-full blur-[100px] animate-float" style={{ animationDelay: '3s', animationDuration: '8s' }} />
          <div className="absolute top-[40%] right-[10%] w-[400px] h-[400px] bg-gradient-to-bl from-accent/25 to-transparent rounded-full blur-[90px] animate-float" style={{ animationDelay: '1.5s', animationDuration: '10s' }} />
        </div>

        {/* Hero Section - iOS style */}
        <div className="relative py-16 backdrop-blur-3xl">
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background/40" />
          <div className="container mx-auto px-4 relative z-10">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-3 tracking-tight">
              {parish.name}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground/90">
              {parish[language].description}
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8 relative">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Contact Info - iOS Material Style */}
            <div className="group relative overflow-hidden rounded-[28px] p-[2px] transition-all duration-500 hover:scale-[1.02] h-full">
              {/* iOS-style border gradient */}
              <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-white/70 via-white/50 to-white/30" />
              
              {/* Main glass card */}
              <div className="relative rounded-[26px] backdrop-blur-3xl bg-gradient-to-br from-background/70 via-background/50 to-background/30 p-6 h-full shadow-[0_12px_48px_rgba(0,0,0,0.18)] border border-white/40">
                {/* Subtle inner glow */}
                <div className="absolute inset-0 rounded-[26px] bg-gradient-to-br from-white/15 via-white/5 to-transparent opacity-80" />
                
                {/* Noise texture for realism */}
                <div className="absolute inset-0 rounded-[26px] opacity-[0.03] mix-blend-overlay pointer-events-none"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
                  }}
                />

                <div className="relative z-10">
                  <h2 className="text-xl font-semibold text-foreground mb-4 tracking-tight">
                    {t.parishes.parishContact}
                  </h2>
                  <div className="space-y-4">
                    <div className="group/item">
                      <p className="font-medium text-foreground/90 mb-1 text-xs tracking-wide uppercase">
                        {t.parishes.address}
                      </p>
                      <p className="text-muted-foreground text-sm leading-relaxed">{parish.address}</p>
                    </div>
                    <div className="group/item">
                      <p className="font-medium text-foreground/90 mb-1 text-xs tracking-wide uppercase">
                        {t.parishes.phone}
                      </p>
                      <p className="text-muted-foreground text-sm">{parish.phone}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Parish Image */}
            <div className="group relative overflow-hidden rounded-[28px] p-[2px] transition-all duration-500 hover:scale-[1.02]">
              <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-white/70 via-white/50 to-white/30" />
              
              <div className="relative rounded-[26px] backdrop-blur-3xl bg-gradient-to-br from-background/70 via-background/50 to-background/30 overflow-hidden shadow-[0_12px_48px_rgba(0,0,0,0.18)] border border-white/40">
                <div className="absolute inset-0 rounded-[26px] bg-gradient-to-br from-white/15 via-white/5 to-transparent opacity-80" />
                
                <div className="relative z-10 aspect-[4/3]">
                  <img
                    src={parish.image || "/placeholder.jpg"}
                    alt={parish.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <p className="text-white font-semibold text-sm">
                      {language === "es" ? "Iglesia" : "Church"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mass Schedules - iOS Material Style */}
          <div className="group relative overflow-hidden rounded-[28px] p-[2px] transition-all duration-500 hover:scale-[1.01] mb-8">
            <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-white/70 via-white/50 to-white/30" />
            
            <div className="relative rounded-[26px] backdrop-blur-3xl bg-gradient-to-br from-background/70 via-background/50 to-background/30 p-8 shadow-[0_12px_48px_rgba(0,0,0,0.18)] border border-white/40">
              <div className="absolute inset-0 rounded-[26px] bg-gradient-to-br from-white/15 via-white/5 to-transparent opacity-80" />
              
              <div className="absolute inset-0 rounded-[26px] opacity-[0.03] mix-blend-overlay pointer-events-none"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
                }}
              />

              <div className="relative z-10">
                <h2 className="text-2xl font-semibold text-foreground mb-6 tracking-tight">
                  {t.parishes.massSchedules}
                </h2>
                <div className="overflow-x-auto -mx-4 px-4">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="text-left py-4 px-4 font-medium text-foreground/80 tracking-wide">
                          {language === "es" ? "Día / Day" : "Day / Día"}
                        </th>
                        <th className="text-left py-4 px-4 font-medium text-foreground/80 tracking-wide">{t.parishes.schedule}</th>
                        <th className="text-left py-4 px-4 font-medium text-foreground/80 tracking-wide">
                          {language === "es" ? "Lugar" : "Location"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {parish.massSchedules.map((schedule, index) => (
                        <tr
                          key={index}
                          className="border-b border-white/5 hover:bg-white/5 transition-all duration-200"
                        >
                          <td className="py-4 px-4 text-muted-foreground">{schedule.day}</td>
                          <td className="py-4 px-4 text-foreground font-medium">{schedule.time}</td>
                          <td className="py-4 px-4 text-primary font-medium">{'description' in schedule ? schedule.description : ""}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* Other Services - iOS Material Style */}
          <div className="group relative overflow-hidden rounded-[28px] p-[2px] transition-all duration-500 hover:scale-[1.01]">
            <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-white/70 via-white/50 to-white/30" />
            
            <div className="relative rounded-[26px] backdrop-blur-3xl bg-gradient-to-br from-background/70 via-background/50 to-background/30 p-8 shadow-[0_12px_48px_rgba(0,0,0,0.18)] border border-white/40">
              <div className="absolute inset-0 rounded-[26px] bg-gradient-to-br from-white/15 via-white/5 to-transparent opacity-80" />
              
              <div className="absolute inset-0 rounded-[27px] opacity-[0.015] mix-blend-overlay pointer-events-none"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
                }}
              />

              <div className="relative z-10">
                <h2 className="text-2xl font-semibold text-foreground mb-6 tracking-tight">
                  {t.parishes.otherServices}
                </h2>
                <div className="space-y-1">
                  {parish.otherServices.map((service, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-start p-4 rounded-2xl hover:bg-white/5 transition-all duration-200 -mx-2"
                    >
                      <div>
                        <p className="font-medium text-foreground mb-1">
                          {service.service}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {service.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Communities Section with Glassmorphism */}
          {parish.communities && parish.communities.length > 0 && (
            <div className="mt-12">
              <h2 className="text-3xl font-bold text-foreground mb-2">
                {language === "es"
                  ? "Comunidades Parroquiales"
                  : "Parish Communities"}
              </h2>
              <p className="text-muted-foreground mb-8">
                {language === "es"
                  ? "Descubre las diferentes comunidades que forman parte de nuestra parroquia"
                  : "Discover the different communities that are part of our parish"}
              </p>

              <div className="relative">
                {/* Grid of communities */}
                <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-500 ${!showAllCommunities && hasMoreCommunities ? 'pb-32' : ''}`}>
                  {displayedCommunities?.map((community, index) => (
                    <div
                      key={index}
                      className="group relative overflow-hidden rounded-2xl"
                      style={{
                        animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                      }}
                    >
                      {/* Glassmorphism Card */}
                      <div className="relative h-full p-8 backdrop-blur-3xl bg-gradient-to-br from-primary/15 via-background/40 to-secondary/15 border border-white/40 shadow-[0_12px_48px_rgba(0,0,0,0.18)] hover:shadow-[0_16px_64px_rgba(0,0,0,0.24)] transition-all duration-500 hover:scale-[1.02] hover:border-primary/50">
                        {/* Liquid glass effect - Lava Lamp Animation - Positioned INSIDE visible area */}
                        <div className="absolute top-4 right-4 w-32 h-32 bg-primary/70 blur-[80px] animate-lava rounded-full" style={{ animationDelay: '0s', animationDuration: '6s' }} />
                        <div className="absolute bottom-4 left-4 w-32 h-32 bg-secondary/70 blur-[80px] animate-lava rounded-full" style={{ animationDelay: '2s', animationDuration: '7s' }} />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-accent/60 blur-[90px] animate-lava rounded-full" style={{ animationDelay: '3s', animationDuration: '8s' }} />

                        {/* Content */}
                        <div className="relative z-10">
                          {/* Icon */}
                          <div className="mb-4 w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center backdrop-blur-sm border border-white/20 group-hover:scale-110 transition-transform duration-300">
                            <span className="text-2xl">🙏</span>
                          </div>

                          {/* Title */}
                          <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                            {community.name}
                          </h3>

                          {/* Description */}
                          <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                            {community.description}
                          </p>

                          {/* Location */}
                          <div className="flex items-center gap-2 text-sm mb-2">
                            <span className="text-primary">📍</span>
                            <span className="text-muted-foreground">
                              {community.location}
                            </span>
                          </div>
                          {/* Person in Charge */}
                          {community.personInCharge && (
                            <div className="flex items-center gap-2 text-sm mb-2">
                              <span className="text-primary">👨‍💼</span>
                              <span className="text-muted-foreground">
                                {community.personInCharge}
                              </span>
                            </div>
                          )}
                          {/* Phone*/}
                          {community.phone && (
                            <div className="flex items-center gap-2 text-sm">
                              <span className="text-primary">📞</span>
                              <span className="text-muted-foreground">
                                {community.phone}
                              </span>
                            </div>
                          )}

                          {/* Shine effect on hover */}
                          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Gradient fade overlay and "See More" button */}
                {hasMoreCommunities && !showAllCommunities && (
                  <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-background via-background/90 to-transparent pointer-events-none">
                    <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 pointer-events-auto">
                      <Button
                        size="lg"
                        onClick={() => setShowAllCommunities(true)}
                        className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-2xl hover:shadow-primary/50 transition-all duration-300 hover:scale-105 backdrop-blur-sm"
                      >
                        <span className="flex items-center gap-2">
                          {language === "es" ? "Ver más comunidades" : "See more communities"}
                          <span className="text-lg animate-bounce">↓</span>
                        </span>
                      </Button>
                    </div>
                  </div>
                )}

                {/* "Show Less" button */}
                {showAllCommunities && hasMoreCommunities && (
                  <div className="flex justify-center mt-8">
                    <Button
                      size="lg"
                      onClick={() => setShowAllCommunities(false)}
                      variant="outline"
                      className="hover:bg-muted transition-all duration-300 hover:scale-105"
                    >
                      <span className="flex items-center gap-2">
                        {language === "es" ? "Ver menos" : "See less"}
                        <span className="text-lg">↑</span>
                      </span>
                    </Button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

<style jsx>{`
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`}</style>;

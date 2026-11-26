// Demo para Serrano Carpintería Metálica (Horta-Guinardó, Barcelona). Datos y reseñas de su ficha de Google
// (26/11/2026). Su ficha no tiene fotos propias: todas las fotos son de IA del template (etiqueta «Imagen
// generada con IA») y no hay obras en /trabajos. PENDIENTE con el cliente: email, nombreLegal y
// nif (provisionales) y sus fotos de trabajos antes de publicar con indexar: true. Ver CLIENTE-REAL.md.
import { defineSiteConfig } from "@andrei-leads/core";

export default defineSiteConfig({
  negocio: {
    nombre: "Serrano Carpintería Metálica",
    nombreLegal: "Serrano Carpintería Metálica", // PROVISIONAL: razón social sin confirmar
    nif: "B00000000", // PROVISIONAL: no confirmado
    sector: "Carpintería de aluminio",
    descripcionCorta: "Taller familiar en Horta-Guinardó: ventanas de aluminio, cerramientos de terraza, motores de persiana, rejas y barandillas.",
    tipoSchema: ["HomeAndConstructionBusiness"],
  },
  contacto: {
    telefono: "+34637551553", // móvil que dio ysst (fijo de la ficha: 934 07 07 57)
    whatsapp: "+34637551553",
    email: "info@serranocarpinteria.example", // PROVISIONAL: la ficha no trae email
    direccion: { calle: "Carrer de la Conca de Tremp, 123", cp: "08032", ciudad: "Barcelona", provincia: "Barcelona" },
    horario: [
      { dias: ["lunes", "martes", "miercoles", "jueves", "viernes"], abre: "09:00", cierra: "13:00" },
      { dias: ["lunes", "martes", "miercoles", "jueves"], abre: "15:00", cierra: "18:00" },
    ],
    urgencias24h: false,
    fichaGoogle: "https://www.google.com/maps/place/?q=place_id:ChIJz5EpIrOipBIRckIOHvsfH6s",
  },
  zonas: [],
  servicios: [
    {
      titulo: "Ventanas de aluminio",
      slug: "ventanas-aluminio",
      descripcion: "Ventanas de aluminio a medida para toda la casa, medidas y montadas por nosotros.",
      contenido: [
        "Venimos a ver los huecos, te enseñamos las opciones de perfil y de cristal y te damos el presupuesto.",
        "Montamos las ventanas nuevas y dejamos cada una sellada y ajustada. Si quieres cambiar todo el aluminio de casa a la vez, lo organizamos contigo.",
      ],
      incluye: ["Medición de los huecos", "Ventanas a medida", "Montaje y sellado"],
      imagenes: [{ src: "/fotos-ia/servicio-cambio-ventanas.jpg", alt: "Ventana nueva blanca en una fachada de ladrillo visto, vista desde la calle", origen: "ia" }],
      preguntas: [],
    },
    {
      titulo: "Cerramientos de terraza",
      slug: "cerramientos-terraza",
      descripcion: "Cerramos terrazas y balcones con aluminio y cristal para usarlos todo el año.",
      contenido: [
        "Cerramos la terraza o el balcón con perfiles de aluminio y cristal hechos a la medida del hueco. Entra la misma luz y se queda fuera el ruido, el polvo y el frío.",
        "Elegimos contigo el color del perfil para que case con el resto de la fachada.",
      ],
      incluye: ["Medición", "Perfiles y cristal a medida", "Montaje y sellado"],
      imagenes: [{ src: "/fotos-ia/servicio-cierros.jpg", alt: "Balcón de un primer piso cerrado con aluminio blanco y cristal", origen: "ia" }],
      preguntas: [],
    },
    {
      titulo: "Motores de persiana",
      slug: "motores-persiana",
      descripcion: "Instalamos y cambiamos motores de persiana, con pulsador en la pared.",
      contenido: [
        "Ponemos motor a la persiana que ya tienes o cambiamos el que ha dejado de funcionar, también en persianas exteriores.",
      ],
      incluye: ["Revisión de la persiana", "Motor nuevo y pulsador", "Ajuste de finales de carrera"],
      imagenes: [{ src: "/fotos-ia/servicio-persianas.jpg", alt: "Tres persianas grises a medio bajar en una fachada al sol", origen: "ia" }],
      preguntas: [],
    },
    {
      titulo: "Rejas",
      slug: "rejas",
      descripcion: "Rejas a medida para ventanas y balcones, montadas en los plazos acordados.",
      contenido: ["Medimos cada ventana y montamos las rejas a medida, en la fecha que acordamos contigo."],
      incluye: ["Medición", "Rejas a medida", "Montaje"],
      imagenes: [{ src: "/fotos-ia/servicio-rejas.jpg", alt: "Reja negra de forja con volutas en la ventana de un bajo", origen: "ia" }],
      preguntas: [],
    },
    {
      titulo: "Barandillas para ventanas",
      slug: "barandillas",
      descripcion: "Barandillas para ventanas y balcones, a la medida del hueco.",
      contenido: ["Montamos barandillas de protección en ventanas y balcones. Cuéntanos qué material buscas y te decimos qué opciones tenemos."],
      incluye: ["Medición", "Barandilla a medida", "Montaje"],
      imagenes: [{ src: "/fotos-ia/servicio-barandillas.jpg", alt: "Barandilla de hierro negro en el balcón de una ventana, vista desde la calle", origen: "ia" }],
      preguntas: [],
    },
  ],
  trabajos: [],
  resenas: [
    { autor: "Mariadelacabeza M.", puntuacion: 5, fuente: "google", texto: "Servicio impecable. El carpintero de aluminio ha demostrado ser un profesional de 10 en todos los aspectos: precio justo, rapidez en la ejecución y una calidad de servicio inmejorable. ¡Totalmente recomendable!" },
    { autor: "Antonio G.", puntuacion: 5, fuente: "google", texto: "Un servicio impecable. Hoy ha venido Juan a jugarse la vida cambiando un motor de persiana exterior y ha quedado perfecto. Nos instalaron todo el aluminio de casa, e hicieron un cerramiento, que después de 7 años, sigue perfecto. Muy profesionales." },
    { autor: "Marcos R.", puntuacion: 5, fuente: "google", texto: "El Sr. Juan ha sido rápido, de palabra en los plazos de montaje acordados, eficiente y ajustado en los precios. La instalación de las rejas ha quedado muy bien. Lo recomiendo plenamente." },
    { autor: "César F.", puntuacion: 5, fuente: "google", texto: "Buen trabajo y rapidez, muy honest@s." },
    { autor: "Xavier A.", puntuacion: 5, fuente: "google", texto: "Servicio serio y profesional a precios competentes. Recomendado cien por cien!!" },
  ],
  proceso: [],
  garantias: [],
  acreditaciones: [],
  marcas: [],
  empresa: {
    historia: [
      "Somos un taller familiar de carpintería de aluminio en Horta-Guinardó, en la calle Conca de Tremp.",
      "Juan se encarga de las instalaciones: ventanas, cerramientos de terraza, rejas, barandillas y motores de persiana. Hay clientes con todo el aluminio de casa puesto por nosotros desde hace años.",
    ],
    imagenes: [
      { src: "/fotos-ia/taller-nave.jpg", alt: "Taller con perfiles de aluminio en estanterías y una mesa de corte", origen: "ia" },
      { src: "/fotos-ia/taller-furgoneta.jpg", alt: "Furgoneta blanca de trabajo con perfiles en la baca", origen: "ia" },
    ],
    equipo: [{ nombre: "Juan", cargo: "Instalación y montaje" }],
  },
  imagenesHero: [
    { src: "/fotos-ia/servicio-comunidad.jpg", alt: "Bloque de pisos con todas las ventanas iguales en blanco", origen: "ia" },
  ],
  galeria: [],
  preguntas: [],
  seo: {
    titulo: "Carpintería de aluminio en Barcelona | Serrano",
    descripcion: "Ventanas de aluminio, cerramientos de terraza, motores de persiana, rejas y barandillas en Horta-Guinardó (Barcelona).",
    url: "https://web-serrano-carpinteria.vercel.app",
  },
  analitica: { vercel: true },
});

import tropikosImg from "@/assets/tropikos.jpg.asset.json";
import tropikos2 from "@/assets/tropikos-2.jpg.asset.json";
import tropikos3 from "@/assets/tropikos-3.jpg.asset.json";
import oskrImg from "@/assets/oskr.jpg.asset.json";
import oskr2 from "@/assets/oskr-2.jpg.asset.json";
import oskr3 from "@/assets/oskr-3.jpg.asset.json";
import yanezImg from "@/assets/yanez.jpg.asset.json";
import yanez2Img from "@/assets/yanez-2.jpg.asset.json";
import yanez3Img from "@/assets/yanez-3.jpg.asset.json";
import type { Socials } from "@/components/SocialIcons";

export type Artist = {
  slug: string;
  name: string;
  genre: string;
  img: string;
  gallery: string[];
  socials: Socials;
  bio: { es: string[]; en: string[] };
};

export const ARTISTS: Artist[] = [
  {
    slug: "tropikos",
    name: "TROPIKOS",
    genre: "Tech House",
    img: tropikosImg.url,
    gallery: [tropikos2.url, tropikos3.url],
    socials: {
      instagram: "https://www.instagram.com/_tropikos_",
      soundcloud: "https://soundcloud.com/tropikos",
      ra: "https://es.ra.co/dj/tropikos",
      youtube: "https://www.youtube.com/@tropikos",
      email: "mailto@tolmrecords.com",
    },
    bio: {
      es: [
        "Tropikos es un dúo de DJs y productores originario de Guadalajara, conformado por José Luis Abundiz (a.k.a ABU) y Oswaldo Silva (a.k.a Walldroo). Se han consolidado como uno de los proyectos emergentes más versátiles y enérgicos dentro de la escena electrónica local.",
        "Su propuesta musical explora principalmente el house y el tech house, incorporando también elementos de deep, tribal y funk house. El resultado es un viaje sonoro impulsado por el groove, lleno de ritmo y energía, que conecta de manera natural con la pista de baile.",
        "En su corta trayectoria, Tropikos se ha presentado en venues clave de Guadalajara como Casa Cobra, Los Gallos Garden, Tito Club, El Rey Mezcalería, Fauno Club, PIMP, Deep Club y Nova, entre otros. También han expandido su presencia a otras ciudades, con presentaciones en Radio Escondido en Ciudad de México, Frester Room en Tepatitlán y Le Music en La Piedad.",
        "Son fundadores de Tölm Records, un sello discográfico independiente, colectivo y agencia de representación enfocado en el house, dedicado a impulsar talento emergente y promover una cultura sonora basada en la autenticidad y el groove.",
        "Con un crecimiento constante y un sonido cada vez más definido, Tropikos se posiciona como un proyecto que representa la evolución del house en Guadalajara y en la escena emergente mexicana, manteniendo la esencia del género a través de una propuesta fresca, energética y profundamente orientada a la pista de baile.",
      ],
      en: [
        "Tropikos is a DJ and production duo from Guadalajara, formed by José Luis Abundiz (a.k.a ABU) and Oswaldo Silva (a.k.a Walldroo). They have established themselves as one of the most versatile and energetic emerging projects in the local electronic scene.",
        "Their musical proposal explores mainly house and tech house, also incorporating elements of deep, tribal and funk house. The result is a sonic journey driven by groove, full of rhythm and energy, that connects naturally with the dance floor.",
        "In their short career, Tropikos have performed at key Guadalajara venues such as Casa Cobra, Los Gallos Garden, Tito Club, El Rey Mezcalería, Fauno Club, PIMP, Deep Club and Nova. They have also expanded their presence to other cities, with sets at Radio Escondido in Mexico City, Frester Room in Tepatitlán and Le Music in La Piedad.",
        "They are founders of Tölm Records — an independent label, collective and agency focused on house — dedicated to pushing emerging talent and promoting a sound culture rooted in authenticity and groove.",
        "With steady growth and a sound that keeps sharpening, Tropikos stand as a project that represents the evolution of house in Guadalajara and the emerging Mexican scene, keeping the essence of the genre through a fresh, energetic and deeply dance-floor oriented approach.",
      ],
    },
  },
  {
    slug: "oskr",
    name: "OSKR",
    genre: "Tech House",
    img: oskrImg.url,
    gallery: [oskr2.url, oskr3.url],
    socials: {
      instagram: "https://www.instagram.com/____oskr____/",
      soundcloud: "https://soundcloud.com/oskr-107703889",
      email: "mailto@tolmrecords.com",
    },
    bio: {
      es: [
        "Oscar Gonzalez a.k.a OSKR es un DJ originario de Guadalajara, Jalisco, cuyo proyecto gira alrededor del tech house crudo, directo y \"ponchado\" como lo describe él mismo, diseñado para sacudir la pista sin parar. Su sonido se apoya en bajos pesados, grooves marcados y percusiones secas que generan presión constante en la cabina.",
        "Desde el arranque de su proyecto, OSKR ha dejado claro que su enfoque no es la música de fondo, sino la energía real de club. Sus sets están construidos para crecer de forma progresiva, mantener tensión y liberar impacto en el momento preciso.",
        "En su primer año dentro de la escena, OSKR se ha enfocado en perfeccionar su técnica y su criterio musical, apostando por un sonido contundente, explosivo y dinámico, funcional para horarios clave.",
        "A medida que su proyecto evoluciona, OSKR continúa desarrollando una identidad cada vez más definida, enfocada en la contundencia del groove y en la construcción de atmósferas que mantienen a la pista en constante movimiento.",
        "Su visión se centra en consolidarse como un acto sólido dentro del circuito de club, llevando un sonido que responde a sistemas de audio exigentes y espacios donde la energía es el eje principal.",
      ],
      en: [
        "Oscar Gonzalez a.k.a OSKR is a DJ from Guadalajara, Jalisco, whose project revolves around raw, direct and punchy tech house — as he describes it — designed to keep the floor moving nonstop. His sound relies on heavy bass, sharp grooves and dry percussion that keep constant pressure in the booth.",
        "From the start of his project, OSKR has made clear his focus isn't background music but real club energy. His sets are built to grow progressively, hold tension and release impact at the right moment.",
        "In his first year on the scene, OSKR has focused on sharpening his technique and musical judgement, betting on a punchy, explosive and dynamic sound suited to peak-time slots.",
        "As his project evolves, OSKR keeps developing a sharper identity focused on the strength of the groove and building atmospheres that keep the floor in constant motion.",
        "His vision centers on consolidating as a solid act within the club circuit, delivering a sound that responds to demanding sound systems and spaces where energy is the main axis.",
      ],
    },
  },
  {
    slug: "yanez",
    name: "YAÑEZ",
    genre: "Tech House",
    img: yanezImg.url,
    gallery: [yanez2Img.url, yanez3Img.url],
    socials: {
      instagram: "https://www.instagram.com/osca_rk_/",
      soundcloud: "https://soundcloud.com/yanez-o",
      ra: "https://ra.co",
      email: "mailto@tolmrecords.com",
    },
    bio: {
      es: [
        "Yaňez es el proyecto de Oscar Yañez, uno de los fundadores de Pandemic Sessions y actual director de Pandemic Group, plataforma que se ha consolidado como un referente dentro de la escena electrónica en Guadalajara gracias a su propuesta curatorial y eventos de alto impacto.",
        "Como artista, Yaňez destaca por su versatilidad y una identidad sonora en constante evolución, explorando principalmente el tech house con influencias que atraviesan distintas corrientes de la música electrónica. Su enfoque va más allá de la pista: cada set es una experiencia cuidadosamente construida.",
        "Actualmente forma parte de Tölm Records como DJ residente, consolidándose como una mente creativa dentro del colectivo, aportando valor, experiencia y una visión sólida que fortalece la identidad del proyecto.",
        "Además de su proyecto principal, Oscar desarrolla Celebrexx, su alias alterno enfocado en sonidos más duros y energéticos, con el que ha llevado su propuesta a escenarios como Ciudad de México, Dreamfields y el Museo de los Retratos.",
        "La dualidad entre Yaňez y Celebrexx posiciona a Oscar como un artista completo dentro de la nueva generación, capaz de adaptarse a distintos contextos sin perder identidad.",
      ],
      en: [
        "Yaňez is the project of Oscar Yañez, one of the founders of Pandemic Sessions and current director of Pandemic Group, a platform that has become a benchmark of Guadalajara's electronic scene thanks to its curatorial approach and high-impact events.",
        "As an artist, Yaňez stands out for his versatility and a sonic identity in constant evolution, mainly exploring tech house with influences that cross multiple currents of electronic music. His approach goes beyond the floor: every set is a carefully built experience.",
        "He is currently part of Tölm Records as a resident DJ, consolidating as a creative mind within the collective and bringing value, experience and a solid vision that strengthens the project's identity.",
        "Beyond his main project, Oscar develops Celebrexx, his alter alias focused on harder, more energetic sounds, taking his proposal to stages such as Mexico City, Dreamfields and the Museo de los Retratos.",
        "The duality between Yaňez and Celebrexx positions Oscar as a complete artist within the new generation, able to adapt to different contexts without losing identity.",
      ],
    },
  },
];

export const ARTIST_MAP: Record<string, Artist> = Object.fromEntries(
  ARTISTS.map((a) => [a.slug, a])
);
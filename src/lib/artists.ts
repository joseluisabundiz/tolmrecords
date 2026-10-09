import tropikosImg from "@/assets/tropikos.jpg.asset.json";
import tropikos2 from "@/assets/tropikos-2.jpg.asset.json";
import tropikos3 from "@/assets/tropikos-3.jpg.asset.json";
import oskrImg from "@/assets/oskr.jpg.asset.json";
import oskr2 from "@/assets/oskr-2.jpg.asset.json";
import oskr3 from "@/assets/oskr-3.jpg.asset.json";
import yanezImg from "@/assets/yanez.jpg.asset.json";
import yanez2Img from "@/assets/yanez-2.jpg.asset.json";
import yanez3Img from "@/assets/yanez-3.jpg.asset.json";
import ng1 from "@/assets/negroguerra-1.jpg.asset.json";
import ng2 from "@/assets/negroguerra-2.jpg.asset.json";
import ng3 from "@/assets/negroguerra-3.jpg.asset.json";
import vg1 from "@/assets/vargas-1.png.asset.json";
import vg2 from "@/assets/vargas-2.png.asset.json";
import vg3 from "@/assets/vargas-3.png.asset.json";
import kz1 from "@/assets/kazilics-1.jpg.asset.json";
import kz2 from "@/assets/kazilics-2.jpg.asset.json";
import kz3 from "@/assets/kazilics-3.jpg.asset.json";
import vgn1 from "@/assets/vargas-n1.jpg.asset.json";
import vgn2 from "@/assets/vargas-n2.jpg.asset.json";
import vgn3 from "@/assets/vargas-n3.jpg.asset.json";
import or1 from "@/assets/origel-1.webp.asset.json";
import or2 from "@/assets/origel-2.jpg.asset.json";
import or3 from "@/assets/origel-3.jpg.asset.json";
import br1 from "@/assets/bri5a-1.jpg.asset.json";
import br2 from "@/assets/bri5a-2.jpg.asset.json";
import br3 from "@/assets/bri5a-3.jpg.asset.json";
import br4 from "@/assets/bri5a-4.jpg.asset.json";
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
      drive: "https://drive.google.com/drive/folders/1fgW0AWS32yRA9EiB2yxtIChznR4a0jdR?usp=drive_link",
      email: "demos@tolmrecords.com",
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
      drive: "https://drive.google.com/drive/folders/1ttshoROouOBp6oc7vnMuHw45iwdKCRAD",
      email: "demos@tolmrecords.com",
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
    name: "YAŇEZ",
    genre: "Tech House",
    img: yanezImg.url,
    gallery: [yanez2Img.url, yanez3Img.url],
    socials: {
      instagram: "https://www.instagram.com/osca_rk_/",
      soundcloud: "https://soundcloud.com/yanez-o",
      ra: "https://ra.co",
      drive: "https://drive.google.com/drive/folders/1N8FvcdfwiwSagsKi9tcQBxCsiPdjxnkE?usp=sharing",
      email: "demos@tolmrecords.com",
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

ARTISTS.push(
  {
    slug: "elnegroguerra",
    name: "ELNEGROGUERRA",
    genre: "House / Tech House",
    img: ng1.url,
    gallery: [ng2.url, ng3.url],
    socials: {
      instagram: "https://www.instagram.com/el.ng.aka.kazilic/",
      soundcloud: "https://soundcloud.com/elnegroguerra",
      email: "booking@tolmrecords.com",
    },
    bio: {
      es: [
        "ELNEGROGUERRA entiende el DJing como una forma de expresar una visión: compartir energía, emociones y todo aquello que lo inspira. La música es su lenguaje para conectar con las personas, creando atmósferas donde todos se sienten parte de un mismo momento.",
        "Su sonido nace desde el universo del house, con una curaduría que combina groove, elegancia y una identidad definida. Encuentra inspiración en la cultura, la moda y el diseño, elementos que también forman parte de su propuesta artística dentro y fuera de la cabina.",
        "Se ha presentado en venues como Tito Club, PIMP y El Rey Mezcalería, consolidando una presencia en la escena local. Además, es fundador de JUUM Records, sello desde el cual impulsa su visión musical. También forma parte del dúo The Kazilics, proyecto con el que expande su identidad sonora hacia nuevas propuestas.",
        "Fuera de la música, incursiona en la moda con SIC, una marca de ropa underground que ha mostrado un crecimiento destacado y refuerza su visión estética.",
        "Más allá de seguir tendencias, su enfoque es transmitir música que lo representa y generar espacios donde la gente pueda sentirse libre, conectada y completamente presente.",
      ],
      en: [
        "ELNEGROGUERRA understands DJing as a way to express a vision: sharing energy, emotions and everything that inspires him. Music is his language to connect with people, creating atmospheres where everyone feels part of the same moment.",
        "His sound is born from the house universe, with a curation that blends groove, elegance and a defined identity. He finds inspiration in culture, fashion and design — elements that are also part of his artistic proposal inside and outside the booth.",
        "He has performed at venues such as Tito Club, PIMP and El Rey Mezcalería, consolidating a presence in the local scene. He is also founder of JUUM Records, the label through which he pushes his musical vision, and part of the duo The Kazilics, a project that expands his sonic identity toward new directions.",
        "Beyond music, he ventures into fashion with SIC, an underground clothing brand with remarkable growth that reinforces his aesthetic vision.",
        "More than following trends, his focus is to deliver music that represents him and to create spaces where people can feel free, connected and fully present.",
      ],
    },
  },
  {
    slug: "vargas",
    name: "VARGAS",
    genre: "House / Tech House",
    img: vgn1.url,
    gallery: [vgn2.url, vgn3.url, vg1.url, vg2.url, vg3.url],
    socials: {
      instagram: "https://www.instagram.com/angelvargas11",
      soundcloud: "https://soundcloud.com/vargas312",
      youtube: "https://www.youtube.com/watch?v=ze9t9TjfHxk",
      email: "booking@tolmrecords.com",
    },
    bio: {
      es: [
        "Vargas es DJ y cofundador de Pandemic Sessions, proyecto que se ha consolidado como una plataforma clave dentro de la escena underground de Guadalajara, impulsando propuestas enfocadas en la exploración sonora y la construcción de experiencias inmersivas.",
        "Autodidacta por naturaleza, inició su camino en la música a través de la mezcla y la creación de mixtapes, desarrollando una identidad marcada por los sonidos oscuros y envolventes del techno y el house. Su estilo se caracteriza por sets hipnóticos, donde el groove, la tensión y la narrativa musical se combinan para crear viajes sonoros profundos y progresivos.",
        "A lo largo de su trayectoria, ha formado parte de showcases y eventos relevantes dentro de la escena local, destacando su participación en distintas ediciones de Pandemic Sessions y colaboraciones con colectivos de la ciudad. Su crecimiento lo ha llevado a presentarse en venues como Tito Club, PIMP y El Rey Mezcalería, además de escenarios independientes y locaciones alternativas que forman parte del circuito underground.",
        "Como parte de su evolución artística, Vargas también ha llevado su sonido a plataformas de mayor escala, participando en el festival Dreamfields México, uno de los encuentros de música electrónica más importantes del país, reconocido por reunir talento internacional y miles de asistentes en Guadalajara.",
        "Apasionado por el arte de la mezcla, su enfoque va más allá de la música: busca crear experiencias donde el público se sumerge completamente en el momento, conectando con la energía colectiva del dancefloor.",
      ],
      en: [
        "Vargas is a DJ and co-founder of Pandemic Sessions, a project that has become a key platform within Guadalajara's underground scene, pushing proposals focused on sonic exploration and immersive experiences.",
        "Self-taught by nature, he started his path through mixing and making mixtapes, developing an identity marked by the dark, enveloping sounds of techno and house. His style is defined by hypnotic sets where groove, tension and musical narrative combine into deep, progressive sonic journeys.",
        "Along his career he has been part of relevant showcases and events in the local scene, notably several editions of Pandemic Sessions and collaborations with city collectives. His growth has taken him to venues such as Tito Club, PIMP and El Rey Mezcalería, plus independent stages and alternative locations within the underground circuit.",
        "As part of his artistic evolution, Vargas has also taken his sound to larger platforms, playing at Dreamfields México, one of the country's most important electronic music festivals, known for gathering international talent and thousands of attendees in Guadalajara.",
        "Passionate about the art of mixing, his focus goes beyond music: he seeks to create experiences where the audience is fully immersed in the moment, connecting with the collective energy of the dancefloor.",
      ],
    },
  },
  {
    slug: "the-kazilics",
    name: "THE KAZILICS",
    genre: "House / Tech House",
    img: kz1.url,
    gallery: [kz2.url, kz3.url],
    socials: {
      instagram: "https://www.instagram.com/thekazilicsmusic/",
      soundcloud: "https://soundcloud.com/kazilics-mx",
      drive: "https://drive.google.com/drive/folders/1nySyMm_C8V6MtkTR8ucHUvWSnOYjnBpy",
      email: "booking@tolmrecords.com",
    },
    bio: {
      es: [
        "THE KAZILICS nace de la conexión y pasión por la música de Andrés Guerra y Oscar Yáñez, dos visiones que convergen para crear una propuesta enfocada en la energía, la narrativa y la experiencia dentro del dancefloor.",
        "Este proyecto fusiona ideas, ritmos y atmósferas, construyendo sets que van más allá de la selección musical, buscando generar una experiencia inmersiva donde cada elemento conecta con el público. Su esencia radica en transmitir ese \"feeling\" especial a través de cada beat, creando espacios donde la música no solo se escucha, sino se vive.",
        "Más que un dúo, THE KAZILICS representa la unión de dos mentes que se complementan para formar una identidad sólida, con una curaduría que combina el house y sus derivados con una visión fresca y en constante evolución.",
        "A lo largo de su trayectoria, han participado en distintos showcases y eventos dentro de la escena underground de Guadalajara, destacando presentaciones como Tito Club x Lo Oculto (2025), Fauno Showcase por JUUM Records, Antesala by Lo Oculto, PIMP Bar Speakeasy, así como eventos privados y experiencias conceptuales como JUUM Records Pop Up, In The Woods y The First Time.",
        "Su propuesta también se ha extendido a plataformas digitales con sets como The Kazilics – Antesala Vol. 2, reflejando su identidad sonora y su enfoque en la construcción de viajes musicales.",
        "Con una visión clara y una evolución constante, THE KAZILICS busca consolidarse como un proyecto que trasciende la cabina, llevando su sonido a nuevos espacios y audiencias, manteniendo siempre el enfoque en la conexión real con la pista.",
      ],
      en: [
        "THE KAZILICS is born from the connection and passion for music of Andrés Guerra and Oscar Yáñez, two visions converging into a proposal focused on energy, narrative and the dancefloor experience.",
        "The project fuses ideas, rhythms and atmospheres, building sets that go beyond track selection and aim to generate an immersive experience where every element connects with the crowd. Its essence lies in transmitting that special feeling through every beat, creating spaces where music is not only heard, but lived.",
        "More than a duo, THE KAZILICS represents the union of two complementary minds forming a solid identity, with a curation that blends house and its derivatives with a fresh, constantly evolving vision.",
        "Throughout their career they have taken part in showcases and events within Guadalajara's underground scene, including Tito Club x Lo Oculto (2025), Fauno Showcase by JUUM Records, Antesala by Lo Oculto, PIMP Bar Speakeasy, as well as private events and conceptual experiences such as JUUM Records Pop Up, In The Woods and The First Time.",
        "Their proposal has also extended to digital platforms with sets like The Kazilics – Antesala Vol. 2, reflecting their sonic identity and their focus on building musical journeys.",
        "With a clear vision and constant evolution, THE KAZILICS aims to consolidate as a project that transcends the booth, taking their sound to new spaces and audiences while always keeping the focus on a real connection with the floor.",
      ],
    },
  },
);

ARTISTS.push(
  {
    slug: "origel",
    name: "ORIGEL",
    genre: "Tech House",
    img: or1.url,
    gallery: [or2.url, or3.url],
    socials: {
      instagram: "https://www.instagram.com/origel__og",
      soundcloud: "https://soundcloud.com/fernando-origel-876809038",
      email: "booking@tolmrecords.com",
    },
    bio: {
      es: [
        "ORIGEL es DJ y productor originario de Michoacán, cuya conexión con la música nace desde temprana edad, influenciado por su entorno y su afinidad con los sonidos y los instrumentos. Su camino en el DJing comienza en 2022, consolidando su proyecto de manera formal en 2023, dando inicio a una trayectoria en constante crecimiento dentro de la escena electrónica.",
        "Inspirado por su amigo Seblau, figura clave en su desarrollo, ORIGEL ha construido una identidad basada en la evolución sonora y la conexión con el público. Su propuesta se enfoca en sets dinámicos y envolventes, donde la energía, el groove y la narrativa musical juegan un papel central en la experiencia del dancefloor.",
        "A lo largo de su trayectoria, se ha presentado en distintos venues y plataformas dentro de la escena local y nacional, incluyendo espacios y colectivos como Fauno, Experience Sound, Vizion, Frik Studios, Neon, Green House, Ritmo Nocturno, Beat Electronic Music, Sunset, Vibe Music Room, Lost Paradise, Código Techno, Tito Club, Benito Fortuna, Gallos Garden, Phonetik y Luma Club, entre otros. También ha formado parte de eventos y marcas como Selenum, Enernorx, Aferravers, Pony Fest, Akna, Electronic City, Femmelanuit, Love Star, TOLM y Salas Roma.",
        "Como parte de su crecimiento, ha llevado su sonido a diferentes ciudades del país, con presentaciones en CDMX, Guadalajara, Puebla, León, Morelia, Pátzcuaro, Lázaro Cárdenas, Zacapu y Uruapan, consolidando una presencia activa dentro del circuito electrónico nacional.",
        "Uno de los puntos más destacados de su carrera ha sido su participación en Dreamfields México 2025 en Puebla, un festival internacional que reunió a más de 120 artistas en múltiples escenarios, posicionándose como uno de los eventos más importantes de música electrónica en el país.",
        "Actualmente forma parte de colectivos como Experience Sound y TOLM Records, además de liderar su promotora PHONETIK, desde donde impulsa proyectos y colabora con artistas emergentes, fortaleciendo la escena tanto a nivel local como nacional.",
        "Con una trayectoria firme y ascendente, ORIGEL continúa consolidando su identidad como artista, llevando su propuesta a nuevos espacios y audiencias, siempre enfocado en generar experiencias auténticas a través de la música.",
      ],
      en: [
        "ORIGEL is a DJ and producer from Michoacán whose connection with music was born early on, shaped by his surroundings and his affinity with sounds and instruments. His DJing path started in 2022 and the project was formally consolidated in 2023, beginning a constantly growing career within the electronic scene.",
        "Inspired by his friend Seblau, a key figure in his development, ORIGEL has built an identity based on sonic evolution and connection with the crowd. His proposal focuses on dynamic, enveloping sets where energy, groove and musical narrative play a central role in the dancefloor experience.",
        "Along his career he has performed at venues and platforms across the local and national scene, including Fauno, Experience Sound, Vizion, Frik Studios, Neon, Green House, Ritmo Nocturno, Beat Electronic Music, Sunset, Vibe Music Room, Lost Paradise, Código Techno, Tito Club, Benito Fortuna, Gallos Garden, Phonetik and Luma Club, among others. He has also been part of events and brands such as Selenum, Enernorx, Aferravers, Pony Fest, Akna, Electronic City, Femmelanuit, Love Star, TOLM and Salas Roma.",
        "As part of his growth, he has taken his sound to several cities across the country, playing in Mexico City, Guadalajara, Puebla, León, Morelia, Pátzcuaro, Lázaro Cárdenas, Zacapu and Uruapan, building an active presence within the national electronic circuit.",
        "One of the highlights of his career was his participation in Dreamfields México 2025 in Puebla, an international festival gathering more than 120 artists across multiple stages, one of the most important electronic music events in the country.",
        "He is currently part of collectives such as Experience Sound and TOLM Records, and leads his own promoter PHONETIK, through which he pushes projects and collaborates with emerging artists, strengthening the scene locally and nationally.",
        "With a solid and rising trajectory, ORIGEL keeps consolidating his identity as an artist, taking his proposal to new spaces and audiences, always focused on creating authentic experiences through music.",
      ],
    },
  },
  {
    slug: "bri5a",
    name: "BRI5A",
    genre: "House / Funky House / Disco",
    img: br1.url,
    gallery: [br2.url, br3.url, br4.url],
    socials: {
      instagram: "https://www.instagram.com/bri5a.gro/",
      drive: "https://drive.google.com/drive/folders/1piAMQzPQYZuz-TcOtYPumgbyHbP9wFtu",
      email: "booking@tolmrecords.com",
    },
    bio: {
      es: [
        "BRI5A es una DJ que ha emergido como una de las propuestas más frescas y sorpresivas dentro de la escena electrónica local, destacando por su sensibilidad musical y su capacidad para conectar con el público desde una vibra auténtica.",
        "Su sonido se mueve entre el house, funky house y disco, construyendo sets cargados de groove, elegancia y energía, donde cada track es seleccionado con intención para crear una experiencia dinámica y envolvente en la pista.",
        "A lo largo de su trayectoria, se ha presentado en distintos espacios clave de la escena, incluyendo PIMP, Tito Club, Nimbo y Fauno, consolidando una presencia que no ha pasado desapercibida y posicionándose rápidamente como una artista a seguir dentro del circuito.",
        "Más allá de la música, BRI5A también incursiona en la moda, integrando una propuesta estética que complementa su identidad artística y refuerza su visión dentro de la cultura contemporánea.",
        "Con un proyecto en crecimiento constante, BRI5A continúa expandiendo su sonido y su alcance, llevando su propuesta a nuevos espacios y audiencias, siempre enfocada en generar conexión, estilo y experiencia en cada presentación.",
      ],
      en: [
        "BRI5A is a DJ who has emerged as one of the freshest and most surprising proposals within the local electronic scene, standing out for her musical sensibility and her ability to connect with the crowd from an authentic vibe.",
        "Her sound moves between house, funky house and disco, building sets loaded with groove, elegance and energy, where every track is selected with intent to create a dynamic and immersive experience on the floor.",
        "Along her career she has performed at key spaces of the scene, including PIMP, Tito Club, Nimbo and Fauno, building a presence that has not gone unnoticed and quickly positioning her as an artist to follow within the circuit.",
        "Beyond music, BRI5A also ventures into fashion, integrating an aesthetic proposal that complements her artistic identity and reinforces her vision within contemporary culture.",
        "With a constantly growing project, BRI5A keeps expanding her sound and reach, taking her proposal to new spaces and audiences, always focused on creating connection, style and experience in every performance.",
      ],
    },
  },
);

export const ARTIST_MAP: Record<string, Artist> = Object.fromEntries(
  ARTISTS.map((a) => [a.slug, a])
);

/** Strips accents, parenthetical notes (e.g. "(Paradise Ibiza)") and any
 * non-alphanumeric characters, then uppercases — so "Yañez", "YAÑEZ" and
 * "yanez" all normalize the same way, and matching is resilient to the
 * free-text formatting used in lineup lists across the site. */
function normalizeArtistName(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/\(.*?\)/g, "")
    .replace(/[^a-zA-Z0-9]/g, "")
    .toUpperCase();
}

/**
 * Matches a free-text lineup entry (e.g. from a showcase or the anniversary
 * line-up) to a roster artist, when it refers to exactly one of them —
 * guests who aren't on the roster (Carbajal, André & Rêves, Bruja de
 * Mentira, etc.) and combined "b2b" billings simply don't match, and are
 * left as plain text.
 */
export function findArtistByLineupName(name: string): Artist | undefined {
  const target = normalizeArtistName(name);
  if (!target) return undefined;
  // Aliases: "Oscar K" is Yaňez.
  const resolved = target === "OSCARK" ? "YANEZ" : target;
  return ARTISTS.find(
    (a) => normalizeArtistName(a.name) === resolved || normalizeArtistName(a.slug) === resolved,
  );
}
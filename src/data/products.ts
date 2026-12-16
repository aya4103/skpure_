import { Product, PackRoutine, InteractiveVideo } from '../types';
import heroCampaignImg from '../assets/images/skpure_hero_campaign_1793833535544.jpg';
import hydrationLineImg from '../assets/images/skpure_hydration_line_1793833536095.jpg';
import acneLineImg from '../assets/images/skpure_acne_line_1793833536762.jpg';
import giftsPromoImg from '../assets/images/skpure_gifts_promo_1793833537447.jpg';
import quiSomImg from '../assets/images/skpure_qui_som_1794859039857.jpg';
import blogSalicylicImg from '../assets/images/skpure_blog_salicylic_1794859039456.jpg';
import blogHypochlorousImg from '../assets/images/skpure_blog_hypochlorous_1794859040890.jpg';
import botanicalHarvestImg from '../assets/images/skpure_botanical_harvest_1794916906011.jpg';

export const HERO_IMAGE = heroCampaignImg;
export const HYDRATION_IMAGE = hydrationLineImg;
export const ACNE_IMAGE = acneLineImg;
export const GIFTS_IMAGE = giftsPromoImg;
export const QUI_SOM_IMAGE = quiSomImg;
export const BLOG_SALICYLIC_IMAGE = blogSalicylicImg;
export const BLOG_HYPOCHLOROUS_IMAGE = blogHypochlorousImg;
export const BOTANICAL_HARVEST_IMAGE = botanicalHarvestImg;

export const HYDRATION_PRODUCTS: Product[] = [
  {
    id: 'sk-hidraclean',
    name: 'SKhidraclean',
    subtitle: 'Netejador facial suau · 120g',
    category: 'hidratacio',
    containerShape: 'rounded',
    basePrice: 18.50,
    exactSize: '120g',
    description: 'Gel-escuma netejador ultrasuau que elimina impureses i restes de pol·lució sense alterar el mantell hidrolipídic ni deixar sensació de tibantor.',
    benefits: [
      'Respecta el pH fisiològic de la pell (pH 5,5)',
      'Neteja profunda amb aminoàcids i pantenol B5',
      'Deixa la pell suau, elàstica i confortable'
    ],
    keyIngredients: ['Àcid Hialurònic Multipes', 'Centella Asiàtica', 'Pantenol B5'],
    howToUse: 'Aplicar una petita quantitat sobre el rostre humit, fer un massatge suau de 60 segons i esbandir amb aigua tèbia.',
    image: HYDRATION_IMAGE,
    rating: 4.9,
    reviewsCount: 184,
    accentColor: '#077187',
    stepLabel: 'Pas 1 · Neteja'
  },
  {
    id: 'sk-water',
    name: 'SKwater',
    subtitle: 'Tònic facial hidratant · 150ml',
    category: 'hidratacio',
    containerShape: 'rounded',
    basePrice: 21.00,
    exactSize: '150ml',
    description: 'Tònic aquós formulat amb saba de bedoll i àcid hialurònic hidrolitzat per reequilibrar la hidratació immediatament després de la neteja.',
    benefits: [
      'Aporta hidratació immediata capa per capa',
      'Calma rogeses lleus i prepara la pell per al sèrum',
      'Acabat fresc, lleuger i gens enganxós'
    ],
    keyIngredients: ['Saba de Bedoll (74%)', 'Àcid Hialurònic', 'Trehalosa'],
    howToUse: 'Dipositar unes gotes als palmells de les mans netes i pressionar suaument sobre rostre i coll.',
    image: HYDRATION_IMAGE,
    rating: 4.8,
    reviewsCount: 142,
    accentColor: '#077187',
    stepLabel: 'Pas 2 · Tonificació'
  },
  {
    id: 'sk-hyaluronic-serum',
    name: 'SK hyaluronic serum',
    subtitle: 'Sèrum hidratant concentrat · 30ml',
    category: 'hidratacio',
    containerShape: 'rounded',
    basePrice: 28.00,
    exactSize: '30ml',
    hasMiniOption: true,
    sizeOptions: [
      { size: '30ml', price: 28.00, label: 'Estàndard (30ml)', isMini: false },
      { size: '10ml', price: 12.50, label: 'Minitalla (10ml)', isMini: true }
    ],
    description: 'Concentrat redensificant amb 8 pesos moleculars d\'àcid hialurònic que retenen l\'aigua cel·lular i suavitzen les línies de deshidratació.',
    benefits: [
      'Hidratació prolongada fins a 48 hores',
      'Efecte repulpant visible i textura sedosa',
      'Disponible en format estàndard de 30ml i Minitalla de viatge'
    ],
    keyIngredients: ['Complex 8D Hialurònic (2,5%)', 'Beta-Glucà', 'Ceramida NP'],
    howToUse: 'Aplicar 3 o 4 gotes sobre la pell lleugerament humida abans de la crema hidratant, matí i nit.',
    image: HYDRATION_IMAGE,
    rating: 5.0,
    reviewsCount: 318,
    accentColor: '#077187',
    stepLabel: 'Pas 3 · Sèrum Estrella'
  },
  {
    id: 'sk-hydracream',
    name: 'SKhydracream',
    subtitle: 'Crema hidratant reparadora · 50g',
    category: 'hidratacio',
    containerShape: 'rounded',
    basePrice: 26.00,
    exactSize: '50g',
    description: 'Emulsió nutritiva i lleugera amb ceramides biomimètiques i escualà vegetal per segellar la humitat i reparar la barrera cutània.',
    benefits: [
      'Evita la pèrdua d\'aigua transepidèrmica',
      'Reforça la barrera protectora natural de la pell',
      'Acabat lluminós i saludable sense sensació greixosa'
    ],
    keyIngredients: ['Ceramides 3:1:1', 'Escualà d\'Oliva', 'Ectoïna'],
    howToUse: 'Estendre una quantitat moderada sobre rostre i coll amb moviments ascendents com a quart pas de la rutina.',
    image: HYDRATION_IMAGE,
    rating: 4.9,
    reviewsCount: 205,
    accentColor: '#077187',
    stepLabel: 'Pas 4 · Hidratació'
  },
  {
    id: 'sun-skream',
    name: 'sunSKream',
    subtitle: 'Protector solar hidratant SPF50+ · 50ml',
    category: 'hidratacio',
    containerShape: 'rounded',
    basePrice: 22.00,
    exactSize: '50ml',
    description: 'Fotoprotector diari d\'ampli espectre amb textura hidratant fluida. No deixa rastre blanc, no pica als ulls i protegeix enfront raigs UVA/UVB.',
    benefits: [
      'Protecció molt alta SPF50+ PA++++ d\'ús diari',
      'Textura aquosa d\'absorció immediata',
      'Apte per a pells sensibles i ideal sota el maquillatge'
    ],
    keyIngredients: ['Filtres Fotoestables', 'Niacinamida (2%)', 'Extracte de Bambú'],
    howToUse: 'Aplicar generosament al matí com a últim pas de la rutina, 15 minuts abans de l\'exposició solar.',
    image: HYDRATION_IMAGE,
    rating: 4.9,
    reviewsCount: 260,
    accentColor: '#077187',
    stepLabel: 'Pas 5 · Protecció Solar'
  }
];

export const ACNE_PRODUCTS: Product[] = [
  {
    id: 'cleacne',
    name: 'cleacne',
    subtitle: 'Doble neteja / Sabó facial · 120g',
    category: 'acne',
    containerShape: 'square',
    basePrice: 19.50,
    exactSize: '120g',
    description: 'Netejador purificant de doble acció que dissol l\'excés de sèu i desobstrueix els porus sense provocar efecte rebot ni descamació.',
    benefits: [
      'Regula la producció de sèu de forma equilibrada',
      'Ajuda a prevenir punts negres i brots',
      'Textura neta que esbandeix fàcilment sense residus'
    ],
    keyIngredients: ['Àcid Salicílic 0,5%', 'Zinc PCA', 'Centella Asiàtica'],
    howToUse: 'Emulsionar amb aigua fins a obtenir una microescuma suau, massatgejar 60 segons a les zones conflictives i esbandir.',
    image: ACNE_IMAGE,
    rating: 4.9,
    reviewsCount: 167,
    accentColor: '#74A57F',
    stepLabel: 'Fase 1 · Doble Neteja'
  },
  {
    id: 'skalicylic',
    name: 'SKalicylic',
    subtitle: 'Sèrum d\'àcid salicílic i niacinamida · 30ml',
    category: 'acne',
    containerShape: 'square',
    basePrice: 27.50,
    exactSize: '30ml',
    hasMiniOption: true,
    sizeOptions: [
      { size: '30ml', price: 27.50, label: 'Estàndard (30ml)', isMini: false },
      { size: '10ml', price: 12.00, label: 'Minitalla (10ml)', isMini: true }
    ],
    description: 'Tractament queratolític amb BHA al 2% i niacinamida al 4% que penetra dins el porus per eliminar taps sebacis i unificar la textura.',
    benefits: [
      'Redueix barbs, punts negres i imperfeccions actives',
      'Controla les brillantors i millora l\'aspecte del porus',
      'Disponible en format estàndard de 30ml i Minitalla de 10ml'
    ],
    keyIngredients: ['Àcid Salicílic (2%)', 'Niacinamida (4%)', 'Salze Blanc'],
    howToUse: 'Aplicar 2 o 3 gotes a la nit sobre la pell neta i seca. Començar 3 nits per setmana i augmentar segons tolerància.',
    image: ACNE_IMAGE,
    rating: 5.0,
    reviewsCount: 389,
    accentColor: '#74A57F',
    stepLabel: 'Fase 2 · Control BHA'
  },
  {
    id: 'skalm-skin',
    name: 'SKalm skin',
    subtitle: 'Sèrum d\'àcid azelaic, àcid tranexàmic i arbre del te en càpsules · 30ml',
    category: 'acne',
    containerShape: 'square',
    basePrice: 31.00,
    exactSize: '30ml',
    hasMiniOption: true,
    sizeOptions: [
      { size: '30ml', price: 31.00, label: 'Estàndard (30ml)', isMini: false },
      { size: '10ml', price: 13.50, label: 'Minitalla (10ml)', isMini: true }
    ],
    description: 'Fórmula avançada amb microcàpsules d\'arbre del te suspeses en àcid azelaic i àcid tranexàmic per calmar la inflamació i atenuar marques post-acne.',
    benefits: [
      'Calma les rogeses i els brots inflamatoris ràpidament',
      'Difumina taques vermelles i marques fosques post-acne',
      'Disponible en format estàndard de 30ml i Minitalla de 10ml'
    ],
    keyIngredients: ['Àcid Azelaic (10%)', 'Àcid Tranexàmic (3%)', 'Càpsules d\'Arbre del Te'],
    howToUse: 'Aplicar una dosi sobre el rostre net; les càpsules es fonen suaument al contacte amb la pell.',
    image: ACNE_IMAGE,
    rating: 4.9,
    reviewsCount: 294,
    accentColor: '#74A57F',
    stepLabel: 'Fase 3 · Calma i Marques'
  },
  {
    id: 'spray-hipocloroso',
    name: 'Spray d\'àcid hipoclorós',
    subtitle: 'Bruma facial calmant · 100ml',
    category: 'acne',
    containerShape: 'square',
    basePrice: 16.50,
    exactSize: '100ml',
    description: 'Bruma purificant amb àcid hipoclorós estabilitzat (0,015%) que neutralitza bacteris causants de l\'acne i calma la pell reactiva a l\'instant.',
    benefits: [
      'Acció antimicrobiana suau sense alcohol ni fragàncies',
      'Ideal després de fer esport o en qualsevol moment del dia',
      'Alleuja la sensació d\'escalfor, picor i inflamació'
    ],
    keyIngredients: ['Àcid Hipoclorós Estabilitzat', 'Solució Salina Isotònica'],
    howToUse: 'Polvoritzar sobre el rostre amb els ulls tancats a uns 20 cm de distància i deixar assecar a l\'aire abans dels sèrums.',
    image: ACNE_IMAGE,
    rating: 4.8,
    reviewsCount: 215,
    accentColor: '#74A57F',
    stepLabel: 'Fase 4 · Bruma Calmant'
  }
];

export const ALL_PRODUCTS: Product[] = [...HYDRATION_PRODUCTS, ...ACNE_PRODUCTS];

export const PACKS_DATA: PackRoutine[] = [
  {
    id: 'pack-hidratacio-total',
    name: 'Pack Rutina Hidratació Total',
    subtitle: 'Els 5 passos essencials per restaurar la barrera cutània',
    category: 'hidratacio',
    originalPrice: 115.50,
    discountedPrice: 103.95,
    discountPercentage: 10,
    savings: 11.55,
    productIds: ['sk-hidraclean', 'sk-water', 'sk-hyaluronic-serum', 'sk-hydracream', 'sun-skream'],
    productNames: ['SKhidraclean (120g)', 'SKwater (150ml)', 'SK hyaluronic serum (30ml)', 'SKhydracream (50g)', 'sunSKream (50ml)'],
    description: 'Rutina completa d\'hidratació cel·lular: neteja suau, tònic de bedoll, sèrum 8D hialurònic, crema de ceramides i fotoprotecció SPF50+.',
    image: HYDRATION_IMAGE
  },
  {
    id: 'pack-acne-clarificant',
    name: 'Pack Rutina Control de l\'Acne',
    subtitle: 'Protocol dermatològic estructurat contra brots i marques',
    category: 'acne',
    originalPrice: 94.50,
    discountedPrice: 85.05,
    discountPercentage: 10,
    savings: 9.45,
    productIds: ['cleacne', 'skalicylic', 'skalm-skin', 'spray-hipocloroso'],
    productNames: ['cleacne (120g)', 'SKalicylic (30ml)', 'SKalm skin (30ml)', 'Spray d\'àcid hipoclorós (100ml)'],
    description: 'Protocol integral per a pells amb tendència acneica: doble neteja, desobstrucció amb BHA, calma anti-marques i bruma d\'àcid hipoclorós.',
    image: ACNE_IMAGE
  }
];

export const INTERACTIVE_VIDEOS: InteractiveVideo[] = [
  {
    id: 'video-camp-laboratori',
    title: 'Del camp al laboratori: Com creem els productes de SKpure',
    category: 'Producció i Origen',
    durationLabel: '01:45 min',
    totalSeconds: 105,
    summary:
      'Un recorregut complet pel procés de creació de SKpure: des de la recol·lecció sostenible de fulles d\'arbre del te fins a la microencapsulació en laboratori, el control dermatològic de pH i l\'envasat diferenciat en recipients sostenibles.',
    scenes: [
      {
        id: 'v1-s1',
        title: 'Escena 1 · Recol·lecció sostenible d\'ingredients botànics',
        timeRangeLabel: '0:00 - 0:25',
        startSec: 0,
        endSec: 25,
        image: BOTANICAL_HARVEST_IMAGE,
        visualType: 'botanical',
        onScreenBadge: 'Escena 1 · Origen Botànic',
        onScreenHeadline: 'Fulles d\'arbre del te fresques i extractes naturals',
        onScreenPoints: [
          'Recol·lecció manual sostenible respectant els cicles de cultiu',
          'Extracció en fred per preservar els polifenols i compostos calmants'
        ],
        subtitles: [
          {
            startSec: 0,
            endSec: 9,
            text: 'Tot comença al camp, seleccionant fulles fresques d\'arbre del te i extractes botànics d\'alta puresa.'
          },
          {
            startSec: 9,
            endSec: 18,
            text: 'Treballem amb cultius sostenibles que garanteixen una recol·lecció respectuosa amb el sòl i sense pesticides.'
          },
          {
            startSec: 18,
            endSec: 25,
            text: 'Mitjançant destil·lació suau en fred conservem intacta la força calmant de cada ingredient natural.'
          }
        ]
      },
      {
        id: 'v1-s2',
        title: 'Escena 2 · Formulació al laboratori SKpure',
        timeRangeLabel: '0:25 - 0:55',
        startSec: 25,
        endSec: 55,
        image: BLOG_SALICYLIC_IMAGE,
        visualType: 'lab',
        onScreenBadge: 'Escena 2 · Laboratori SKpure',
        onScreenHeadline: 'Microencapsulació d\'actius, àcid hialurònic i niacinamida',
        onScreenPoints: [
          'Dosificació de precisió amb pipetes estèrils de laboratori',
          'Càpsules intel·ligents d\'alliberament gradual per a pells sensibles'
        ],
        subtitles: [
          {
            startSec: 25,
            endSec: 36,
            text: 'Al laboratori SKpure formulem amb pipetes de precisió per equilibrar cada actiu al mil·ligram exacte.'
          },
          {
            startSec: 36,
            endSec: 46,
            text: 'Encapsulem l\'arbre del te dins microesferes que només s\'obren en contactar amb la pell, evitant picors.'
          },
          {
            startSec: 46,
            endSec: 55,
            text: 'Combinem àcid hialurònic multipes i niacinamida pura per tractar i hidratar de manera simultània.'
          }
        ]
      },
      {
        id: 'v1-s3',
        title: 'Escena 3 · Control de qualitat dermatològic i proves de pH',
        timeRangeLabel: '0:55 - 1:25',
        startSec: 55,
        endSec: 85,
        image: QUI_SOM_IMAGE,
        visualType: 'ph',
        onScreenBadge: 'Escena 3 · Control Dermatològic',
        onScreenHeadline: 'Proves de pH fisiològic (5,4 - 5,5) i màxima tolerància',
        onScreenPoints: [
          'Estabilitat verificada sense alcohol dessecant ni perfums sintètics',
          'Seguretat testada específicament en pells reactives i amb acne'
        ],
        subtitles: [
          {
            startSec: 55,
            endSec: 65,
            text: 'Cada lot passa per estrictes controls dermatològics i calibratge de pH entre 5,4 i 5,5.'
          },
          {
            startSec: 65,
            endSec: 75,
            text: 'Això protegeix el mantell àcid natural i garanteix la màxima tolerància en pells amb tendència acneica.'
          },
          {
            startSec: 75,
            endSec: 85,
            text: 'Només aprovem fórmules lliures d\'ingredients comedogènics i d\'irritants innecessaris.'
          }
        ]
      },
      {
        id: 'v1-s4',
        title: 'Escena 4 · Envasat final en recipients sostenibles',
        timeRangeLabel: '1:25 - 1:45',
        startSec: 85,
        endSec: 105,
        image: HERO_IMAGE,
        visualType: 'packaging',
        onScreenBadge: 'Escena 4 · Envasat Sostenible',
        onScreenHeadline: 'Formats arrodonits (Hidratació) i quadrats (Acne)',
        onScreenPoints: [
          'Envasos reciclables que protegeixen els actius de la llum i l\'aire',
          'Arquitectura visual intuïtiva per reconèixer cada línia a l\'instant'
        ],
        subtitles: [
          {
            startSec: 85,
            endSec: 95,
            text: 'Finalment, envasem cada fórmula en recipients sostenibles dissenyats per preservar la puresa dels actius.'
          },
          {
            startSec: 95,
            endSec: 105,
            text: 'Formes arrodonides i suaus per a la línia d\'Hidratació, i formats quadrats i angulars per al Control de l\'Acne.'
          }
        ]
      }
    ]
  },
  {
    id: 'video-guia-compatibilitat',
    title: 'Guia d\'ús i compatibilitat d\'actius: Com aplicar la teva rutina SKpure',
    category: 'Guia d\'Aplicació i Actius',
    durationLabel: '02:10 min',
    totalSeconds: 130,
    summary:
      'Aprèn l\'ordre exacte d\'aplicació dels 5 passos SKpure, descobreix quins ingredients funcionen en sinergia segura (àcid salicílic + hialurònic + niacinamida) i quines combinacions nocturnes cal evitar per protegir la barrera cutània.',
    scenes: [
      {
        id: 'v2-s1',
        title: 'Escena 1 · Ordre correcte d\'aplicació pas a pas',
        timeRangeLabel: '0:00 - 0:40',
        startSec: 0,
        endSec: 40,
        image: HYDRATION_IMAGE,
        visualType: 'order',
        onScreenBadge: 'Escena 1 · Ordre de la Rutina',
        onScreenHeadline: 'Els 5 passos essencials de la rutina SKpure',
        onScreenPoints: [
          '1. Neteja (cleacne / SKhidraclean) → 2. Tònic SKwater o Spray hipoclorós',
          '3. Sèrum → 4. Crema SKhydracream → 5. Protector solar sunSKream'
        ],
        subtitles: [
          {
            startSec: 0,
            endSec: 13,
            text: 'Pas 1: Comença netejant el rostre amb cleacne o SKhidraclean durant 60 segons per eliminar impureses.'
          },
          {
            startSec: 13,
            endSec: 27,
            text: 'Pas 2 i 3: Equilibra amb el tònic SKwater o l\'Spray d\'àcid hipoclorós i aplica el teu sèrum amb la pell receptiva.'
          },
          {
            startSec: 27,
            endSec: 40,
            text: 'Pas 4 i 5: Segella la hidratació amb SKhydracream i, al matí, finalitza sempre amb protector solar sunSKream.'
          }
        ]
      },
      {
        id: 'v2-s2',
        title: 'Escena 2 · AMB QUÈ ES POT BARREJAR (Combinacions segures)',
        timeRangeLabel: '0:40 - 1:25',
        startSec: 40,
        endSec: 85,
        image: ACNE_IMAGE,
        visualType: 'compatible',
        onScreenBadge: 'Escena 2 · Combinacions Segures',
        onScreenHeadline: 'Àcid Salicílic + Àcid Hialurònic + Niacinamida',
        onScreenPoints: [
          'SKalicylic desobstrueix el porus mentre la niacinamida regula el sèu',
          'SK hyaluronic serum aporta aigua cel·lular i prevé qualsevol tibantor'
        ],
        subtitles: [
          {
            startSec: 40,
            endSec: 55,
            text: 'Amb què es pot barrejar? L\'àcid salicílic de SKalicylic combina perfectament amb àcid hialurònic i niacinamida.'
          },
          {
            startSec: 55,
            endSec: 70,
            text: 'Mentre el BHA neteja el porus en profunditat, SK hyaluronic serum manté el nivell òptim d\'hidratació.'
          },
          {
            startSec: 70,
            endSec: 85,
            text: 'Aquesta sinergia evita l\'efecte secant i accelera la recuperació de pells amb imperfeccions o marques.'
          }
        ]
      },
      {
        id: 'v2-s3',
        title: 'Escena 3 · AMB QUÈ NO ES POT BARREJAR (Precaucions)',
        timeRangeLabel: '1:25 - 2:10',
        startSec: 85,
        endSec: 130,
        image: BLOG_HYPOCHLOROUS_IMAGE,
        visualType: 'incompatible',
        onScreenBadge: 'Escena 3 · Precaucions d\'Ús',
        onScreenHeadline: 'Evita barrejar SKalicylic amb retinoids purs o AHA/BHA forts',
        onScreenPoints: [
          'No superposis àcid salicílic amb retinol ni altres exfoliants forts la mateixa nit',
          'Alterna els dies d\'aplicació per evitar irritar la barrera cutània'
        ],
        subtitles: [
          {
            startSec: 85,
            endSec: 100,
            text: 'Amb què NO es pot barrejar? Evita combinar SKalicylic amb retinoids purs en la mateixa rutina nocturna.'
          },
          {
            startSec: 100,
            endSec: 115,
            text: 'Tampoc el superposis amb altres exfoliants forts com àcids AHA o BHA concentrats per no sobreesforçar la pell.'
          },
          {
            startSec: 115,
            endSec: 130,
            text: 'Alterna aquests actius en nits diferents i prioritza sempre la calma i la protecció de la barrera cutània.'
          }
        ]
      }
    ]
  }
];

export const FREE_GIFTS = {
  keychain: {
    name: 'Keychain exclusiu de SKpure',
    value: '14,00 €',
    description: 'Llavero de col·leccionista en acrílic facetat inclòs automàticament amb qualsevol comanda de llançament.',
    image: GIFTS_IMAGE
  },
  patches: {
    id: 'patches',
    name: 'Pegats hidratants per a les ulleres',
    value: '16,50 €',
    description: '30 parells d\'hidrogel amb àcid hialurònic i cafeïna per descongestionar la mirada.',
    image: GIFTS_IMAGE
  },
  eye_cream: {
    id: 'eye_cream',
    name: 'Crema hidratant per al contorn d\'ulls',
    value: '19,00 €',
    description: 'Fórmula lleugera amb pèptids i te verd per suavitzar línies fines i hidratar el contorn.',
    image: GIFTS_IMAGE
  }
};

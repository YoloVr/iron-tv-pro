export const WHATSAPP_NUMBER = '33644656011'
export const WHATSAPP_DISPLAY = '+33 6 44 65 60 11'

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export const APK_URLS = {
  pro: 'https://ironiptv.net/iron.apk',
  max: 'https://ironiptv.net/iron-max.apk',
} as const

export const PROMO = {
  detail: '24 mois à 69,99 €',
  before: 'Au lieu de 139,99 €',
  save: 'Économisez 50 % !',
  cta: "J'en profite",
  href: '/finaliser-commande?duree=24&ecrans=1',
}

export const NAV_LINKS = [
  { href: '/', label: 'Accueil' },
  { href: '/tarifs', label: 'Tarifs' },
  { href: '/#fonctionnalites', label: 'Fonctionnalités' },
  { href: '/telecharger', label: 'Télécharger' },
  { href: '/guide', label: 'Guide' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
]

export const HERO_PILLS = [
  { icon: 'tv', label: '15 000+ chaînes' },
  { icon: 'film', label: '80 000+ VOD' },
  { icon: 'zap', label: '4K Ultra HD' },
  { icon: 'globe', label: '150+ pays' },
]

export type Tone = 'brand' | 'promo' | 'warn' | 'success'

export const STATS: { value: string; label: string; note: string; tone: Tone; icon: string }[] = [
  { value: '15 000+', label: 'Chaînes en direct', note: 'Sport, cinéma, actualités', tone: 'brand', icon: 'tv' },
  { value: '80 000+', label: 'Films & Séries', note: 'Bibliothèque VOD complète', tone: 'promo', icon: 'film' },
  { value: '4K UHD', label: 'Qualité maximale', note: 'Image nette et fluide', tone: 'warn', icon: 'zap' },
  { value: '99,9%', label: 'Disponibilité garantie', note: 'Service stable en continu', tone: 'success', icon: 'shield' },
]

export const COMPARISON_ROWS = [
  { feature: 'Chaînes en direct', pro: '15 000+ chaînes internationales', other: 'Catalogues séparés par plateforme' },
  { feature: 'Films & séries VOD', pro: '80 000+ titres inclus', other: 'Plusieurs abonnements nécessaires' },
  { feature: 'Sport en direct', pro: 'Football, NBA, F1, tennis et PPV', other: 'Packs sport souvent en supplément' },
  { feature: 'Qualité & stabilité', pro: 'HD, Full HD et 4K selon les chaînes', other: 'Qualité variable selon les applications' },
  { feature: 'Appareils compatibles', pro: 'Smart TV, Android, iOS, Fire Stick, PC', other: 'Limites selon chaque service' },
  { feature: 'Activation & support', pro: 'Activation rapide + support humain 24/7', other: 'Support fragmenté et délais variables' },
]

export const INCLUDED: { n: string; title: string; text: string; tone: Tone; icon: string }[] = [
  {
    n: '01',
    title: '15 000+ chaînes en direct',
    text: 'Sport, actualités, divertissement, chaînes locales, en temps réel depuis plus de 150 pays.',
    tone: 'brand',
    icon: 'tv',
  },
  {
    n: '02',
    title: '80 000+ films & séries',
    text: 'Bibliothèque VOD massive mise à jour chaque semaine avec les dernières sorties mondiales.',
    tone: 'promo',
    icon: 'film',
  },
  {
    n: '03',
    title: 'Zéro buffering garanti',
    text: 'CDN mondial avec 99,9% de disponibilité. Même lors des finales de Ligue des Champions.',
    tone: 'warn',
    icon: 'zap',
  },
  {
    n: '04',
    title: 'Aucun blocage géographique',
    text: 'Regardez vos contenus depuis n’importe où. Aucune restriction. Compatible VPN.',
    tone: 'brand',
    icon: 'globe',
  },
  {
    n: '05',
    title: 'Replay 7 jours',
    text: 'Manqué un match ou un épisode ? Remontez jusqu’à 7 jours en arrière sur les chaînes principales.',
    tone: 'success',
    icon: 'history',
  },
  {
    n: '06',
    title: 'Support réactif 24/7',
    text: 'Notre équipe répond en moins de 2 heures sur WhatsApp, 7 jours sur 7.',
    tone: 'promo',
    icon: 'headset',
  },
]

export const HOME_STEPS: { n: string; title: string; text: string; tone: Tone; icon: string }[] = [
  { n: '01', title: 'Choisissez votre offre', text: 'Sélectionnez la durée qui vous convient, de 1 à 12 mois.', tone: 'brand', icon: 'check-circle' },
  { n: '02', title: 'Commande sur WhatsApp', text: 'Validez votre formule en quelques secondes : notre équipe vous accompagne sur WhatsApp.', tone: 'promo', icon: 'message' },
  { n: '03', title: 'Regardez en 5 minutes', text: 'Recevez vos accès sur WhatsApp et profitez de tout votre contenu.', tone: 'success', icon: 'play' },
]

export const TESTIMONIALS: {
  quote: string
  name: string
  meta: string
  initial: string
  tag: string
  tone: Tone
}[] = [
  {
    quote:
      'Franchement bluffant. J’ai toutes mes chaînes arabes et françaises en 4K sans aucune coupure. Iron TV Pro est de loin le meilleur service que j’ai testé.',
    name: 'Karim B.',
    meta: 'Paris · Abonné depuis 2 ans',
    initial: 'K',
    tag: 'Meilleur service testé',
    tone: 'brand',
  },
  {
    quote:
      'J’ai essayé 3 autres services avant Iron TV Pro. Aucune comparaison. L’image est parfaite, l’appli est rapide et le support répond en moins d’une heure.',
    name: 'Sophie M.',
    meta: 'Lyon · Abonnée depuis 14 mois',
    initial: 'S',
    tag: 'Support ultra-réactif',
    tone: 'promo',
  },
  {
    quote:
      'Tous les matchs de foot en direct : Liga, Premier League, Ligue 1, Champions League. Le replay 7 jours est parfait quand je rentre tard du travail.',
    name: 'David T.',
    meta: 'Bruxelles · Abonné depuis 8 mois',
    initial: 'D',
    tag: 'Tous les sports en direct',
    tone: 'brand',
  },
  {
    quote:
      'Activation reçue en quelques minutes. Tout fonctionne sur Smart TV et téléphone, les chaînes sont bien rangées et la qualité reste stable le soir.',
    name: 'Amina R.',
    meta: 'Casablanca · Abonnée depuis 10 mois',
    initial: 'A',
    tag: 'Activation rapide',
    tone: 'success',
  },
  {
    quote:
      'Très bon abonnement pour les films et le sport. Même pendant les grands matchs, l’image reste fluide et le zapping est rapide.',
    name: 'Nabil E.',
    meta: 'Marseille · Abonné depuis 1 an',
    initial: 'N',
    tag: 'Qualité 4K stable',
    tone: 'warn',
  },
  {
    quote:
      'Installation simple sur ma box Android. J’ai reçu les instructions, les codes et le support m’a guidée pour finaliser en quelques minutes.',
    name: 'Claire L.',
    meta: 'Genève · Abonnée depuis 6 mois',
    initial: 'C',
    tag: 'Simple à installer',
    tone: 'promo',
  },
]

export type FaqItem = { question: string; answer: string }

export const HOME_FAQ: FaqItem[] = [
  {
    question: 'Quelle vitesse internet est nécessaire ?',
    answer:
      'Une connexion de 15 à 25 Mbps suffit pour regarder en HD de façon fluide. Pour la 4K et plusieurs écrans simultanés, comptez 25 Mbps par écran. Une connexion filaire (Ethernet) ou un Wi-Fi proche du routeur reste le plus stable pour les grands matchs.',
  },
  {
    question: 'Puis-je utiliser mon abonnement sur plusieurs appareils ?',
    answer:
      'Oui, selon la formule choisie : vous pouvez regarder sur 1 à 4 écrans en simultané. Le nombre d’écrans est indiqué sur chaque formule et sur la page Tarifs. Vous pouvez passer d’un appareil à l’autre librement, tant que la limite d’écrans simultanés est respectée.',
  },
  {
    question: 'Comment activer mon abonnement Iron TV ?',
    answer:
      'Après votre commande sur WhatsApp, nos équipes vous transmettent vos accès directement sur WhatsApp (Active Code, identifiants ou lien Xtream selon la méthode choisie). Installez ensuite Iron TV Pro ou Iron TV Max depuis la page Télécharger, puis connectez-vous avec ces informations. L’activation prend en général quelques minutes.',
  },
  {
    question: 'Y a-t-il un engagement ou des frais cachés ?',
    answer:
      'Non. L’abonnement est prépayé pour la durée choisie, sans reconduction automatique ni frais cachés. Vous disposez aussi d’une garantie satisfait ou remboursé sous 7 jours si le service ne vous convient pas.',
  },
  {
    question: 'Que faire si j’ai un problème technique ?',
    answer:
      'Contactez notre support disponible 24h/24 sur WhatsApp au +33 6 44 65 60 11. Décrivez l’appareil, la version utilisée (Pro ou Max) et le message exact affiché : la réponse arrive en moins de 2 heures en général.',
  },
]

export const TARIFS_FAQ: FaqItem[] = [
  {
    question: 'Que signifie « écrans simultanés » ?',
    answer:
      'C’est le nombre d’appareils qui peuvent lire un flux en même temps avec le même abonnement. Avec la formule 2 écrans, par exemple, la TV du salon et une tablette peuvent regarder deux programmes différents en parallèle.',
  },
  {
    question: 'Les tarifs sont-ils identiques pour Pro et Max ?',
    answer:
      'Oui. Les prix affichés couvrent la durée et le nombre d’écrans choisis. La version Pro ou Max de l’application est confirmée avec vous selon votre appareil avant l’installation.',
  },
  {
    question: 'Pourquoi certaines formules sont-elles sur demande ?',
    answer:
      'Toutes les formules affichées sur cette page sont disponibles immédiatement. Pour un besoin particulier (plus de 4 écrans, durée personnalisée, usage professionnel), le support établit une offre sur mesure.',
  },
  {
    question: 'Comment installer mon application après la commande ?',
    answer:
      'Vous recevez vos accès sur WhatsApp, accompagnés des instructions correspondant à votre appareil. L’application se télécharge sur la page Télécharger, et le Guide reprend chaque étape, du fichier APK au premier lancement.',
  },
]

export const TELECHARGER_FAQ: FaqItem[] = [
  {
    question: 'Sur quels appareils puis-je installer l’application ?',
    answer:
      'Les fichiers APK sont conçus pour les appareils Android : TV Android TV ou Google TV, smartphones et tablettes Android, box Android et Amazon Fire TV / Fire TV Stick compatible. Pour iOS, Samsung Tizen, LG webOS ou un ordinateur, contactez le support pour une solution adaptée.',
  },
  {
    question: 'Comment installer le fichier APK ?',
    answer:
      'Téléchargez le fichier depuis le navigateur de votre appareil, ouvrez-le depuis les téléchargements, puis autorisez temporairement l’installation d’applications inconnues si Android le demande. Le guide détaille la marche à suivre pour chaque type d’appareil.',
  },
  {
    question: 'Puis-je être accompagné pendant l’installation ?',
    answer:
      'Oui. Notre support humain est disponible 24h/24 sur WhatsApp et vous guide pas à pas. Préparez le modèle de l’appareil et le message exact en cas d’erreur.',
  },
  {
    question: 'Quelle version choisir : Pro ou Max ?',
    answer:
      'Utilisez la version mentionnée dans vos instructions d’activation. En cas de doute, faites confirmer votre version par le support avant l’installation : les accès ne sont pas interchangeables.',
  },
  {
    question: 'Le téléchargement inclut-il un abonnement ?',
    answer:
      'Non. L’application est un lecteur : elle ne crée pas d’abonnement. L’accès au service est fourni séparément avec votre offre Iron TV.',
  },
]

export const GUIDE_FAQ: FaqItem[] = [
  {
    question: 'Le téléchargement inclut-il un abonnement ?',
    answer: 'Non, le fichier APK est uniquement l’application. Vos accès arrivent sur WhatsApp avec votre abonnement.',
  },
  {
    question: 'Pro et Max acceptent-ils les mêmes accès ?',
    answer:
      'Non. Utilisez la version indiquée dans vos instructions : les accès Pro fonctionnent avec Iron TV Pro, ceux de Max avec Iron TV Max.',
  },
  {
    question: 'Combien d’appareils puis-je utiliser en même temps ?',
    answer:
      'Cela dépend de votre formule : de 1 à 4 écrans simultanés. Vous pouvez installer l’application sur plusieurs appareils, mais le nombre de lectures simultanées reste limité à votre formule.',
  },
  {
    question: 'Faut-il désinstaller l’ancienne application ?',
    answer:
      'Ce n’est pas obligatoire, mais si l’installation échoue ou si deux versions cohabitent, désinstallez l’ancienne version avant d’installer la nouvelle, puis reconnectez-vous.',
  },
]

export const COMPATIBILITY: { title: string; text: string; icon: string }[] = [
  { title: 'TV sous Android', text: 'Pour les téléviseurs sous Android TV ou Google TV.', icon: 'tv' },
  { title: 'Mobile & tablette Android', text: 'Téléchargez le fichier depuis le navigateur de votre appareil Android.', icon: 'phone' },
  { title: 'Box Android & Fire Stick', text: 'Consultez le guide pour installer le fichier sur votre appareil.', icon: 'list' },
]

export const DOWNLOAD_STEPS: { n: string; title: string; text: string }[] = [
  { n: 'Étape 01', title: 'Téléchargez l’APK', text: 'Sélectionnez Iron TV Pro ou Iron TV Max selon vos besoins.' },
  { n: 'Étape 02', title: 'Ouvrez le fichier', text: 'Retrouvez le fichier dans les téléchargements de votre appareil Android.' },
  { n: 'Étape 03', title: 'Suivez l’installation', text: 'Suivez les étapes affichées, puis connectez-vous avec vos accès.' },
]

export const GUIDE_SECTIONS = [
  { id: 'preparation', n: '01', label: 'Avant de commencer' },
  { id: 'application', n: '02', label: 'Choisir Pro ou Max' },
  { id: 'installation', n: '03', label: 'Installer sur mon appareil' },
  { id: 'connexion', n: '04', label: 'Première connexion' },
  { id: 'depannage', n: '05', label: 'Résoudre un problème' },
  { id: 'habitudes', n: '06', label: 'Mises à jour' },
  { id: 'faq', n: '07', label: 'Questions fréquentes' },
  { id: 'support', n: '08', label: 'Contacter le support' },
]

export const GUIDE_INSTALL: {
  id: string
  title: string
  subtitle: string
  icon: string
  steps: { title: string; text: string }[]
  note?: string
}[] = [
  {
    id: 'mobile',
    title: 'Mobile & tablette Android',
    subtitle: 'Depuis le navigateur de votre appareil',
    icon: 'phone',
    steps: [
      { title: 'Téléchargez votre version.', text: 'Ouvrez cette page sur votre appareil et utilisez le bouton Pro ou Max.' },
      {
        title: 'Ouvrez le fichier APK.',
        text: 'Retrouvez-le dans les téléchargements du navigateur ou dans l’application Fichiers.',
      },
      {
        title: 'Accordez l’autorisation demandée.',
        text: 'Si Android le demande, autorisez temporairement le navigateur ou le gestionnaire utilisé à installer ce fichier. Sur certains appareils : Applications → Accès spécial → Installation d’applications inconnues.',
      },
      { title: 'Installez, puis ouvrez.', text: 'Revenez au fichier et suivez les étapes affichées.' },
      { title: 'Retirez l’autorisation temporaire', text: 'dans les paramètres après l’installation.' },
    ],
    note: 'Si le système signale un fichier dangereux ou incompatible, arrêtez l’installation et transmettez le message exact au support.',
  },
  {
    id: 'android-tv',
    title: 'Android TV, Google TV & box Android',
    subtitle: 'Sur votre grand écran',
    icon: 'tv',
    steps: [
      { title: 'Ouvrez cette page sur votre TV.', text: 'Utilisez le navigateur de la TV ou envoyez le lien vers l’appareil.' },
      { title: 'Téléchargez la version Pro ou Max.', text: 'Le fichier arrive dans les téléchargements du navigateur.' },
      {
        title: 'Autorisez l’installation.',
        text: 'Dans Paramètres → Sécurité, activez « Sources inconnues » pour le navigateur ou le gestionnaire de fichiers.',
      },
      { title: 'Installez puis ouvrez l’application.', text: 'Retirez l’autorisation une fois l’installation terminée.' },
    ],
  },
  {
    id: 'fire-tv',
    title: 'Amazon Fire TV & Fire TV Stick',
    subtitle: 'Vérifiez d’abord Fire OS ou Vega OS',
    icon: 'list',
    steps: [
      { title: 'Vérifiez d’abord votre système.', text: 'Réglages → Mon Fire TV → À propos.' },
      {
        title: 'Autorisez les applications inconnues.',
        text: 'Paramètres → Applications → Installer des applications inconnues, puis activez le gestionnaire de fichiers.',
      },
      { title: 'Téléchargez le fichier APK.', text: 'Depuis le navigateur Silk de la TV, ou transférez le fichier via une application de fichiers.' },
      {
        title: 'Installez et connectez-vous.',
        text: 'Sur un appareil sous Vega OS, l’APK n’est pas pris en charge : contactez le support pour une solution adaptée.',
      },
    ],
  },
  {
    id: 'autre',
    title: 'Autre Smart TV, iPhone, iPad ou ordinateur',
    subtitle: 'Demandez la méthode adaptée',
    icon: 'arrow',
    steps: [
      { title: 'Contactez le support.', text: 'Indiquez la marque, le modèle exact et le système de l’appareil.' },
      { title: 'Recevez la méthode adaptée.', text: 'Le support vous transmet les instructions correspondant à votre appareil.' },
      {
        title: 'Notez la limite des APK.',
        text: 'Les fichiers APK ne s’installent pas sur Samsung Tizen, LG webOS, iOS/iPadOS ou sur ordinateur.',
      },
    ],
  },
]

export const GUIDE_TROUBLESHOOT: FaqItem[] = [
  {
    question: 'Le fichier ne se télécharge pas',
    answer:
      'Vérifiez la connexion et l’espace de stockage disponible. Rouvrez la page dans le navigateur de l’appareil (Chrome sur Android, Silk sur Fire TV) et relancez le téléchargement. Désactivez temporairement un bloqueur de publicité ou un VPN si le fichier reste bloqué.',
  },
  {
    question: '« Application non installée » ou fichier incompatible',
    answer:
      'Supprimez l’ancienne version de l’application, vérifiez que le fichier correspond bien à l’appareil, puis réessayez. Si le message persiste, transmettez-le tel quel au support.',
  },
  {
    question: 'Mes identifiants sont refusés',
    answer:
      'Vérifiez la version installée (Pro ou Max) par rapport à vos instructions, puis ressaisissez les identifiants sans espace ajouté. Affichez le clavier visuel pour contrôler chaque caractère. Si le refus persiste, contactez le support avec le message affiché.',
  },
  {
    question: 'La lecture coupe ou charge en permanence',
    answer:
      'Redémarrez l’appareil et le routeur. Privilégiez l’Ethernet ou un Wi-Fi proche du routeur, fermez les applications en arrière-plan et testez une autre chaîne. Comptez 25 Mbps par écran en 4K.',
  },
  {
    question: 'Écran noir, absence de son ou application figée',
    answer:
      'Fermez complètement l’application puis rouvrez-la. Si le problème persiste, videz le cache dans Paramètres → Applications, sans supprimer les données pour conserver vos réglages.',
  },
  {
    question: 'Je ne retrouve pas l’application sur ma TV',
    answer:
      'Cherchez « Iron TV » dans la liste des applications. Sur certains appareils, l’icône se trouve dans la dernière entrée de la rangée d’applications ou dans les applications système.',
  },
]

export const SUPPORT_CHECKLIST = [
  'La marque, le modèle et le système de votre appareil.',
  'La version utilisée : Iron TV Pro ou Iron TV Max.',
  'Le message exact, l’étape concernée et les vérifications déjà effectuées.',
]

export const BLOG_POSTS = [
  {
    slug: 'connexion-iptv-4k',
    category: 'Guide pratique',
    title: 'IPTV, sport et 4K : quelle connexion choisir pour regarder sans coupure ?',
    shortTitle: 'Quelle connexion pour la 4K ?',
    seoTitle: 'IPTV, sport et 4K : quelle connexion choisir ?',
    dateIso: '2026-12-12',
    excerpt:
      'Débit, Wi-Fi, Ethernet, nombre d’écrans : les repères simples pour profiter de la 4K et des grands matchs sans buffering.',
    readTime: '4 min',
    date: '12 décembre 2026',
    paragraphs: [
      'Pour regarder en HD confortablement, une connexion de 15 à 25 Mbps suffit dans la majorité des foyers. En 4K, comptez 25 Mbps par écran actif : deux téléviseurs qui diffusent en même temps demandent donc une marge supplémentaire.',
      'Le Wi-Fi fonctionne bien à courte distance du routeur, mais c’est l’Ethernet qui offre la lecture la plus stable, en particulier le soir lors des grands matchs. Si vous devez rester en sans-fil, placez le routeur en hauteur et éloignez-le des murs épais et des appareils électroménagers.',
      'Enfin, pensez à fermer les applications en arrière-plan sur votre TV ou votre box : elles consomment de la bande passante et de la mémoire, ce qui peut provoquer des micro-coupures.',
    ],
  },
  {
    slug: 'installer-iron-tv-pro-android-tv',
    category: 'Installation',
    title: 'Comment installer Iron TV Pro sur une TV Android en quelques minutes ?',
    shortTitle: 'Installer Iron TV Pro sur Android TV',
    seoTitle: 'Installer Iron TV Pro sur une TV Android : le guide',
    dateIso: '2026-11-28',
    excerpt:
      'Du téléchargement du fichier APK à la première chaîne lancée : les étapes essentielles pour équiper votre téléviseur.',
    readTime: '5 min',
    date: '28 novembre 2026',
    paragraphs: [
      'Commencez par vérifier le système de votre téléviseur dans Paramètres → À propos : Android TV et Google TV acceptent les fichiers APK, ce qui n’est pas le cas de tous les systèmes de Smart TV.',
      'Ouvrez la page Télécharger depuis le navigateur du téléviseur, choisissez Iron TV Pro ou Iron TV Max selon vos instructions d’activation, puis autorisez temporairement l’installation depuis une source inconnue.',
      'Une fois l’application ouverte, saisissez les accès reçus sur WhatsApp, sans espace ajouté, puis lancez une chaîne pour vérifier l’image et le son. Si un message d’erreur apparaît, notez-le et transmettez-le au support.',
    ],
  },
  {
    slug: 'replay-multi-ecrans-iron-tv',
    category: 'Astuces',
    title: 'Replay 7 jours, multi-écrans : bien profiter de son abonnement Iron TV',
    shortTitle: 'Replay 7 jours et multi-écrans',
    seoTitle: 'Replay 7 jours et multi-écrans avec Iron TV',
    dateIso: '2026-11-15',
    excerpt:
      'Comment organiser vos écrans, retrouver un match manqué et garder une image fluide même aux heures de forte affluence.',
    readTime: '3 min',
    date: '15 novembre 2026',
    paragraphs: [
      'Le replay 7 jours vous permet de remonter jusqu’à une semaine en arrière sur les chaînes principales : pratique pour un match manqué ou un épisode diffusé tard.',
      'Avec une formule multi-écrans, chaque appareil peut diffuser un programme différent dans la limite du nombre d’écrans simultanés de votre formule. Le salon, la chambre et la tablette peuvent ainsi cohabiter sans se gêner.',
      'Pour garder une qualité stable, privilégiez une connexion filaire sur l’écran principal et gardez votre application à jour depuis la page Télécharger.',
    ],
  },
]

export type BlogPost = (typeof BLOG_POSTS)[number]

export function getBlogPost(slug: string) {
  return BLOG_POSTS.find((post) => post.slug === slug)
}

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
  { feature: 'Appareils compatibles', pro: 'Android TV, mobile, tablette, box Android et Fire TV Stick', other: 'Limites selon chaque service' },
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
  { n: '01', title: 'Choisissez votre offre', text: 'Sélectionnez la durée qui vous convient, de 3 à 24 mois.', tone: 'brand', icon: 'check-circle' },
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
    question: 'Comment installer l’APK IPTV Iron TV sur Android TV ?',
    answer:
      'Ouvrez la page Télécharger depuis le navigateur de votre TV Android (ou transférez le fichier depuis votre mobile), choisissez Iron TV Pro ou Iron TV Max, puis ouvrez le fichier depuis les téléchargements. Autorisez temporairement l’installation d’applications inconnues pour le navigateur utilisé si Android le demande.',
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

export const CONTACT_FAQ: FaqItem[] = [
  {
    question: 'Comment joindre le support Iron TV ?',
    answer:
      'Sur WhatsApp, 24h/24 et 7j/7, au +33 6 44 65 60 11. Le formulaire de cette page prépare votre message et l’ouvre directement dans WhatsApp, avec les informations utiles déjà remplies.',
  },
  {
    question: 'Sous combien de temps obtient-on une réponse ?',
    answer:
      'En moins de 2 heures en moyenne, jour et nuit : l’équipe est disponible 7 jours sur 7, uniquement sur WhatsApp.',
  },
  {
    question: 'Quelles informations indiquer pour une aide plus rapide ?',
    answer:
      'L’appareil utilisé (Android TV, box, Fire TV Stick, mobile ou tablette), la version Iron TV Pro ou Iron TV Max et le message exact affiché à l’écran, ou une capture d’écran. Masquez votre mot de passe avant de l’envoyer.',
  },
  {
    question: 'Peut-on commander et payer son abonnement depuis la page Contact ?',
    answer:
      'Non : cette page sert à joindre l’équipe. Choisissez d’abord la durée et le nombre d’écrans sur la page Tarifs, puis la commande et le paiement se finalisent avec le support sur WhatsApp. Aucun paiement n’est demandé en ligne sur le site.',
  },
  {
    question: 'Que faire si la lecture coupe ou si un message d’erreur s’affiche ?',
    answer:
      'Vérifiez d’abord la connexion (câble Ethernet ou Wi-Fi à proximité du routeur), redémarrez l’appareil puis relancez la chaîne. Si le problème persiste, envoyez le message d’erreur exact au support.',
  },
]

export const BLOG_FAQ: FaqItem[] = [
  {
    question: 'Comment choisir son abonnement IPTV ?',
    answer:
      'Commencez par le nombre d’écrans regardés en même temps (1 à 4), puis par la durée : 3 ou 6 mois pour découvrir le service, 12 ou 24 mois pour le coût mensuel le plus bas. La page Tarifs compare toutes les formules et le guide détaille l’installation.',
  },
  {
    question: 'Les guides s’appliquent-ils à Iron TV Pro et Iron TV Max ?',
    answer:
      'Oui : les deux applications se téléchargent depuis la page Télécharger et s’installent de la même façon. Seuls les accès diffèrent : utilisez la version indiquée dans vos instructions d’activation, Pro ou Max.',
  },
  {
    question: 'Sur quels appareils les guides d’installation fonctionnent-ils ?',
    answer:
      'Android TV, Google TV, box Android, Fire TV Stick sous Fire OS, smartphone et tablette. Pour iOS, Samsung Tizen, LG webOS ou un ordinateur, le support WhatsApp indique la méthode adaptée.',
  },
  {
    question: 'Les articles du blog sont-ils mis à jour ?',
    answer:
      'Oui : chaque article indique sa date de publication et sa date de dernière mise à jour. Les tarifs et les procédures d’installation sont vérifiés à chaque nouvelle publication.',
  },
  {
    question: 'Comment poser une question qui n’est pas dans le blog ?',
    answer:
      'Le support répond 24h/24 sur WhatsApp (moins de 2 heures en moyenne) ou via le formulaire de la page Contact. Indiquez l’appareil utilisé, la version Iron TV Pro ou Iron TV Max et le message exact affiché à l’écran.',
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
  {
    question: 'Comment installer Iron TV sur un Fire TV Stick ?',
    answer:
      'Sur un Fire TV Stick fonctionnant sous Fire OS, activez Paramètres → Applications → Installer des applications inconnues pour le navigateur Silk, ouvrez la page Télécharger, installez le fichier APK puis connectez-vous avec vos accès. Les appareils sous Vega OS ne prennent pas en charge les APK : contactez le support.',
  },
  {
    question: 'L’application fonctionne-t-elle sur Samsung, LG, iPhone ou ordinateur ?',
    answer:
      'Les fichiers APK sont réservés à Android : Android TV, Google TV, mobile et tablette Android, box Android et Fire TV Stick sous Fire OS. Sur Samsung Tizen, LG webOS, iOS, iPadOS, Windows ou macOS, contactez le support avec la marque et le modèle exact : une méthode adaptée vous sera proposée.',
  },
  {
    question: 'Quelle connexion Internet faut-il pour regarder Iron TV ?',
    answer:
      'Comptez 15 à 25 Mbps pour la HD et 25 Mbps par écran actif en 4K. Privilégiez une connexion filaire Ethernet ou un Wi-Fi proche du routeur, surtout pour les grands matchs et le multi-écrans.',
  },
  {
    question: 'Comment mettre à jour l’application Iron TV ?',
    answer:
      'Téléchargez la dernière version depuis la page Télécharger en gardant la même version Pro ou Max, puis installez le fichier par-dessus l’existant : vos accès et vos réglages sont conservés.',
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
  { id: 'preparation', n: '01', label: 'Préparer son appareil' },
  { id: 'application', n: '02', label: 'Choisir Pro ou Max' },
  { id: 'installation', n: '03', label: 'Installer l’APK' },
  { id: 'connexion', n: '04', label: 'Première connexion' },
  { id: 'depannage', n: '05', label: 'Dépannage' },
  { id: 'habitudes', n: '06', label: 'Mises à jour' },
  { id: 'faq', n: '07', label: 'Questions fréquentes' },
  { id: 'support', n: '08', label: 'Support WhatsApp' },
  { id: 'ressources', n: '09', label: 'Pour aller plus loin' },
]

export const GUIDE_RESOURCES = [
  {
    href: '/blog/installer-iron-tv-fire-tv-stick',
    kicker: 'Article',
    title: 'Installer Iron TV sur un Fire TV Stick',
    text: 'Fire OS ou Vega OS, applications inconnues et téléchargement de l’APK.',
  },
  {
    href: '/blog/installer-iron-tv-pro-android-tv',
    kicker: 'Article',
    title: 'Installer Iron TV Pro sur Android TV',
    text: 'Compatibilité du téléviseur, choix Pro ou Max et première chaîne lancée.',
  },
  {
    href: '/blog/connexion-iptv-4k',
    kicker: 'Article',
    title: 'Quelle connexion pour la 4K et le sport ?',
    text: 'Débit nécessaire, Wi-Fi ou Ethernet et réglages pour éviter les coupures.',
  },
  {
    href: '/tarifs',
    kicker: 'Tarifs',
    title: 'Comparer les formules Iron TV',
    text: 'Durées de 3 à 24 mois et jusqu’à 4 écrans simultanés, avec les prix totaux.',
  },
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

export type BlogPost = {
  slug: string
  category: string
  title: string
  shortTitle: string
  seoTitle: string
  dateIso: string
  updatedIso: string
  excerpt: string
  readTime: string
  date: string
  tags: string[]
  sections: { heading: string; paragraphs: string[] }[]
  faqs?: FaqItem[]
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'chaines-iptv-quels-contenus-choisir',
    category: 'Comparatif',
    title: 'Chaînes IPTV : sport, cinéma, jeunesse, international — quels contenus choisir ?',
    shortTitle: 'Quelles chaînes et contenus choisir ?',
    seoTitle: 'Chaînes IPTV : quels contenus choisir ? Comparatif',
    dateIso: '2026-12-29',
    updatedIso: '2026-12-29',
    excerpt:
      'Sport, cinéma, séries, jeunesse ou chaînes internationales : comment comparer les contenus d’un abonnement IPTV et choisir le bouquet adapté à vos habitudes.',
    readTime: '6 min',
    date: '29 décembre 2026',
    tags: ['Chaînes', 'Sport', 'VOD', 'Jeunesse', 'International'],
    sections: [
      {
        heading: 'Pourquoi le nombre de chaînes ne fait pas tout',
        paragraphs: [
          'Un abonnement IPTV comme Iron TV annonce 15 000+ chaînes françaises et internationales, issues de plus de 150 pays. C’est un chiffre impressionnant, mais ce n’est pas le critère le plus utile : vous n’en regarderez qu’une poignée au quotidien. Ce qui compte, c’est que vos chaînes habituelles, votre sport et vos programmes préférés soient disponibles dans une qualité confortable.',
          'Avant de comparer les catalogues, listez donc ce que vous regardez vraiment : les chaînes d’information le matin, le match du week-end, un film le vendredi soir, des dessins animés pour les enfants. C’est cette liste, plus que le total, qui détermine si un abonnement vous convient.',
          'Trois questions reviennent toujours : les programmes sont-ils en français ou dans leur langue d’origine, en quelle qualité (4K, Full HD, HD) et avec quelles options de replay ? Voici comment comparer les grandes familles de contenus.',
        ],
      },
      {
        heading: 'Bouquet sport : le critère numéro un pour beaucoup de foyers',
        paragraphs: [
          'Si vous regardez le football, la NBA, la Formule 1 ou le tennis le week-end, le sport en direct est souvent la raison principale d’un abonnement IPTV. Chez Iron TV, le sport en direct et les événements en PPV sont intégrés à l’abonnement, en HD, Full HD ou 4K selon les chaînes, sans option sport facturée en plus.',
          'Le point à vérifier avant de choisir : le nombre d’écrans simultanés. Quand le match du samedi et le dessin animé du dimanche matin se chevauchent, une formule 2 écrans (34,99 € pour 3 mois) permet de tout regarder en parallèle, chacun sur son appareil.',
          'Prévoyez aussi le débit : comptez 25 Mbps par écran actif en 4K, et privilégiez une connexion filaire sur le téléviseur du salon. Notre article sur la connexion pour la 4K détaille les réglages Wi-Fi et Ethernet.',
        ],
      },
      {
        heading: 'Cinéma et séries : chaînes premium ou VOD ?',
        paragraphs: [
          'Deux possibilités se complètent dans un même abonnement : les chaînes de cinéma et de séries diffusées en direct, et la VOD, c’est-à-dire les 80 000+ films et séries à la demande inclus chez Iron TV.',
          'Le direct convient à ceux qui aiment tomber sur un film à la télévision ; la VOD est plus pratique pour choisir exactement ce que vous regardez, quand vous le regardez. Le replay 7 jours sur les chaînes principales complète le tout pour rattraper un épisode diffusé tard.',
          'À vérifier selon vos habitudes : les versions françaises ou d’origine, les sous-titres disponibles et la qualité proposée pour les films récents, qui dépendent des chaînes et des programmes.',
        ],
      },
      {
        heading: 'Jeunesse et divertissement familial : une offre pour tous les âges',
        paragraphs: [
          'Pour les familles, la question n’est pas seulement « combien de chaînes jeunesse ? » mais « est-il facile de retrouver les programmes des enfants ? ». L’abonnement comprend les chaînes jeunesse et les dessins animés que les enfants réclament le mercredi et le week-end.',
          'En pratique, c’est le nombre d’écrans qui fait la différence : avec 3 ou 4 écrans simultanés, le salon, la chambre et la tablette diffusent chacun leur programme sans se gêner. Comptez par exemple 99,99 € pour 12 mois sur 3 écrans et 119,99 € pour 12 mois sur 4 écrans.',
          'Astuce de sécurité : la plupart des box et téléviseurs permettent de limiter les applications visibles pour les enfants ou d’activer un code, selon le modèle de votre appareil.',
        ],
      },
      {
        heading: 'Information, documentaires et chaînes internationales',
        paragraphs: [
          'Les chaînes d’information françaises suivent l’actualité en continu, tandis que les documentaires et les chaînes thématiques conviennent aux amateurs d’histoire, de nature ou de sciences.',
          'Côté international, Iron TV donne accès à des chaînes de plus de 150 pays : utile pour garder un lien avec le pays d’origine, regarder un championnat étranger ou écouter une langue à la maison. La langue audio et la présence éventuelle de sous-titres varient selon les chaînes et les programmes.',
          'Le bon réflexe : tester les chaînes qui vous intéressent pendant la période de découverte, plutôt que de se fier uniquement à la longueur du catalogue.',
        ],
      },
      {
        heading: 'Comment vérifier qu’une chaîne est disponible et en quelle qualité ?',
        paragraphs: [
          'La méthode la plus simple consiste à installer l’application, se connecter et lancer vos chaînes habituelles avant de vous engager sur une durée longue. Avec la garantie satisfait ou remboursé sous 7 jours et des formules de 3 ou 6 mois, vous jugez le catalogue et la stabilité à moindre risque.',
          'Pensez aussi à demander au support, avant l’achat, si une chaîne précise ou une compétition particulière est disponible dans votre formule : cela évite une mauvaise surprise à l’activation.',
          'Côté réseau, un test rapide s’impose : si une chaîne 4K s’affiche nettement sans temps de chargement pendant quelques minutes, votre connexion est prête.',
        ],
      },
      {
        heading: 'Quelle formule pour quel usage ?',
        paragraphs: [
          'Vous regardez seul, souvent le soir : 1 écran suffit, de 24,99 € pour 3 mois à 69,99 € pour 24 mois.',
          'Vous êtes deux ou plus à regarder des programmes différents : passez sur 2, 3 ou 4 écrans. Les formules 12 et 24 mois offrent le meilleur coût mensuel — 44,99 € pour 12 mois sur un écran, soit 3,75 € par mois.',
          'Quel que soit votre choix, vous bénéficiez du même contenu : chaînes, VOD, replay et sport sans option supplémentaire. Comparez les durées et le nombre d’écrans sur la page Tarifs, puis téléchargez l’application depuis la page Télécharger et suivez le guide pour l’installation.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Combien de chaînes sont incluses dans un abonnement Iron TV ?',
        answer:
          'Iron TV donne accès à 15 000+ chaînes françaises et internationales issues de plus de 150 pays, ainsi qu’à 80 000+ films et séries en VOD. Le plus important reste que vos chaînes habituelles soient disponibles dans une qualité confortable.',
      },
      {
        question: 'Le sport en direct est-il compris dans l’abonnement ?',
        answer:
          'Oui. Le sport en direct et les événements en PPV sont intégrés à l’abonnement, en HD, Full HD ou 4K selon les chaînes, sans option sport facturée en supplément.',
      },
      {
        question: 'Combien d’écrans simultanés prévoir pour une famille ?',
        answer:
          'Pour regarder plusieurs programmes en même temps, comptez une formule 2, 3 ou 4 écrans : 34,99 € pour 3 mois sur 2 écrans, 99,99 € pour 12 mois sur 3 écrans et 119,99 € pour 12 mois sur 4 écrans.',
      },
      {
        question: 'Comment vérifier qu’une chaîne est disponible avant de s’engager ?',
        answer:
          'La méthode la plus simple est d’installer l’application, de se connecter et de lancer vos chaînes habituelles avant de choisir une durée longue. La garantie satisfait ou remboursé sous 7 jours et les formules de 3 ou 6 mois limitent le risque.',
      },
      {
        question: 'Quelle qualité d’image et quel débit prévoir ?',
        answer:
          'La qualité dépend des chaînes et des programmes : 4K, Full HD ou HD. Comptez environ 25 Mbps par écran actif en 4K et privilégiez une connexion filaire pour le téléviseur du salon.',
      },
    ],
  },
  {
    slug: 'prix-abonnement-iptv',
    category: 'Tarifs',
    title: 'Combien coûte un abonnement IPTV en France ? Prix et questions fréquentes',
    shortTitle: 'Combien coûte un abonnement IPTV ?',
    seoTitle: 'Prix d’un abonnement IPTV : combien ça coûte ?',
    dateIso: '2026-12-29',
    updatedIso: '2026-12-29',
    excerpt:
      'Prix selon la durée et le nombre d’écrans, version Pro ou Max, frais cachés : toutes les réponses sur le coût réel d’un abonnement IPTV.',
    readTime: '5 min',
    date: '29 décembre 2026',
    tags: ['Prix', 'Abonnement', 'IPTV', 'Tarifs', 'FAQ'],
    sections: [
      {
        heading: 'Combien coûte un abonnement IPTV ?',
        paragraphs: [
          'Le prix d’un abonnement IPTV dépend de deux éléments : la durée choisie et le nombre d’écrans simultanés. Chez Iron TV, la grille est simple, affichée en euros et sans frais cachés : de 24,99 € pour 3 mois sur un écran à 179,99 € pour 24 mois sur quatre écrans.',
          'Les formules sont prépayées pour toute la durée choisie : vous payez une fois, et non chaque mois. Rapporté au mois, le choix de la durée change tout : comptez 8,33 € par mois sur 3 mois, 5,83 € sur 6 mois, 3,75 € sur 12 mois et 2,92 € sur 24 mois pour un écran.',
          'Bonne nouvelle : la version de l’application, Iron TV Pro ou Iron TV Max, n’a aucun impact sur le prix. Elle est choisie selon votre appareil et confirmée dans vos instructions d’activation.',
        ],
      },
      {
        heading: 'Prix d’un abonnement IPTV selon la durée',
        paragraphs: [
          'Pour un écran : 24,99 € pour 3 mois, 34,99 € pour 6 mois, 44,99 € pour 12 mois et 69,99 € pour 24 mois. Plus la durée est longue, plus le coût mensuel baisse, sans reconduction automatique à l’échéance.',
          'Pour deux écrans : 34,99 € pour 3 mois, 49,99 € pour 6 mois, 69,99 € pour 12 mois et 119,99 € pour 24 mois.',
          'Pour trois écrans : 44,99 € pour 3 mois, 59,99 € pour 6 mois, 99,99 € pour 12 mois et 149,99 € pour 24 mois.',
          'Pour quatre écrans : 49,99 € pour 3 mois, 69,99 € pour 6 mois, 119,99 € pour 12 mois et 179,99 € pour 24 mois.',
          'La formule 24 mois sur 4 écrans revient ainsi à 7,50 € par mois pour quatre lectures simultanées, soit moins de 1,90 € par écran et par mois.',
        ],
      },
      {
        heading: 'Pourquoi le prix dépend du nombre d’écrans simultanés ?',
        paragraphs: [
          'Un abonnement IPTV ne se limite pas à une seule télévision : chaque formule fixe le nombre d’appareils pouvant lire un flux en même temps. Avec la formule 2 écrans, la TV du salon et une tablette peuvent regarder deux programmes différents en parallèle ; avec 4 écrans, chacun regarde ce qu’il veut.',
          'Vous pouvez installer l’application sur autant d’appareils que nécessaire (TV Android, box, Fire TV Stick, mobile, tablette) : seul le nombre de lectures simultanées est limité par la formule. Inutile donc de payer pour quatre écrans si un seul téléviseur est allumé le soir.',
          'Repère simple : comptez un écran par personne qui regarde un programme différent au même moment. Si le match du samedi et le dessin animé du dimanche matin se chevauchent rarement, la formule 2 écrans suffit souvent.',
        ],
      },
      {
        heading: 'Pro ou Max : quel impact sur le prix ?',
        paragraphs: [
          'Aucun : les tarifs sont identiques pour Iron TV Pro et Iron TV Max. Les deux applications donnent accès au même service (chaînes, VOD, replay) et se téléchargent gratuitement depuis la page Télécharger.',
          'En revanche, les accès ne sont pas interchangeables : utilisez la version indiquée dans vos instructions d’activation. En cas de doute, le support confirme votre version avant l’installation.',
        ],
      },
      {
        heading: 'Qu’est-ce qui est inclus dans l’abonnement ?',
        paragraphs: [
          'Toutes les formules comprennent le même contenu : 15 000+ chaînes françaises et internationales, 80 000+ films et séries en VOD, la qualité 4K, Full HD et HD selon les chaînes, le replay 7 jours sur les chaînes principales et le sport en direct, sans option supplémentaire.',
          'S’y ajoutent les mises à jour gratuites de l’application, l’assistance humaine 24h/24 sur WhatsApp et une activation en quelques minutes après la commande. L’application elle-même est un lecteur : elle ne crée aucun abonnement, celui-ci est fourni séparément avec votre offre.',
        ],
      },
      {
        heading: 'Y a-t-il des frais cachés, un engagement ou un renouvellement automatique ?',
        paragraphs: [
          'Non. L’abonnement est prépayé pour la durée choisie, sans reconduction automatique : rien ne se renouvelle sans votre accord, et vous ne payez que le prix total affiché sur la page Tarifs.',
          'La commande est finalisée avec l’équipe support sur WhatsApp : aucun paiement n’est demandé en ligne sur le site. Vous recevez vos accès directement sur WhatsApp, avec les instructions adaptées à votre appareil.',
          'Enfin, une garantie satisfait ou remboursé sous 7 jours s’applique si le service ne vous convient pas : de quoi tester la qualité de votre connexion et vos chaînes habituelles sans risque.',
        ],
      },
      {
        heading: 'Abonnement IPTV pas cher : comment éviter les mauvaises surprises ?',
        paragraphs: [
          'Méfiez-vous d’abord des prix mensuels trop beaux pour être vrais : un abonnement à quelques euros par mois cache souvent un engagement plus long ou des options facturées en plus (multi-écrans, 4K, VOD). Comparez toujours le prix total, la durée et le nombre d’écrans.',
          'Vérifiez ensuite qui vous répond. Un support humain joignable sur WhatsApp, qui confirme votre version, vous guide à l’installation et traite les problèmes de lecture, fait plus pour la fiabilité qu’un rabais de quelques euros.',
          'Enfin, commencez par une durée intermédiaire (3 ou 6 mois) si vous découvrez le service : vous jugez la stabilité et le catalogue avant de passer sur 12 ou 24 mois, qui offrent le meilleur coût mensuel.',
        ],
      },
      {
        heading: 'Comment payer et activer votre abonnement Iron TV ?',
        paragraphs: [
          'Choisissez la durée et le nombre d’écrans sur la page Tarifs, puis finalisez la commande avec l’équipe support sur WhatsApp. Vous recevez ensuite vos accès (code d’activation ou identifiants), à saisir dans Iron TV Pro ou Iron TV Max.',
          'Il ne reste qu’à installer l’application : téléchargez le fichier APK depuis la page Télécharger, suivez le guide d’installation selon votre appareil, puis lancez une chaîne pour vérifier l’image et le son.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Quel est le prix minimum d’un abonnement IPTV Iron TV ?',
        answer:
          '24,99 € pour 3 mois sur un écran, soit 8,33 € par mois. Le prix total dépend de la durée choisie (3 à 24 mois) et du nombre d’écrans simultanés (1 à 4).',
      },
      {
        question: 'L’abonnement se renouvelle-t-il automatiquement ?',
        answer:
          'Non. Il est prépayé pour la durée choisie, sans reconduction automatique et sans frais cachés : vous ne payez que le prix total affiché. La commande se finalise avec l’équipe support sur WhatsApp, aucun paiement n’est demandé en ligne sur le site.',
      },
      {
        question: 'Le prix change-t-il entre Iron TV Pro et Iron TV Max ?',
        answer:
          'Non, les tarifs sont identiques pour les deux applications. Elles donnent accès au même service et se téléchargent gratuitement ; utilisez simplement la version indiquée dans vos instructions d’activation.',
      },
      {
        question: 'Existe-t-il une garantie si le service ne convient pas ?',
        answer:
          'Oui, une garantie satisfait ou remboursé sous 7 jours s’applique si le service ne vous convient pas : de quoi tester votre connexion et vos chaînes habituelles sans risque.',
      },
    ],
  },
  {
    slug: 'installer-iron-tv-fire-tv-stick',
    category: 'Installation',
    title: 'Comment installer Iron TV sur un Amazon Fire TV Stick ?',
    shortTitle: 'Installer Iron TV sur Fire TV Stick',
    seoTitle: 'Installer Iron TV sur Fire TV Stick : le guide',
    dateIso: '2026-12-29',
    updatedIso: '2026-12-29',
    excerpt:
      'Fire OS, applications inconnues, téléchargement de l’APK : les étapes simples pour installer Iron TV Pro ou Iron TV Max sur votre Fire TV Stick.',
    readTime: '6 min',
    date: '29 décembre 2026',
    tags: ['Fire TV Stick', 'Installation', 'APK', 'Fire OS'],
    sections: [
      {
        heading: 'Vérifier la compatibilité de votre Fire TV Stick',
        paragraphs: [
          'Avant de commencer, vérifiez le système de votre appareil dans Réglages → Mon Fire TV → À propos. Les Fire TV Stick et Fire TV Cube fonctionnant sous Fire OS acceptent les fichiers APK : l’application Iron TV Pro ou Iron TV Max s’installe donc aussi simplement que sur une box Android.',
          'Les appareils récemment commercialisés sous Vega OS ne prennent pas en charge les APK. Si votre Fire TV est concerné, contactez le support sur WhatsApp en indiquant le modèle exact : une solution adaptée vous sera proposée.',
          'Prenez aussi une minute pour vérifier que Fire OS est à jour dans le même menu, et pour contrôler l’espace de stockage disponible dans Réglages → Mon Fire TV → Gérer les applications installées. L’application est légère, mais il faut un peu de place pour télécharger et installer le fichier.',
        ],
      },
      {
        heading: 'Télécharger la bonne version depuis le Fire TV Stick',
        paragraphs: [
          'La méthode la plus directe consiste à ouvrir la page Télécharger depuis le navigateur Silk, intégré à Fire OS, puis à choisir Iron TV Pro ou Iron TV Max selon vos instructions d’activation. Sur certains modèles, Silk met quelques secondes à afficher la page : laissez-la charger avant de sélectionner votre version.',
          'En cas de doute entre Pro et Max, ne devinez pas : les accès Pro ne fonctionnent pas avec l’application Max, et inversement. Demandez confirmation au support avant l’installation pour éviter de télécharger deux fichiers.',
          'Si vous préférez ne pas naviguer sur la TV, transférez le fichier depuis votre téléphone ou utilisez une application de gestion de fichiers disponible dans la boutique Amazon. Dans tous les cas, le fichier à récupérer porte l’extension .apk.',
        ],
      },
      {
        heading: 'Autoriser l’installation puis se connecter',
        paragraphs: [
          'Dans Fire OS, activez d’abord les applications inconnues : Paramètres → Applications → Installer des applications inconnues, puis sélectionnez Silk (ou le gestionnaire de fichiers utilisé) et passez l’option sur Activé.',
          'Ouvrez ensuite les fichiers téléchargés, sélectionnez le fichier APK d’Iron TV et validez l’installation. Une fois l’application lancée, saisissez les identifiants reçus sur WhatsApp à l’aide du clavier visuel, sans espace ajouté, puis ouvrez une chaîne pour contrôler l’image et le son.',
          'Conseil de saisie : si vos identifiants sont longs, affichez-les sur votre téléphone et recopiez-les caractère par caractère. Prendre une minute de plus évite un faux message d’erreur causé par une lettre mal saisie.',
          'Pensez à revenir dans les paramètres pour désactiver l’autorisation une fois l’installation terminée : c’est un réflexe de sécurité simple, qui n’empêche pas l’application de fonctionner.',
        ],
      },
      {
        heading: 'Erreurs fréquentes et solutions rapides',
        paragraphs: [
          '« Application non installée » : supprimez une éventuelle ancienne version d’Iron TV, vérifiez l’espace libre, puis relancez l’installation depuis les téléchargements.',
          'Le téléchargement ne démarre pas : vérifiez la connexion Wi-Fi du Fire TV Stick, fermez puis rouvrez Silk et contrôlez l’espace de stockage. Désactivez temporairement un bloqueur ou un VPN si le fichier reste bloqué.',
          'Identifiants refusés : contrôlez la version installée (Pro ou Max) par rapport à vos instructions, puis ressaisissez les identifiants en vérifiant chaque caractère. Si le message persiste, transmettez-le tel quel au support.',
          'Lecture qui coupe : rapprochez le Fire TV Stick du routeur, ou branchez-le sur un adaptateur Ethernet si votre modèle le permet. Comptez 25 Mbps par écran en 4K, fermez les applications inutilisées et redémarrez l’appareil si l’image reste figée.',
        ],
      },
      {
        heading: 'Garder l’application à jour et organiser vos écrans',
        paragraphs: [
          'Les mises à jour d’Iron TV sont gratuites et se récupèrent depuis la page Télécharger : quand une nouvelle version est disponible, installez le fichier par-dessus l’existant, vos accès sont conservés.',
          'Pour un usage familial, répartissez les rôles : le Fire TV Stick du salon sur le grand écran, le mobile ou la tablette pour les chambres, dans la limite des écrans simultanés de votre formule. Le guide d’installation détaille aussi les étapes sur Android TV, mobile et tablette, et la page Tarifs permet de comparer durées et nombre d’écrans.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Iron TV est-il compatible avec tous les Fire TV Stick ?',
        answer:
          'Oui pour les Fire TV Stick et Fire TV Cube fonctionnant sous Fire OS, qui acceptent les fichiers APK. Les appareils récemment commercialisés sous Vega OS n’acceptent pas les APK : contactez le support avec le modèle exact pour une solution adaptée.',
      },
      {
        question: 'Comment autoriser l’installation d’un APK sur Fire TV ?',
        answer:
          'Dans Paramètres → Applications → Installer des applications inconnues, sélectionnez Silk (ou le gestionnaire de fichiers utilisé) et activez l’option. Vous pouvez la désactiver une fois l’installation terminée.',
      },
      {
        question: 'Que faire si le message « Application non installée » s’affiche ?',
        answer:
          'Supprimez une éventuelle ancienne version d’Iron TV, vérifiez l’espace de stockage disponible, puis relancez l’installation depuis les téléchargements.',
      },
      {
        question: 'Faut-il choisir Iron TV Pro ou Iron TV Max pour un Fire TV Stick ?',
        answer:
          'La version dépend de vos instructions d’activation : les accès Pro ne fonctionnent pas avec l’application Max, et inversement. En cas de doute, demandez confirmation au support avant de télécharger.',
      },
    ],
  },
  {
    slug: 'iptv-ou-cable-satellite-streaming',
    category: 'Comparatif',
    title: 'IPTV, câble, satellite ou streaming : quelle solution TV choisir en 2026 ?',
    shortTitle: 'IPTV, câble, satellite ou streaming ?',
    seoTitle: 'IPTV, câble, satellite, streaming : comparatif',
    dateIso: '2026-12-22',
    updatedIso: '2026-12-29',
    excerpt:
      'Prix, sport, 4K, multi-écrans et engagement : le comparatif clair des quatre grandes façons de regarder la télévision, et pour quel profil chacune convient.',
    readTime: '7 min',
    date: '22 décembre 2026',
    tags: ['Comparatif', 'IPTV', 'Streaming', 'Câble', 'Satellite'],
    sections: [
      {
        heading: 'Quatre façons de regarder la télévision aujourd’hui',
        paragraphs: [
          'La box d’un opérateur (fibre, câble ou ADSL), le satellite, les plateformes de streaming et les abonnements IPTV : chacune de ces solutions a ses avantages, son mode de facturation et ses limites. Avant de comparer les prix, mieux vaut savoir ce que vous cherchez : des chaînes en direct, du sport le week-end, des films et séries à la demande, ou un peu des trois.',
          'La box opérateur reste la référence pour la télévision linéaire française, le satellite couvre encore de nombreux foyers hors zone fibrée, le streaming a transformé la fiction et le cinéma, et l’IPTV propose une expérience proche du câble, sans câble ni parabole.',
          'Voici comment ces quatre solutions se comparent sur les critères qui comptent au quotidien : le prix, le contenu, la qualité d’image et la souplesse d’utilisation.',
        ],
      },
      {
        heading: 'Prix et engagement : ce que coûte vraiment la TV',
        paragraphs: [
          'Une box opérateur s’accompagne généralement d’un abonnement mensuel, d’une location de décodeur et de frais supplémentaires pour chaque téléviseur additionnel, avec un engagement de 12 ou 24 mois. Le satellite demande de l’équipement (antenne, décodeur) et un abonnement s’il vous faut plus que la TNT gratuite.',
          'Du côté du streaming, chaque plateforme se paie séparément. Additionnées bout à bout, deux ou trois formules dépassent vite le budget d’un foyer qui veut aussi voir du sport : les grandes rencontres sont souvent réparties entre plusieurs services.',
          'Un abonnement IPTV fonctionne différemment : il est prépayé pour la durée choisie, sans reconduction automatique. Chez Iron TV, les formules vont de 3 à 24 mois avec 1 à 4 écrans simultanés : comptez par exemple 24,99 € pour 3 mois sur un écran, 69,99 € pour 24 mois sur un écran et 179,99 € pour 24 mois sur quatre écrans. La grille complète figure sur la page Tarifs.',
        ],
      },
      {
        heading: 'Contenu, sport et 4K : ce que vous pouvez réellement regarder',
        paragraphs: [
          'Une box opérateur donne d’excellentes chaînes françaises, mais les bouquets internationaux et sportifs sont limités ou facturés en option. Le satellite offre une large couverture de chaînes, avec une qualité qui dépend du matériel et de l’orientation de la parabole.',
          'Les plateformes de streaming brillent sur la fiction et les documentaires avec des catalogues exclusifs, mais restent pauvres en chaînes en direct : regarder un match suppose souvent de payer un abonnement sport en plus.',
          'L’abonnement IPTV rassemble au contraire chaînes en direct et VOD dans une seule application : Iron TV propose 15 000+ chaînes depuis plus de 150 pays, 80 000+ films et séries et le replay 7 jours sur les chaînes principales. Le sport en direct y est intégré, du football à la NBA en passant par la Formule 1, le tennis et les événements en PPV, en HD, Full HD ou 4K selon les chaînes.',
          'Encore faut-il une connexion adaptée : comptez 15 à 25 Mbps pour la HD et 25 Mbps par écran actif en 4K. Notre article sur la connexion pour la 4K détaille les réglages Wi-Fi et Ethernet.',
        ],
      },
      {
        heading: 'Appareils, installation et souplesse d’utilisation',
        paragraphs: [
          'La box opérateur impose son matériel et ses techniciens : chaque TV supplémentaire demande souvent un décodeur de plus. Le satellite nécessite une parabole correctement orientée et un décodeur relié à chaque téléviseur.',
          'Le streaming se lance sur Smart TV, téléphone, tablette ou console, mais chaque service a sa propre interface, ses propres profils et ses limites de partage de compte. On cumule vite les applications et les mots de passe.',
          'L’IPTV mise sur la simplicité : une seule application, installée sur Android TV, Google TV, une box Android, un Fire TV Stick, un smartphone ou une tablette. Vous installez le fichier APK depuis la page Télécharger, vous vous connectez avec les accès reçus sur WhatsApp et vous regardez. Selon votre formule, jusqu’à 4 appareils peuvent diffuser un programme différent en même temps. Pour iOS, Samsung Tizen, LG webOS ou ordinateur, le support vous oriente vers la méthode adaptée.',
        ],
      },
      {
        heading: 'Quel profil pour quelle solution ?',
        paragraphs: [
          'Vous voulez avant tout les chaînes françaises regroupées sur une box unique et vous acceptez un engagement : la box opérateur reste pertinente. Vous habitez une zone sans fibre et votre parabole fonctionne déjà : le satellite peut suffire.',
          'Vous ne jurez que par les séries exclusives : une ou deux plateformes de streaming suffisent. Vous cherchez un compromis entre chaînes internationales, sport, films et séries, sur plusieurs écrans, sans engagement ni matériel imposé : un abonnement IPTV comme Iron TV Pro ou Iron TV Max est conçu pour cela.',
          'Bonne nouvelle, une solution n’empêche pas l’autre : de nombreux foyers gardent une box pour internet et les chaînes locales, et complètent avec un abonnement IPTV pour le sport et le multi-écrans. Comparez les durées et le nombre d’écrans sur la page Tarifs, puis suivez le guide pour installer votre application en quelques minutes.',
        ],
      },
    ],
    faqs: [
      {
        question: 'L’IPTV est-il plus cher qu’une box opérateur ?',
        answer:
          'Pas nécessairement : une box opérateur s’accompagne d’un abonnement mensuel, d’une location de décodeur et souvent de frais par téléviseur supplémentaire, avec engagement. Chez Iron TV, l’abonnement est prépayé sans reconduction, de 24,99 € pour 3 mois sur un écran à 179,99 € pour 24 mois sur quatre écrans.',
      },
      {
        question: 'Peut-on regarder le sport et les films avec un seul abonnement IPTV ?',
        answer:
          'Oui : Iron TV rassemble 15 000+ chaînes, le sport en direct (football, NBA, Formule 1, tennis, PPV), 80 000+ films et séries en VOD et le replay 7 jours dans une seule application, sans option supplémentaire.',
      },
      {
        question: 'Sur quels appareils fonctionne un abonnement IPTV ?',
        answer:
          'Une seule application, sur Android TV, Google TV, box Android, Fire TV Stick, smartphone ou tablette, avec jusqu’à 4 écrans simultanés selon la formule. Pour iOS, Samsung Tizen, LG webOS ou un ordinateur, le support oriente vers la méthode adaptée.',
      },
      {
        question: 'Peut-on garder sa box opérateur et ajouter un abonnement IPTV ?',
        answer:
          'Oui, les deux peuvent cohabiter : de nombreux foyers gardent une box pour internet et les chaînes locales, et complètent avec Iron TV pour le sport et le multi-écrans.',
      },
    ],
  },
  {
    slug: 'connexion-iptv-4k',
    category: 'Guide pratique',
    title: 'IPTV, sport et 4K : quelle connexion choisir pour regarder sans coupure ?',
    shortTitle: 'Quelle connexion pour la 4K ?',
    seoTitle: 'IPTV, sport et 4K : quelle connexion choisir ?',
    dateIso: '2026-12-12',
    updatedIso: '2026-12-29',
    excerpt:
      'Débit, Wi-Fi, Ethernet, nombre d’écrans : les repères simples pour profiter de la 4K et des grands matchs sans buffering.',
    readTime: '5 min',
    date: '12 décembre 2026',
    tags: ['Connexion', '4K', 'Wi-Fi', 'Ethernet'],
    sections: [
      {
        heading: 'Quel débit prévoir pour la HD, la 4K et le multi-écrans ?',
        paragraphs: [
          'Pour regarder en HD confortablement, une connexion de 15 à 25 Mbps suffit dans la majorité des foyers. En 4K, comptez 25 Mbps par écran actif : deux téléviseurs qui diffusent en même temps demandent donc une marge supplémentaire.',
          'Ces chiffres sont des repères : la qualité réelle dépend aussi de la stabilité de la ligne et du nombre d’appareils connectés en même temps. Si vous partagez la connexion avec plusieurs téléphones, consoles ou ordinateurs, prévoyez une marge de 20 à 30 %.',
          'Pour tester votre connexion, lancez une vidéo en 4K sur un écran et observez la qualité pendant quelques minutes : si l’image reste nette sans temps de chargement, votre ligne est prête.',
        ],
      },
      {
        heading: 'Wi-Fi ou Ethernet : que choisir pour le sport en direct ?',
        paragraphs: [
          'Le Wi-Fi fonctionne bien à courte distance du routeur, mais c’est l’Ethernet qui offre la lecture la plus stable, en particulier le soir lors des grands matchs.',
          'Si vous devez rester en sans-fil, placez le routeur en hauteur et éloignez-le des murs épais et des appareils électroménagers. Une box Android TV ou un Fire TV Stick placé juste à côté du routeur limite fortement les micro-coupures.',
          'Sur les box récentes, la bande 5 GHz est souvent moins encombrée que la 2,4 GHz : si votre appareil la prend en charge, c’est le choix à privilégier.',
        ],
      },
      {
        heading: 'Les bons réglages pour éviter les coupures',
        paragraphs: [
          'Pensez à fermer les applications en arrière-plan sur votre TV ou votre box : elles consomment de la bande passante et de la mémoire, ce qui peut provoquer des micro-coupures.',
          'Redémarrez le routeur une fois par semaine, vérifiez que l’application est à jour depuis la page Télécharger et laissez la qualité sur « Auto » lorsque le lecteur la propose : l’image s’adapte au débit disponible au lieu de charger en vain.',
          'Une fois votre connexion validée, comparez les durées et le nombre d’écrans sur la page Tarifs, puis suivez le guide d’installation pour préparer votre appareil.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Quel débit faut-il pour regarder en 4K ?',
        answer:
          'Comptez 25 Mbps par écran actif en 4K ; en HD, 15 à 25 Mbps suffisent généralement. Prévoyez 20 à 30 % de marge si plusieurs appareils partagent la même connexion.',
      },
      {
        question: 'Wi-Fi ou câble Ethernet : que choisir pour le sport en direct ?',
        answer:
          'L’Ethernet offre la lecture la plus stable, surtout le soir pendant les grands matchs. En Wi-Fi, restez à courte distance du routeur et privilégiez la bande 5 GHz si vos appareils la prennent en charge.',
      },
      {
        question: 'Comment éviter les coupures et le buffering ?',
        answer:
          'Fermez les applications en arrière-plan, redémarrez le routeur une fois par semaine, gardez l’application à jour depuis la page Télécharger et laissez la qualité sur « Auto » lorsque le lecteur le propose.',
      },
      {
        question: 'Comment savoir si ma connexion est prête pour la 4K ?',
        answer:
          'Lancez une vidéo en 4K sur un écran et observez la qualité quelques minutes : si l’image reste nette sans temps de chargement, votre ligne est prête.',
      },
    ],
  },
  {
    slug: 'installer-iron-tv-pro-android-tv',
    category: 'Installation',
    title: 'Comment installer Iron TV Pro sur une TV Android en quelques minutes ?',
    shortTitle: 'Installer Iron TV Pro sur Android TV',
    seoTitle: 'Installer Iron TV Pro sur Android TV : guide',
    dateIso: '2026-11-28',
    updatedIso: '2026-12-29',
    excerpt:
      'Du téléchargement du fichier APK à la première chaîne lancée : les étapes essentielles pour équiper votre téléviseur.',
    readTime: '6 min',
    date: '28 novembre 2026',
    tags: ['Android TV', 'Installation', 'APK', 'Iron TV Pro'],
    sections: [
      {
        heading: 'Vérifier la compatibilité de votre téléviseur',
        paragraphs: [
          'Commencez par vérifier le système de votre téléviseur dans Paramètres → À propos : Android TV et Google TV acceptent les fichiers APK, ce qui n’est pas le cas de tous les systèmes de Smart TV.',
          'Sur Samsung Tizen, LG webOS ou un téléviseur plus ancien, l’APK ne s’installe pas. Contactez le support sur WhatsApp : la marque et le modèle exact de l’appareil permettent de vous orienter vers la méthode adaptée.',
          'Sur une box Android ou un Fire TV Stick, l’installation se fait également par fichier APK. Sur Fire TV, vérifiez d’abord que votre appareil fonctionne sous Fire OS et non sous Vega OS.',
        ],
      },
      {
        heading: 'Télécharger la bonne version : Iron TV Pro ou Iron TV Max',
        paragraphs: [
          'Ouvrez la page Télécharger depuis le navigateur du téléviseur, choisissez Iron TV Pro ou Iron TV Max selon vos instructions d’activation, puis autorisez temporairement l’installation depuis une source inconnue.',
          'En cas de doute entre les deux versions, consultez d’abord vos instructions d’activation : les accès Pro ne fonctionnent pas avec Max, et inversement. Le support peut confirmer votre version avant l’installation.',
        ],
      },
      {
        heading: 'Installer, se connecter et lancer la première chaîne',
        paragraphs: [
          'Une fois l’application ouverte, saisissez les accès reçus sur WhatsApp, sans espace ajouté, puis lancez une chaîne pour vérifier l’image et le son. Si un message d’erreur apparaît, notez-le et transmettez-le au support.',
          'Pensez à revenir dans les paramètres de votre téléviseur pour retirer l’autorisation d’installation depuis une source inconnue une fois l’application installée.',
        ],
      },
      {
        heading: 'Erreurs fréquentes et solutions rapides',
        paragraphs: [
          '« Application non installée » : supprimez l’ancienne version de l’application, vérifiez l’espace de stockage disponible, puis relancez l’installation.',
          'Identifiants refusés : contrôlez la version installée par rapport à vos instructions, puis ressaisissez les identifiants avec le clavier visuel pour vérifier chaque caractère.',
          'Le guide d’installation complet détaille également les étapes sur mobile, tablette et Fire TV Stick, ainsi que le dépannage côté connexion.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Quels téléviseurs acceptent l’installation par APK ?',
        answer:
          'Android TV et Google TV acceptent les fichiers APK, comme les box Android et les Fire TV Stick sous Fire OS. Sur Samsung Tizen, LG webOS ou un téléviseur plus ancien, l’APK ne s’installe pas : contactez le support avec la marque et le modèle exact.',
      },
      {
        question: 'Comment autoriser une source inconnue sur Android TV ?',
        answer:
          'Lors de l’installation, autorisez temporairement l’installation depuis une source inconnue. Pensez à retirer cette autorisation dans les paramètres du téléviseur une fois l’application installée.',
      },
      {
        question: 'Que faire si les identifiants sont refusés ?',
        answer:
          'Contrôlez d’abord la version installée (Iron TV Pro ou Iron TV Max) par rapport à vos instructions, puis ressaisissez les identifiants sans espace ajouté. Si le message persiste, transmettez-le au support.',
      },
      {
        question: 'Que faire en cas de message « Application non installée » ?',
        answer:
          'Supprimez l’ancienne version de l’application, vérifiez l’espace de stockage disponible, puis relancez l’installation.',
      },
    ],
  },
  {
    slug: 'replay-multi-ecrans-iron-tv',
    category: 'Astuces',
    title: 'Replay 7 jours, multi-écrans : bien profiter de son abonnement Iron TV',
    shortTitle: 'Replay 7 jours et multi-écrans',
    seoTitle: 'Replay 7 jours et multi-écrans avec Iron TV',
    dateIso: '2026-11-15',
    updatedIso: '2026-12-29',
    excerpt:
      'Comment organiser vos écrans, retrouver un match manqué et garder une image fluide même aux heures de forte affluence.',
    readTime: '4 min',
    date: '15 novembre 2026',
    tags: ['Replay', 'Multi-écrans', 'Astuces'],
    sections: [
      {
        heading: 'Le replay 7 jours : comment en profiter ?',
        paragraphs: [
          'Le replay 7 jours vous permet de remonter jusqu’à une semaine en arrière sur les chaînes principales : pratique pour un match manqué ou un épisode diffusé tard.',
          'Le replay ne concerne que les chaînes qui proposent ce service : si un programme n’apparaît pas dans le guide du rattrapage, il n’est pas disponible en rediffusion sur cette chaîne.',
        ],
      },
      {
        heading: 'Multi-écrans : bien organiser ses appareils',
        paragraphs: [
          'Avec une formule multi-écrans, chaque appareil peut diffuser un programme différent dans la limite du nombre d’écrans simultanés de votre formule. Le salon, la chambre et la tablette peuvent ainsi cohabiter sans se gêner.',
          'Vous pouvez installer l’application sur plusieurs appareils et passer de l’un à l’autre librement. Seul le nombre de lectures simultanées est limité par votre formule : vérifiez-le sur la page Tarifs avant de choisir.',
          'Bon réflexe pour les familles : réservez le grand écran aux matchs et aux films en 4K, et laissez les écrans secondaires en HD pour répartir la bande passante.',
        ],
      },
      {
        heading: 'Garder une image fluide aux heures de pointe',
        paragraphs: [
          'Pour garder une qualité stable, privilégiez une connexion filaire sur l’écran principal et gardez votre application à jour depuis la page Télécharger.',
          'Aux heures de forte affluence, fermez les applications inutilisées et évitez de télécharger de gros fichiers en même temps. Si vous constatez des coupures sur un seul appareil, commencez par vérifier sa connexion et la distance au routeur.',
          'Un dernier point : redémarrez votre box ou votre clé Fire TV si l’image reste figée plus de quelques secondes, puis relancez la chaîne.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Sur quelles chaînes le replay 7 jours est-il disponible ?',
        answer:
          'Le replay 7 jours fonctionne sur les chaînes principales qui proposent ce service. Si un programme n’apparaît pas dans le guide du rattrapage, il n’est pas disponible en rediffusion sur cette chaîne.',
      },
      {
        question: 'Combien d’appareils peut-on équiper avec une formule multi-écrans ?',
        answer:
          'Vous pouvez installer l’application sur plusieurs appareils et passer de l’un à l’autre librement. Seul le nombre de lectures simultanées est limité par votre formule (1 à 4 écrans), à vérifier sur la page Tarifs.',
      },
      {
        question: 'Comment garder une image fluide aux heures de pointe ?',
        answer:
          'Privilégiez une connexion filaire sur l’écran principal, réservez la 4K au grand écran, fermez les applications inutilisées et évitez les gros téléchargements en parallèle. En cas d’image figée, redémarrez l’appareil puis relancez la chaîne.',
      },
    ],
  },
]

export function getBlogPost(slug: string) {
  return BLOG_POSTS.find((post) => post.slug === slug)
}

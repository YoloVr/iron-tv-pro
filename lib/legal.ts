export type LegalDoc = {
  title: string
  seoTitle?: string
  intro: string
  sections: { heading: string; body: string }[]
}

export const LEGAL_DOCS: Record<string, LegalDoc> = {
  'mentions-legales': {
    title: 'Mentions légales',
    intro:
      'Les présentes mentions légales s’appliquent au site de présentation des abonnements Iron TV Pro et Iron TV Max.',
    sections: [
      {
        heading: 'Éditeur du site',
        body: 'Le site est édité par l’équipe Iron TV Pro, joignable sur WhatsApp au +33 6 44 65 60 11 pour toute question relative au contenu ou au fonctionnement des pages.',
      },
      {
        heading: 'Hébergement',
        body: 'Le site est hébergé sur une infrastructure cloud située dans l’Union européenne. Les coordonnées de l’hébergeur peuvent être obtenues auprès du support.',
      },
      {
        heading: 'Propriété intellectuelle',
        body: 'Les textes, éléments graphiques, marques et logos présents sur ce site sont protégés. Toute reproduction non autorisée est interdite.',
      },
    ],
  },
  cgv: {
    title: 'Conditions Générales de Vente',
    intro:
      'Les présentes conditions encadrent la souscription à un abonnement Iron TV Pro ou Iron TV Max et l’utilisation du service associé.',
    sections: [
      {
        heading: 'Formules et prix',
        body: 'Les formules sont proposées pour des durées de 3, 6, 12 ou 24 mois et pour 1 à 4 écrans simultanés. Les prix affichés sont les montants totaux pour toute la période, sans reconduction automatique.',
      },
      {
        heading: 'Commande et activation',
        body: 'La commande est confirmée avec le support sur WhatsApp. Les accès sont transmis sur WhatsApp après règlement, puis l’application s’installe avec les instructions fournies sur la page Télécharger et dans le Guide.',
      },
      {
        heading: 'Garantie',
        body: 'Une garantie satisfait ou remboursé sous 7 jours s’applique si le service ne correspond pas à votre attente. Contactez le support sur WhatsApp au +33 6 44 65 60 11 pour en bénéficier.',
      },
      {
        heading: 'Usage personnel',
        body: 'Le service est destiné à un usage personnel uniquement. Le partage des accès en dehors du nombre d’écrans souscrit n’est pas autorisé.',
      },
    ],
  },
  confidentialite: {
    title: 'Politique de confidentialité',
    intro:
      'Cette politique décrit quelles données sont utilisées lorsque vous parcourez ce site ou demandez un abonnement.',
    sections: [
      {
        heading: 'Données collectées',
        body: 'Lors d’une demande de commande, seules les informations nécessaires au traitement (nom, adresse e-mail, numéro de téléphone, méthode de connexion souhaitée) sont demandées.',
      },
      {
        heading: 'Utilisation',
        body: 'Ces informations servent uniquement à confirmer votre formule et à transmettre vos accès. Elles ne sont ni revendues ni utilisées à des fins publicitaires.',
      },
      {
        heading: 'Vos droits',
        body: 'Vous pouvez demander l’accès, la rectification ou la suppression de vos informations en nous contactant sur WhatsApp au +33 6 44 65 60 11.',
      },
    ],
  },
  cookies: {
    title: 'Politique de cookies',
    intro: 'Ce site utilise uniquement un stockage local minimal nécessaire pour mémoriser certains choix d’interface.',
    sections: [
      {
        heading: 'Aucun traceur publicitaire',
        body: 'Aucun traceur publicitaire ou de mesure d’audience n’est chargé par ce site. Le bandeau d’information vous permet de fermer l’offre ou de mémoriser votre accord.',
      },
      {
        heading: 'Préférences d’interface',
        body: 'Les préférences d’interface (par exemple la fermeture du bandeau d’information) sont conservées localement sur votre appareil et ne sont transmises à personne.',
      },
    ],
  },
  dmca: {
    title: 'DMCA',
    seoTitle: 'DMCA — Signalement de contenu protégé',
    intro:
      'Iron TV respecte les droits de propriété intellectuelle et répond aux notifications de retrait fondées sur le Digital Millennium Copyright Act.',
    sections: [
      {
        heading: 'Notifications',
        body: 'Toute demande de retrait peut être adressée sur WhatsApp au +33 6 44 65 60 11 en précisant le contenu concerné, la nature du droit invoqué et vos coordonnées de contact.',
      },
      {
        heading: 'Traitement',
        body: 'Les demandes complètes sont examinées dans les meilleurs délais et font l’objet d’une réponse sur WhatsApp.',
      },
    ],
  },
}

export const LEGAL_SLUGS = Object.keys(LEGAL_DOCS)

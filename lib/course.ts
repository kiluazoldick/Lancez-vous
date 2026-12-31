export type CourseModule = {
  num: string
  title: string
  category: string
  length: string
  lead: string
  deliverable: string
  image: string
  alt: string
}

export const MODULES: CourseModule[] = [
  {
    num: '01',
    title: 'Voir comme un concepteur',
    category: 'Regarder',
    length: '35 min',
    lead: 'Trois sites que vous aimez passent sur le billard : grille, hiérarchie, blancs. Vous saurez dire pourquoi ça tient debout — et pourquoi le reste ne tient pas.',
    deliverable: 'Six captures annotées.',
    image: '/images/module-01.png',
    alt: 'Deux mains déplacent des esquisses de pages web dessinées sur des feuilles étalées sur une table en bois, un feutre bleu posé à côté.',
  },
  {
    num: '02',
    title: 'Écrire avant de dessiner',
    category: 'Écrire',
    length: '40 min',
    lead: 'Le contenu d’abord, le style ensuite. On écrit votre page d’accueil en vingt lignes, sans un seul « bienvenue sur notre site ».',
    deliverable: 'Le texte de votre page.',
    image: '/images/module-02.png',
    alt: 'Un carnet ouvert aux pages vierges, un stylo-plume, une tasse de café et une coupelle en céramique bleue sur une nappe en lin clair.',
  },
  {
    num: '03',
    title: 'La page, à la main',
    category: 'Construire',
    length: '1 h 10',
    lead: 'HTML et CSS, sans raccourci : structure, boîtes, filets, alignements. À la fin de la vidéo, votre première page tient debout dans un navigateur.',
    deliverable: 'Une page publiée.',
    image: '/images/module-03.png',
    alt: 'Une personne tape sur un ordinateur portable posé près d’une fenêtre, une tasse fumante et un carnet bleu sur le bureau.',
  },
  {
    num: '04',
    title: 'Le geste typographique',
    category: 'Typographier',
    length: '50 min',
    lead: 'Deux polices, quatre tailles, une échelle. On règle les interlignes au millimètre et le site change de voix.',
    deliverable: 'Votre échelle typographique.',
    image: '/images/module-04.png',
    alt: 'Des caractères d’imprimerie en bois alignés dans un composteur, dont un bloc bleu, sur un établi clair.',
  },
  {
    num: '05',
    title: 'Couleur, contraste, lumière',
    category: 'Colorer',
    length: '45 min',
    lead: 'Trois couleurs, pas une de plus. On choisit, on teste les contrastes, on assume le reste en blanc.',
    deliverable: 'Une palette appliquée.',
    image: '/images/module-05.png',
    alt: 'Une main déploie des échantillons de papier en crème, bleu, encre et gris au-dessus d’une table en bois.',
  },
  {
    num: '06',
    title: 'Mettre en ligne et en parler',
    category: 'Publier',
    length: '40 min',
    lead: 'Déployer, nommer, montrer. Puis écrire le message qui donne envie d’ouvrir vos deux liens.',
    deliverable: 'Votre site en ligne, partagé.',
    image: '/images/module-06.png',
    alt: 'Un ordinateur portable ouvert sur une table de café près d’une grande vitrine, un carnet bleu et un café à côté.',
  },
]

export const KEYWORDS = [
  'HTML',
  'CSS',
  'Mise en page',
  'Typographie',
  'Couleur',
  'Grille',
  'Filets',
  'Formulaire',
  'Git',
  'Mise en ligne',
  'Premier client',
  'Version 2',
]

export const STATEMENT =
  'On n’apprend pas à coder en regardant des vidéos. On apprend en construisant quelque chose de vrai, avec ses mains — puis en le montrant.'

export const INCLUDED = [
  'Six modules vidéo, 4 h 20 au total',
  'Six ateliers guidés et corrigés',
  'Le kit de départ : polices, gabarits, palette',
  'Trois modèles de page à détourner',
  'Le cercle mensuel pendant un an',
  'Toutes les mises à jour, à vie',
]

export const FAQ = [
  {
    q: 'Faut-il savoir coder ?',
    a: 'Non. On part d’une page blanche et d’un éditeur de texte gratuit. Chaque ligne est expliquée, puis réécrite avec vous, à votre rythme.',
  },
  {
    q: 'Combien de temps y consacrer ?',
    a: 'Quatre heures de vidéo et une dizaine d’heures d’ateliers. Certains terminent en un week-end, la plupart en trois semaines, le dimanche soir.',
  },
  {
    q: 'De quel matériel ai-je besoin ?',
    a: 'Un ordinateur, une connexion, un éditeur de texte. Pas de logiciel payant, pas de machine de course : le cours a été filmé sur un ordinateur de six ans.',
  },
  {
    q: 'Le cours est-il mis à jour ?',
    a: 'Oui. Chaque nouveau module rejoint votre espace sans supplément, aussi longtemps que le cours existera. Vous gardez l’accès à vie.',
  },
  {
    q: 'Et si ça ne me convient pas ?',
    a: 'Vous écrivez un mot dans les quatorze jours et vous êtes remboursé·e, sans justification. Vous gardez le premier module, offert.',
  },
]

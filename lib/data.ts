export type SituationItem = {
  title: string;
  description: string;
};

export type MethodStep = {
  number: string;
  title: string;
  description: string;
};

export type PracticeArea = {
  number: string;
  title: string;
  description: string;
  href: string;
};

export type Testimonial = {
  quote: string;
  author: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export const trustItems = [
  "Intervention en urgence",
  "Réponse rapide",
  "Défense dès la garde à vue",
  "Cabinet situé à Paris 8",
  "Accompagnement rigoureux et stratégique",
];

export const situations: SituationItem[] = [
  {
    title: "Vous êtes convoqué par la police",
    description:
      "Le cabinet vous aide à comprendre l'enjeu de la convocation, à anticiper les questions et à préparer une ligne de défense cohérente avant votre audition.",
  },
  {
    title: "Vous êtes placé en garde à vue",
    description:
      "L'assistance d'un avocat dès la garde à vue est souvent décisive pour protéger vos droits, éviter les erreurs des premières heures et préparer la suite de la procédure.",
  },
  {
    title: "Vous êtes poursuivi en comparution immédiate",
    description:
      "Lorsque les délais sont très courts, le cabinet intervient vite pour analyser le dossier, préparer la défense et plaider avec rigueur devant le tribunal.",
  },
  {
    title: "Vous faites l'objet d'une enquête",
    description:
      "Qu'il s'agisse d'une enquête préliminaire, d'une plainte ou d'un dossier plus sensible, le cabinet travaille sur la stratégie, les risques et la meilleure attitude à adopter.",
  },
  {
    title: "Vous avez besoin d'une défense rapide",
    description:
      "En matière pénale, attendre fragilise souvent la position du client. Le cabinet privilégie les échanges rapides, la clarté et une stratégie immédiatement opérationnelle.",
  },
];

export const methodSteps: MethodStep[] = [
  {
    number: "01",
    title: "Premier échange et évaluation immédiate",
    description:
      "Le dossier est qualifié rapidement : urgence réelle, niveau de risque, calendrier, juridiction concernée et premières décisions à prendre sans délai.",
  },
  {
    number: "02",
    title: "Analyse des faits et des risques",
    description:
      "Le cabinet étudie les faits, la procédure, les pièces et les points de fragilité afin d'identifier les arguments, les incohérences et les leviers de défense.",
  },
  {
    number: "03",
    title: "Préparation d'une stratégie de défense",
    description:
      "Chaque dossier fait l'objet d'une stratégie claire : position à tenir, éléments à produire, comportement à adopter et objectifs procéduraux.",
  },
  {
    number: "04",
    title: "Accompagnement pendant la procédure et à l'audience",
    description:
      "Le cabinet vous assiste à chaque étape, dans les échanges avec les autorités comme à l'audience, avec une défense construite et tenue dans la durée.",
  },
];

export const practiceAreas: PracticeArea[] = [
  {
    number: "01",
    title: "Droit pénal général",
    description:
      "Cabinet Krief intervient en droit pénal général pour défendre les personnes mises en cause à tous les stades de la procédure pénale.",
    href: "#contact",
  },
  {
    number: "02",
    title: "Garde à vue",
    description:
      "Assistance en garde à vue à Paris, conseil immédiat, protection des droits et préparation des premières déclarations.",
    href: "#contact",
  },
  {
    number: "03",
    title: "Comparution immédiate",
    description:
      "Intervention rapide en comparution immédiate à Paris pour analyser le dossier, construire les arguments et plaider utilement.",
    href: "#contact",
  },
  {
    number: "04",
    title: "Audition libre",
    description:
      "Préparation avant audition libre, stratégie de réponse, lecture des risques et accompagnement dans les échanges avec les enquêteurs.",
    href: "#contact",
  },
  {
    number: "05",
    title: "Violences volontaires",
    description:
      "Défense en cas de violences, plainte, confrontation, procédure urgente ou audience correctionnelle, avec une approche structurée et précise.",
    href: "#contact",
  },
  {
    number: "06",
    title: "Infractions financières",
    description:
      "Le cabinet traite les dossiers pénaux complexes impliquant une analyse fine des pièces, des flux et de la logique procédurale.",
    href: "#contact",
  },
  {
    number: "07",
    title: "Instruction pénale",
    description:
      "Intervention en instruction pénale, mises en examen, interrogatoires, demandes d'actes et accompagnement stratégique pendant toute la procédure.",
    href: "#contact",
  },
  {
    number: "08",
    title: "Défense du mis en cause",
    description:
      "Une défense du mis en cause pensée pour préserver les droits, la cohérence du dossier et la position du client dès les premiers actes.",
    href: "#contact",
  },
  {
    number: "09",
    title: "Défense de la victime",
    description:
      "Cabinet Krief accompagne également les victimes d'infractions pour la constitution de partie civile et la défense de leurs intérêts.",
    href: "#contact",
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "Maître Krief prend le temps d'écouter — même quand le dossier est arrivé à la dernière minute le jour du jugement, il a su gérer sa plaidoirie au top.",
    author: "Jérôme Pasini",
  },
  {
    quote:
      "Assigné devant le JAF le vendredi pour une audience le lundi, Maître Krief a travaillé tout le week-end. La partie adverse a été déboutée de l'intégralité de ses demandes.",
    author: "Bruno",
  },
  {
    quote:
      "Après de longues années de procédures infructueuses, il a trouvé une solution en moins d'un mois. Joignable à tout moment, n'hésite pas à se déplacer si nécessaire.",
    author: "Mariame Diallo",
  },
  {
    quote:
      "Il a réussi à faire condamner une grande banque. Il fait de vraies recherches, contrairement à d'autres qui ne servent qu'à prendre des honoraires.",
    author: "David Hassan",
  },
  {
    quote:
      "Maître Krief est réactif, à l'écoute — il a très bien compris une affaire de droit international où tous les documents étaient en anglais.",
    author: "Amenallah Reghimi",
  },
];

export const faqItems: FaqItem[] = [
  {
    question: "Pourquoi contacter un avocat dès la garde à vue ?",
    answer:
      "Parce que les premières heures orientent souvent la suite de la procédure. Être assisté dès la garde à vue permet de protéger vos droits, de mieux comprendre les enjeux et d'éviter des erreurs difficiles à rattraper ensuite.",
  },
  {
    question: "Que faire en cas de convocation par la police ?",
    answer:
      "Il est préférable de ne pas improviser. Une convocation mérite une préparation sérieuse : comprendre le cadre de l'audition, les faits reprochés, les risques et la stratégie à adopter avant de répondre.",
  },
  {
    question: "Un avocat pénal peut-il intervenir en urgence à Paris ?",
    answer:
      "Oui. Cabinet Krief peut intervenir rapidement à Paris et en Île-de-France lorsqu'une garde à vue, une comparution immédiate ou une convocation exige une réaction sans délai.",
  },
  {
    question: "Comment choisir un bon avocat pénal ?",
    answer:
      "Il faut rechercher de la disponibilité, de la rigueur, une vraie qualité d'analyse et la capacité à défendre avec calme et fermeté dans les moments les plus sensibles.",
  },
  {
    question: "À quel moment préparer sa défense ?",
    answer:
      "Le plus tôt possible. Plus la défense est préparée en amont, plus il est possible de maîtriser la procédure, les pièces et la cohérence de la position tenue.",
  },
  {
    question: "Intervenez-vous à Paris et en Île-de-France ?",
    answer:
      "Oui. Le cabinet, situé au 48 rue du Général Foy, 75008 Paris, intervient rapidement à Paris et en Île-de-France, mais peut également assister ses clients devant d'autres juridictions selon les dossiers.",
  },
];

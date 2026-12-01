/* Dahira Fawaa Idou Darayni – Touba Angers : logique de la plateforme.
 * - Component.state  : toutes les données (adhérents, opérations, dépenses, rendez-vous…)
 * - renderVals()     : calcule tout ce que l'interface affiche (objet V dans index.html)
 * - setState({...})  : modifie les données ; l'écran se met à jour tout seul
 * Les données sont enregistrées dans le navigateur (localStorage, clé STORE_KEY).
 */
class DCLogic {
  constructor(props) { this.props = props || {}; }
  setState(o) { Object.assign(this.state, typeof o === 'function' ? o(this.state, this.props) : o); }
  forceUpdate() {}
}
// Téléchargement : passe par le système de téléchargement de Claude quand la page y est affichée, sinon téléchargement classique du navigateur.
// Documents officiels de l'association (fichiers PDF mis en page aux couleurs du Dahira).
// Bibliothèque : cours et documents religieux du Dahira (visibles par tous).
const TAZ_COURS = [
{n:"Chapitre I – La foi (Al Imân)",f:[
{t:"Les six piliers de la foi",p:["Croire en Dieu.","Croire aux anges.","Croire aux livres révélés.","Croire aux envoyés de Dieu.","Croire au Jour du Jugement dernier.","Croire au décret divin."]},
{t:"Dieu : les six premiers attributs",p:["Son existence est réelle.","Il est le Primordial, sans commencement.","Il est le Subsistant, sans fin.","Il est différent de toutes les créatures.","Il se suffit à Lui-même.","Il est Unique, Il n’a point de second."]},
{t:"Dieu : les sept qualités",p:["La puissance, la volonté, la science, la vie, l’ouïe, la vue et la parole.","Il est donc le Tout-Puissant, le Volontaire, le Savant, le Vivant, l’Audiant, le Voyant et le Parlant."],n:"Ces vingt attributs sont à connaître par cœur."},
{t:"Ce qui est impossible pour Dieu",p:["L’inexistence, l’advenue (avoir un commencement), l’extinction.","La ressemblance aux créatures, l’indigence, la pluralité.","L’incapacité, la contrainte, la surdité, l’ignorance, la mort, la cécité, la mutité.","Dieu ne peut donc être ni incapable, ni sourd, ni contraint, ni ignorant, ni aveugle, ni mortel, ni muet."]},
{t:"Les anges",p:["Leur existence est indiscutable.","Ils sont préservés du péché.","Ils sont des êtres totalement purifiés.","Ils ne mangent pas, ne boivent pas et n’excrètent ni urine ni matières fécales."]},
{t:"Les livres célestes",p:["Croire que leur révélation est véridique et que leur message est vrai.","Leur nombre correspond à la valeur numérique de « Qadun » : 104 livres.","10 livres à Adam, 50 à Seth, 30 à Esdras (Idriis), 10 à Abraham.","La Thora à Moïse, l’Évangile à Jésus, les Psaumes à David.","Le Discernement (le Coran) à Muhammad."]},
{t:"Les envoyés",p:["Croire en eux et en l’authenticité du message reçu de leur Seigneur.","Ils sont caractérisés par la sincérité, la fidélité et la transmission.","Le mensonge, le parjure et la dissimulation leur sont impossibles.","Ce sont des êtres humains : tout ce qui touche l’humain peut les toucher, sauf les maladies repoussantes comme la lèpre.","On compte 124 000 prophètes et envoyés ; les envoyés sont au nombre de 313."]},
{t:"Le Jour dernier",p:["Il comprend : la résurrection, le grand rassemblement, la balance, la vasque du Prophète, le Paradis et l’Enfer.","Puis le pont (Siraat) et son passage, le règlement des comptes, l’intercession du Prophète et le châtiment.","La mort, l’interrogatoire et le châtiment dans la tombe en font aussi partie.","La résurrection a deux étapes : la petite, dès la mort de chaque personne ; la grande, au Souffle dans la Trompette."]},
{t:"Le décret divin",p:["Tout ce qui arrive à l’humain, en secret ou en public, relève de la Connaissance de Dieu, de Sa Volonté et de Son Pouvoir.","Tout ce qui se produit, visible ou caché, relève de Son décret."]}
]},
{n:"Chapitre II – Les pratiques cultuelles (Islâm)",f:[
{t:"Les cinq piliers de la soumission",p:["La mention du nom de Dieu (Dhikr).","Les prières rituelles.","Le jeûne.","Le pèlerinage.","L’aumône légale."]},
{t:"Le Dhikr",p:["La meilleure formule : « Il n’y a point d’autre divinité que Dieu, Muhammad est l’Envoyé de Dieu ».","Celui qui la nie encourt la perte.","Celui qui la répète dans le recueillement en tire des avantages et est exempt de troubles."]},
{t:"Les cinq prières et la pureté",p:["Les cinq prières sont une obligation avérée en islam.","Le livre rapporte l’avis de l’Imam Hawfi sur les sanctions graves liées à l’abandon de la prière : ce point est à étudier avec un enseignant.","La purification est obligatoire selon le Coran, la Sunna et le consensus des docteurs de la Loi.","Sans purification, la prière n’est pas valable."]},
{t:"Connaître les actes obligatoires et traditionnels",p:["Un premier avis : celui qui prie ou fait ses ablutions parfaitement sans connaître les actes obligatoires (farata) et traditionnels (sunna) n’est pas agréé.","Un second avis : si l’intention est formulée et qu’il n’y a pas d’imperfection, il n’a pas commis de péché et sa prière est valable.","Selon Khadimou Rassoul, Dieu a rendu illicite toute pratique faite sans connaître la législation qui la régit.","Celui qui ignore ses obligations sans se renseigner se porte préjudice."]},
{t:"Les heures de prière",p:["Fajar : de l’aurore jusqu’à la reconnaissance des visages.","Tisbar : quand le soleil est au zénith, jusqu’à l’égalité entre l’ombre et la personne.","Takussan : du moment où l’ombre égale la personne, jusqu’au jaunissement de la terre.","Timis : dès le coucher du soleil, jusqu’à la disparition des dernières lueurs du jour.","Guéwé : dès la disparition des feux vespéraux, jusqu’au premier tiers de la nuit."]},
{t:"Prière : 15 actes obligatoires",p:["L’intention ; le Takbîr et la station debout qui l’accompagne.","La Fatiha et la station debout pour la réciter.","La génuflexion et le redressement qui la suit.","La prosternation et le redressement qui la suit.","L’intention de suivre l’imam, quand on prie derrière lui.","Le respect de l’enchaînement ; les moments de pause ; l’équilibre.","Le salut final et la position assise du salut final."]},
{t:"Prière : 18 actes traditionnels",p:["L’Iqâma ; la sourate après la Fatiha et la station debout pour la réciter.","La récitation à haute voix et celle à voix basse.","Tous les Takbîr, sauf le premier.","Les deux Tashahhud et les positions assises correspondantes.","La prière sur le Prophète.","Un instant de pause en plus dans chaque posture, et un instant après le salut final.","La prononciation audible du salut ; le salut en réponse à l’imam et celui rendu à un autre.","Le silence du fidèle derrière l’imam quand celui-ci récite à voix haute.","L’objet symbolique (Sitr) posé devant soi."]},
{t:"Les ablutions",p:["8 actes obligatoires : l’intention, le visage, les avant-bras jusqu’aux coudes, les doigts, le passage des mains mouillées sur la tête, les pieds, le frottement, l’enchaînement.","8 actes traditionnels : laver les mains, rincer la bouche, renifler l’eau, nettoyer les oreilles, renouveler l’eau pour cela, expulser l’eau des narines, repasser les mains sur la tête de la nuque au front, respecter l’enchaînement."]},
{t:"Purification majeure et tayammum",p:["Purification majeure, 5 actes obligatoires : l’intention, le frottement, l’enchaînement, la friction des cheveux, l’eau sous les tresses.","4 actes traditionnels : laver les mains, rincer la bouche, renifler l’eau, nettoyer l’oreille.","Tayammum, 8 actes obligatoires : l’intention, un sable ou une pierre purs, l’enchaînement, le premier tapotement des paumes, le visage, les mains jusqu’aux poignets, juste avant le culte, dans le temps de la prière.","3 actes traditionnels : l’ordre, le second tapotement, les avant-bras jusqu’aux coudes.","Il s’applique en cas de maladie aggravée par l’eau ou d’absence d’eau."]},
{t:"Le jeûne",p:["2 actes obligatoires : l’intention de jeûner, et s’abstenir de tout ce qui rompt le jeûne, pour la Face de Dieu.","3 actes traditionnels : hâter la rupture après le coucher du soleil, prendre le dernier repas (Suhûr) le plus tard possible, préserver la langue du bavardage."]},
{t:"L’aumône légale",p:["4 actes obligatoires : l’intention ; l’échéance (une année lunaire d’épargne, ou chaque récolte) ; atteindre le minimum imposable (Nissab) ; ne pas transférer tout le montant à plus de 70 km.","Nissab : 85 g d’or pour une richesse ; 600 kg pour une récolte. Exemple du livre : 2,5 % de 800 € = 20 €.","3 bons usages : l’acquitter délibérément ; la prélever sur la qualité moyenne du bien ; ne pas donner aux yeux des gens, par crainte de l’ostentation."]},
{t:"Le pèlerinage",p:["4 actes obligatoires : l’intention (Ihram), le Tawâf Ifâda autour de la Kaaba, la course entre Çafâ et Marwa, la station à Arafa.","12 actes traditionnels, 4 pour chacun des trois premiers : l’intention (purification majeure, quitter les vêtements cousus, pagne, manteau et sandales, Talbiya).","Tawâf : marcher, baiser la pierre noire, marcher vite aux trois premiers tours, formuler des vœux.","Çafâ et Marwa : baiser à nouveau la pierre noire, monter sur les collines, accélérer à Batnul Masîl, formuler des vœux."]},
{t:"Épilogue : après les ablutions",p:["Celui qui, après ses ablutions, prononce à voix audible la Confession de Foi verra les portes du Paradis s’ouvrir pour lui.","Il aura le choix de la porte ; les docteurs divergent sur le moment de l’ouverture."]}
]},
{n:"Chapitre III – La perfection spirituelle (Ihsân)",f:[
{t:"Définition de l’Ihsân",p:["Adorer Dieu comme si on Le voyait.","Si on ne Le voit pas, Lui nous voit : contemplez-Le en L’adorant.","Observez scrupuleusement la Législation."]},
{t:"Recommandations de Serigne Touba",p:["La science, le scrupule, la reconnaissance, la sincérité dans les actes d’adoration.","La générosité, le silence, la douceur dans la quête du savoir, la longanimité, la probité, la perspicacité.","Persévérer à obéir au Miséricordieux partout où l’on se trouve.","Ne pas fréquenter une personne insensée.","La sincérité en toute chose, l’abandon confiant à Dieu, la modestie, la sobriété en projets.","Augmenter sa politesse, car cette vertu attire la récompense.","Fréquenter surtout le guide éclairé et chercher sans cesse la lumière."]},
{t:"Le guide éclairé : de cinq vices à cinq vertus",p:["De l’ostentation à la sincérité.","De l’orgueil à la modestie et à la longanimité.","De la discorde à l’esprit de concorde sans malice.","Du doute aux certitudes.","De l’amour de ce qui nuit à l’amour de ce qui est bénéfique."]},
{t:"Les interdictions de Serigne Touba",p:["La prolixité (parler trop).","L’excès de sommeil.","Tout ce qui engendre la corruption.","L’ostentation, la fierté et la haine."]},
{t:"Cinq occasions à saisir",p:["Rappel du Prophète, par Serigne Touba : faire de bonnes œuvres…","pendant sa jeunesse, avant la vieillesse ;","pendant sa santé, avant la maladie ;","pendant sa richesse, avant la pauvreté ;","pendant sa disponibilité, avant le manque de temps ;","pendant sa vie, avant la mort.","Empressez-vous aux œuvres pies avant qu’il ne soit trop tard !"]}
]}
];
const BIBLIO = [
  { id: 'taz-cours', kind: 'Cours en fiches', title: 'Tazawudu-C-Cighar · Le Viatique des Adolescents', meta: '3 chapitres · 27 fiches · à lire ou à écouter, idéal sur téléphone · le fichier téléchargé contient les audios', page: 'bibliotheque/tazawudu-cours.html' },
  { id: 'taz-fiches-tel', kind: 'Cours en fiches · PDF', title: 'Tazawudu-C-Cighar · Cours en fiches', meta: '27 fiches · une fiche par page, sans blanc · format téléphone', href: 'documents/tazawudu-fiches-telephone.pdf', file: 'Tazawudu-C-Cighar-Cours-en-fiches-Telephone.pdf' },
  { id: 'taz-synthese', kind: 'Synthèse', title: 'Tazawudu-C-Cighar · Synthèse illustrée', meta: '42 pages · format téléphone · Commission scientifique · Mars 2021', href: 'documents/tazawudu-synthese-telephone.pdf', file: 'Synthese-Tazawudu-C-Cighar-Telephone.pdf' }
];
const ASSOC_DOCS = [
  { kind: 'Statuts', title: 'Statuts de l\u2019Association culturelle Fawaa Idou Darayni', meta: 'Loi 1901 · 18 articles · fait à Angers le 01/12/2024 · affiliée à Miftahoul Khayri · 3 pages', href: 'documents/statuts-2024.pdf', file: 'Statuts-Fawaa-Idou-Darayni-2024.pdf', sign: {"place": "Fait à Angers, le 01/12/2024 · signés par le Président et la Secrétaire générale", "role": "Le Président · La Secrétaire générale", "name": "Bamba Ndiaye · Adji Fatou Mbaye"}, body: [{"title": "Préambule", "items": [{"t": "p", "x": "Statuts proposés aux associations déclarées par application de la loi du 1er juillet 1901 et du décret du 16 août 1901."}]}, {"title": "Article 1 – Nom", "items": [{"t": "p", "x": "Il est fondé entre les adhérents aux présents statuts une association régie par la loi du 1er juillet 1901 et le décret du 16 août 1901, ayant pour titre : Association culturelle FAWAA IDOU DARAYNI."}]}, {"title": "Article 2 – But, objet", "items": [{"t": "p", "x": "Cette association a pour objet : lecture d’œuvres poétiques."}]}, {"title": "Article 3 – Siège social", "items": [{"t": "p", "x": "Le siège social est fixé aux Ponts-de-Cé (49130), chez Alioune SENE (adresse complète sur le document original)."}, {"t": "p", "x": "Il pourra être transféré par simple décision du conseil d’administration."}]}, {"title": "Article 4 – Durée", "items": [{"t": "p", "x": "La durée de l’association est illimitée."}]}, {"title": "Article 5 – Composition", "items": [{"t": "p", "x": "L’association se compose de :"}, {"t": "li", "x": "a) Membres d’honneur"}, {"t": "li", "x": "b) Membres bienfaiteurs"}, {"t": "li", "x": "c) Membres actifs ou adhérents"}]}, {"title": "Article 6 – Admission", "items": [{"t": "p", "x": "L’association est ouverte à tous, sans condition ni distinction."}, {"t": "p", "x": "« Pour faire partie de l’association, il faut être agréé par le conseil d’administration, qui statue, lors de chacune de ses réunions, sur les demandes d’admission présentées. »"}]}, {"title": "Article 7 – Membres, cotisations", "items": [{"t": "p", "x": "L’association se compose de trois catégories de membres : les membres actifs, les membres d’honneur et les membres bienfaiteurs."}, {"t": "kv", "k": "Membres actifs", "v": "Individus qui participent régulièrement aux activités de l’association et contribuent de manière significative à l’atteinte de ses objectifs. Ils s’acquittent d’une cotisation annuelle."}, {"t": "kv", "k": "Membres d’honneur", "v": "Titre attribué aux personnes ayant rendu des services exceptionnels à l’association. Elles sont exemptées de cotisation."}, {"t": "kv", "k": "Membres bienfaiteurs", "v": "Personnes qui versent une cotisation annuelle sans pour autant s’engager activement dans les activités de l’association."}]}, {"title": "Article 8 – Radiations", "items": [{"t": "p", "x": "La qualité de membre se perd par :"}, {"t": "li", "x": "a) La démission ;"}, {"t": "li", "x": "b) Le décès ;"}, {"t": "li", "x": "c) La radiation prononcée par le conseil d’administration pour non-paiement de la cotisation ou pour motif grave, l’intéressé ayant été invité à fournir des explications devant le bureau et/ou par écrit."}]}, {"title": "Article 9 – Affiliation", "items": [{"t": "p", "x": "La présente association est affiliée à MIFTAHOUL KHAYRI et se conforme aux statuts et au règlement intérieur de cette fédération (nom, logo, etc.)."}, {"t": "p", "x": "Elle peut par ailleurs adhérer à d’autres associations, unions ou regroupements par décision du conseil d’administration."}]}, {"title": "Article 10 – Ressources", "items": [{"t": "p", "x": "Les ressources de l’association comprennent :"}, {"t": "li", "x": "1° Le montant des droits d’entrée et des cotisations ;"}, {"t": "li", "x": "2° Les subventions de l’État, des départements et des communes ;"}, {"t": "li", "x": "3° Le produit des fêtes et manifestations, des intérêts et redevances des biens et valeurs qu’elle pourrait posséder ainsi que des rétributions pour services rendus ;"}, {"t": "li", "x": "4° Toutes les ressources autorisées par les lois et règlements en vigueur."}]}, {"title": "Article 11 – Assemblée générale ordinaire", "items": [{"t": "p", "x": "L’assemblée générale ordinaire comprend tous les membres de l’association à quelque titre qu’ils soient. Elle se réunit chaque année au mois d’octobre."}, {"t": "p", "x": "Quinze jours au moins avant la date fixée, les membres de l’association sont convoqués par les soins du secrétaire. L’ordre du jour figure sur les convocations."}, {"t": "p", "x": "Le président, assisté des membres du conseil, préside l’assemblée et expose la situation morale ou l’activité de l’association."}, {"t": "p", "x": "Le trésorier rend compte de sa gestion et soumet les comptes annuels (bilan, compte de résultat et annexe) à l’approbation de l’assemblée."}, {"t": "p", "x": "L’assemblée générale fixe le montant des cotisations annuelles et du droit d’entrée à verser par les différentes catégories de membres."}, {"t": "p", "x": "Ne peuvent être abordés que les points inscrits à l’ordre du jour."}, {"t": "p", "x": "Les décisions sont prises à la majorité des voix des membres présents ou représentés. Il est procédé, après épuisement de l’ordre du jour, au renouvellement des membres sortants du conseil."}, {"t": "p", "x": "Toutes les délibérations sont prises à main levée, excepté l’élection des membres du conseil. Les décisions des assemblées générales s’imposent à tous les membres, y compris absents ou représentés."}]}, {"title": "Article 12 – Assemblée générale extraordinaire", "items": [{"t": "p", "x": "Si besoin est, ou sur la demande de la moitié plus un des membres inscrits, le président peut convoquer une assemblée générale extraordinaire, suivant les modalités prévues aux présents statuts et uniquement pour modification des statuts ou la dissolution ou pour des actes portant sur des immeubles."}, {"t": "p", "x": "Les modalités de convocation sont les mêmes que pour l’assemblée générale ordinaire."}, {"t": "p", "x": "Les délibérations sont prises à la majorité des membres présents."}]}, {"title": "Article 13 – Conseil d’administration", "items": [{"t": "p", "x": "L’association est dirigée par un conseil de 4 membres, élus pour 2 années par l’assemblée générale. Les membres sont rééligibles. Le conseil étant renouvelé chaque année par moitié, la première année, les membres sortants sont désignés par tirage au sort."}, {"t": "p", "x": "En cas de vacances, le conseil pourvoit provisoirement au remplacement de ses membres. Il est procédé à leur remplacement définitif par la plus prochaine assemblée générale. Les pouvoirs des membres ainsi élus prennent fin à l’expiration du mandat des membres remplacés."}, {"t": "p", "x": "Le conseil d’administration se réunit au moins une fois tous les six mois, sur convocation du président, ou à la demande du quart de ses membres."}, {"t": "p", "x": "Les décisions sont prises à la majorité des voix ; en cas de partage, la voix du président est prépondérante."}, {"t": "p", "x": "Tout membre du conseil qui, sans excuse, n’aura pas assisté à trois réunions consécutives sera considéré comme démissionnaire."}]}, {"title": "Article 14 – Le bureau", "items": [{"t": "p", "x": "Le conseil d’administration élit parmi ses membres un bureau composé de :"}, {"t": "li", "x": "1) Un président ;"}, {"t": "li", "x": "2) Un vice-président ;"}, {"t": "li", "x": "3) Une secrétaire ;"}, {"t": "li", "x": "4) Un trésorier."}, {"t": "p", "x": "Les membres sortants sont rééligibles."}]}, {"title": "Article 15 – Indemnités", "items": [{"t": "p", "x": "Toutes les fonctions, y compris celles des membres du conseil d’administration et du bureau, sont gratuites et bénévoles. Seuls les frais occasionnés par l’accomplissement de leur mandat sont remboursés sur justificatifs. Le rapport financier présenté à l’assemblée générale ordinaire présente, par bénéficiaire, les remboursements de frais de mission, de déplacement ou de représentation."}]}, {"title": "Article 16 – Règlement intérieur", "items": [{"t": "p", "x": "Un règlement intérieur peut être établi par le conseil d’administration, qui le fait alors approuver par l’assemblée générale."}, {"t": "p", "x": "Ce règlement éventuel est destiné à fixer les divers points non prévus par les présents statuts, notamment ceux qui ont trait à l’administration interne de l’association."}]}, {"title": "Article 17 – Dissolution", "items": [{"t": "p", "x": "En cas de dissolution prononcée selon les modalités prévues à l’article 12, un ou plusieurs liquidateurs sont nommés, et l’actif net, s’il y a lieu, est dévolu à un organisme ayant un but non lucratif conformément aux décisions de l’assemblée générale extraordinaire qui statue sur la dissolution. L’actif net ne peut être dévolu à un membre de l’association, même partiellement, sauf reprise d’un apport."}]}, {"title": "Article 18 – Libéralités", "items": [{"t": "p", "x": "Le rapport et les comptes annuels, tels que définis à l’article 11 (y compris ceux des comités locaux), sont adressés chaque année au Préfet du département."}, {"t": "p", "x": "L’association s’engage à présenter ses registres et pièces de comptabilité sur toute réquisition des autorités administratives en ce qui concerne l’emploi des libéralités qu’elle serait autorisée à recevoir, à laisser visiter ses établissements par les représentants de ces autorités compétents et à leur rendre compte du fonctionnement desdits établissements."}]}] },
  { kind: 'Préfecture', title: 'Récépissé de déclaration de modification (RNA W491001233)', meta: 'Préfecture du Maine-et-Loire · 02 mai 2025 · dirigeants et siège · document officiel', href: 'documents/recepisse-prefecture-2025.pdf', file: 'Recepisse-prefecture-W491001233-2025.pdf', sign: {"place": "Angers, le 02 mai 2025", "role": "Pour le préfet et par délégation", "name": "Gwénaëlle MESSAGER"}, body: [{"title": "Récépissé de déclaration de modification", "items": [{"t": "kv", "k": "Délivré par", "v": "Préfecture du Maine-et-Loire – Bureau de la réglementation et des élections"}, {"t": "kv", "k": "Association", "v": "ASSOCIATION CULTURELLE FAWAA IDOU DARAYNI"}, {"t": "kv", "k": "N° RNA (à rappeler dans toute correspondance)", "v": "W491001233"}, {"t": "kv", "k": "Ancienne référence", "v": "0491016384"}, {"t": "kv", "k": "Date de la déclaration", "v": "02 mai 2025"}, {"t": "kv", "k": "Décision(s) prise(s) le", "v": "24 novembre 2024"}, {"t": "kv", "k": "Changements déclarés", "v": "Dirigeants, siège"}]}, {"title": "Contenu", "items": [{"t": "p", "x": "Vu la loi du 1er juillet 1901 relative au contrat d’association et le décret du 16 août 1901, le Préfet de Maine-et-Loire donne récépissé d’une déclaration en date du 02 mai 2025 faisant connaître les changements suivants : dirigeants, siège."}, {"t": "p", "x": "Le nouveau siège social est situé à Les Ponts-de-Cé (49130) — adresse complète sur le document officiel."}, {"t": "h", "x": "Pièces fournies"}, {"t": "li", "x": "Liste des dirigeants"}, {"t": "li", "x": "Procès-verbal"}, {"t": "li", "x": "Statuts"}]}] },
  { kind: 'RIB', title: 'Relevé d\u2019identité bancaire du Dahira', meta: 'Compte LCL au nom de FAWAA IDOU DARAYNI · IBAN FR98 3000 2051 3700 0011 7168 B41', href: 'documents/rib-dahira.pdf', file: 'RIB-Dahira-Fawaa-Idou-Darayni.pdf', sign: {"place": "Relevé d’identité bancaire officiel (LCL)", "role": "Trésorier", "name": "Alioune SENE"}, body: [{"title": "Coordonnées bancaires du Dahira", "items": [{"t": "kv", "k": "Titulaire du compte", "v": "FAWAA IDOU DARAYNI"}, {"t": "kv", "k": "Banque", "v": "LCL – Crédit Lyonnais"}, {"t": "kv", "k": "Domiciliation", "v": "EP MAINE LOIRE (03111), Angers"}, {"t": "kv", "k": "IBAN", "v": "FR98 3000 2051 3700 0011 7168 B41"}, {"t": "kv", "k": "BIC", "v": "CRLYFRPP"}]}, {"title": "RIB", "items": [{"t": "kv", "k": "Code banque", "v": "30002"}, {"t": "kv", "k": "Code guichet (indicatif)", "v": "05137"}, {"t": "kv", "k": "N° de compte", "v": "0000117168B"}, {"t": "kv", "k": "Clé RIB", "v": "41"}, {"t": "p", "x": "Pour vos cotisations par virement, indiquez votre matricule FID et la caisse (ex. MENSUALITE NOVEMBRE, MAGAL, KST) dans le libellé."}]}] },
  { kind: 'Procès-verbal', title: 'Procès-verbal de l\u2019Assemblée Générale 2025', meta: 'Séances des 19 et 26 octobre 2025 · rédigé à Angers le 27 octobre 2025 · 3 pages', href: 'documents/pv-ag-2025.pdf', file: 'PV-AG-2025-Dahira-Fawaa-Idou-Darayni.pdf', sign: {"place": "Fait à Angers, le 27 octobre 2025", "role": "Le Secrétaire Général", "name": "Adji Fatou Mbaye"}, body: [{"title": "Informations de la réunion", "items": [{"t": "kv", "k": "1re séance", "v": "19 octobre 2025, à Ponts-de-Cé"}, {"t": "kv", "k": "2e séance", "v": "26 octobre 2025, à Champtocé-sur-Loire"}, {"t": "kv", "k": "Lieu de rédaction", "v": "Angers"}, {"t": "kv", "k": "Date de rédaction", "v": "27 octobre 2025"}]}, {"title": "1. Ouverture de la séance", "items": [{"t": "p", "x": "L’Assemblée Générale de l’association Fawaa Idou Darayni s’est tenue en deux sessions distinctes :"}, {"t": "li", "x": "Le 19 octobre 2025, au domicile de Alioune Sene, à Ponts-de-Cé."}, {"t": "li", "x": "Le 26 octobre 2025, au domicile de Elhadji Fall, à Champtocé-sur-Loire, où les travaux ont été finalisés."}, {"t": "p", "x": "La rencontre a enregistré une forte participation, traduisant l’engagement et l’attachement des membres et sympathisants envers l’association."}]}, {"title": "2. Adoption de l’ordre du jour", "items": [{"t": "p", "x": "L’ordre du jour a été adopté à l’unanimité. Il comprenait les points suivants :"}, {"t": "li", "x": "1. Bilan des activités pour l'exercice 2024–2025"}, {"t": "li", "x": "2. Renouvellement du bureau"}, {"t": "li", "x": "3. Présentation des projets à venir"}, {"t": "li", "x": "4. Renforcement des liens fraternels et culturels"}]}, {"title": "3. Bilan des activités 2024–2025", "items": [{"t": "p", "x": "Le bureau sortant, représenté par le président Bamba Ndiaye et les présidents de commission, a présenté le rapport d’activités et financier."}, {"t": "p", "x": "Les réalisations, les difficultés rencontrées et les perspectives d'avenir ont été discutées et validées par l’Assemblée."}]}, {"title": "4. Renouvellement du Bureau", "items": [{"t": "p", "x": "Conformément aux statuts de l’association Fawaa Idou Darayni, le bureau a été renouvelé de manière fraternelle."}, {"t": "h", "x": "Composition du nouveau bureau"}, {"t": "kv", "k": "Président", "v": "Bamba Ndiaye"}, {"t": "kv", "k": "1er Vice-président", "v": "Oumar Kane"}, {"t": "kv", "k": "2ème Vice-président", "v": "Fadel Diop"}, {"t": "kv", "k": "Secrétaire Général", "v": "Adji Fatou Mbaye"}, {"t": "kv", "k": "Secrétaire Général adjoint", "v": "Mor Talla Dieng"}, {"t": "kv", "k": "Trésorier / Chargé des finances", "v": "Alioune Sene"}, {"t": "kv", "k": "Trésorier adjoint", "v": "Momar Lô"}, {"t": "kv", "k": "Chargé de la Caisse de solidarité sociale", "v": "Elhadji Nd. Fall"}, {"t": "kv", "k": "Adjointe de la caisse de solidarité", "v": "Rokhaya Cissé"}, {"t": "h", "x": "Commission Communication"}, {"t": "kv", "k": "Responsable", "v": "Mor Talla Dieng"}, {"t": "kv", "k": "Adjoint", "v": "Serigne Saliou Khadim Thiam"}, {"t": "h", "x": "Commission Organisation – Restauration – Logistique – Transport"}, {"t": "kv", "k": "Organisation", "v": "Magaye Ndir"}, {"t": "kv", "k": "Restauration", "v": "Omar Tall"}, {"t": "kv", "k": "Logistique", "v": "Moustapha Ndir"}, {"t": "kv", "k": "Transport", "v": "Mamadou Diallo et Serigne Tacko Ndiaye"}, {"t": "h", "x": "Commission Scientifique"}, {"t": "kv", "k": "Responsable", "v": "Souhaibou Mbacké"}, {"t": "kv", "k": "Membres", "v": "Ndeye Daba Sock, Momar Lô, Moustapha Thiam"}, {"t": "h", "x": "Coordination Spécifique"}, {"t": "kv", "k": "Kurel gui", "v": "Mamadou Diallo"}, {"t": "kv", "k": "Kaamil bi", "v": "Fadel Diop"}, {"t": "h", "x": "Commission Accueil et Sociale"}, {"t": "kv", "k": "Responsable", "v": "Fadel Diop"}, {"t": "kv", "k": "Adjoint", "v": "Serigne Saliou Khadim Thiam"}]}, {"title": "5. Présentation des projets à venir", "items": [{"t": "p", "x": "L’Assemblée a étudié plusieurs projets visant à renforcer les activités sociales et culturelles de l’association Fawaa Idou Darayni."}, {"t": "p", "x": "Pour structurer ces initiatives, une Cellule Projets a été créée, avec les missions suivantes :"}, {"t": "li", "x": "Développement et gestion de projets à moyen et long terme ;"}, {"t": "li", "x": "Recherche et acquisition d’une salle dédiée à l’association ;"}, {"t": "li", "x": "Développement des relations extérieures et des partenariats ;"}, {"t": "li", "x": "Mobilisation et gestion du financement des activités ;"}, {"t": "li", "x": "Accompagnement pédagogique et professionnel des membres."}, {"t": "p", "x": "La cellule est composée du COPIL (Comité de Pilotage) et des membres de la Commission Organisation – Restauration – Logistique."}]}, {"title": "6. Clôture de la séance", "items": [{"t": "p", "x": "La séance s’est clôturée dans la fraternité, la cohésion, en conformité avec les valeurs de l’association Fawaa Idou Darayni. Des remerciements ont été formulés pour l’ensemble des participants."}]}] },
  { kind: 'Lettre à la banque', title: 'Lettre d\u2019engagement \u2013 mise à jour des mandataires bancaires', meta: 'Suite à l\u2019AG d\u2019octobre 2025 · à signer par le Président · 1 page', href: 'documents/lettre-engagement-mandataires.pdf', file: 'Lettre-engagement-mandataires-Dahira.pdf', sign: {"place": "Association Fawaa Idou Darayni,", "role": "Le Président", "name": "Bamba Ndiaye"}, body: [{"title": "Expéditeur", "items": [{"t": "p", "x": "Association Fawaa Idou Darayni (l’adresse du siège figure sur le PDF)"}, {"t": "kv", "k": "Objet", "v": "Renouvellement du Bureau et mise à jour des mandataires bancaires"}]}, {"title": "Madame, Monsieur le Conseiller,", "items": [{"t": "p", "x": "Nous avons l'honneur de vous informer, suite à la tenue de notre Assemblée Générale (AG) en deux sessions, les 19 et 26 octobre 2025, du renouvellement de notre Bureau conformément aux statuts de l’association Fawaa Idou Darayni."}, {"t": "p", "x": "Afin de garantir la continuité et la bonne gestion des affaires financières de notre association, nous vous prions de bien vouloir procéder à la mise à jour des mandataires autorisés à effectuer des opérations sur notre compte bancaire."}, {"t": "p", "x": "Les membres du nouveau Bureau désignés à l’issue de cette AG, et habilités à gérer les transactions bancaires (dépôts, retraits, émission de chèques, virements, etc.), sont les suivants :"}, {"t": "kv", "k": "Bamba Ndiaye (Président)", "v": "Signature unique"}, {"t": "kv", "k": "Alioune SENE (Trésorier / chargé des finances)", "v": "Signature unique"}, {"t": "kv", "k": "Adji Fatou Mbaye (Secrétaire Générale)", "v": "Signature secondaire"}, {"t": "p", "x": "Vous trouverez ci-joint, pour votre bonne information et pour formalisation :"}, {"t": "li", "x": "Une copie certifiée conforme du Procès-Verbal de notre Assemblée Générale du 19 et 26 octobre 2025."}, {"t": "p", "x": "Nous restons à votre entière disposition pour vous fournir tout document supplémentaire nécessaire à l’enregistrement de ces changements."}, {"t": "p", "x": "Dans l'attente de votre retour, nous vous prions d'agréer, Madame, Monsieur le Conseiller, l'expression de nos salutations distinguées."}]}] }
];
const KNOWN_PHONES = { 'Bamba|NDIAYE': '06 73 47 78 55', 'Mor Talla|DIENG': '07 53 11 39 14', 'Alioune|SENE': '06 51 59 40 35' };
// Formule d'adresse : « Serigne » devant le prénom des hommes (les prénoms féminins commencent souvent déjà par Sokhna / Adji).
const FEMALE_FIRST = /^(sokhna|soxna|adji|adja|mame diarra|mame fatou|fatou|fatoumata|awa|aminata|aissatou|khady|khadija|mariama|marieme|ndeye|astou|coumba|rokhaya|bineta|dieynaba|seynabou|maimouna|yacine|penda|binta|oumy|anta|fama|nogaye|daba|ngone|absa|arame|dior|diarra|marie|sophie|nafi|nabou|aida|sala|selbe)\b/i;
const sexOf = (first, sex) => (sex === 'F' || sex === 'M' ? sex : (FEMALE_FIRST.test(String(first || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim()) ? 'F' : 'M'));
const salutOf = (first, sex) => { const f = String(first || '').trim(); if (!f) return f; if (sexOf(f, sex) === 'F' || /^serigne\b/i.test(f)) return f; return 'Serigne ' + f; };
const PROTO_KEY = 'dfidta-apercu-v1';
const PROTO_PERSIST = ['smsUser', 'bureauOk', 'smsDemo', 'migDone', 'members', 'ops', 'expenses', 'events', 'fundTotals', 'nextRec', 'nextDep', 'nextEventId', 'relSent', 'relTemplate', 'autoRemind', 'remindDay', 'remindChannel', 'bankLinked', 'bankSync', 'bankImported', 'biblioAdd', 'biblioHidden', 'fundParts', 'bankSid', 'fundGoals', 'bankApi', 'bankKey', 'bankLastSync', 'bankApiBalance', 'bankApiBalanceDate', 'bankLines', 'bankSeen', 'bankLastImport', 'demo', 'bankAssign', 'bankFund', 'bankInclude', 'year', 'opening', 'outBase', 'archives', 'evSent', 'evTpl', 'lastBackup', 'kw', 'barkOccs', 'transfers', 'cashOpening', 'siege', 'auditLog', 'actingRole'];
const findClaude = () => {
  const ws = [];
  try { ws.push(window); } catch (e) {}
  try { if (window.parent && window.parent !== window) ws.push(window.parent); } catch (e) {}
  try { if (window.top && ws.indexOf(window.top) < 0) ws.push(window.top); } catch (e) {}
  for (const w of ws) { try { const c = w.claude; if (c && typeof c.use === 'function') return c; } catch (e) {} }
  return null;
};
const saveFile = (filename, blob) => {
  const anchor = () => {
    try {
      const url = URL.createObjectURL(blob);
      let opened = null;
      let inFrame = false; try { inFrame = window.self !== window.top; } catch (e) { inFrame = true; }
      if (inFrame && /\.pdf$/i.test(filename)) { try { opened = window.open(url, '_blank'); } catch (e) {} }
      if (!opened) {
        const a = document.createElement('a');
        a.href = url; a.download = filename; a.rel = 'noopener';
        document.body.appendChild(a); a.click(); a.remove();
      }
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    } catch (e) {}
  };
  let framed = false;
  try { framed = window.self !== window.top; } catch (e) { framed = true; }
  const blockedMsg = () => setTimeout(() => { try { if (window.__dfNotify) window.__dfNotify('Aperçu Claude : le navigateur bloque les téléchargements ici. Le fichier « ' + filename + ' » se télécharge normalement sur le site de la plateforme.'); } catch (e) {} }, 60);
  try {
    const c = findClaude();
    if (!c && framed) { anchor(); blockedMsg(); return Promise.resolve(); }
    if (c) {
      return c.use('downloads').then(ns => {
        if (!ns) { anchor(); if (framed) blockedMsg(); return; }
        return ns.save({ filename, data: blob }).catch(e => { const code = e && e.code; if (code === 'declined' || code === 'rate_limited') return; anchor(); });
      }).catch(anchor);
    }
  } catch (e) {}
  anchor();
  return Promise.resolve();
};

class Component extends DCLogic {
  constructor(props) {
    super(props);
    try { window.__dfNotify = m => this.notify(m); } catch (e) {}
    const today = new Date().toISOString().slice(0, 10);
    const mk = (id, first, last, phone, iban, mens, magal, kst, jay, late) => ({ id, first, last, phone, iban, mens, magal, kst, jay, bark: 0, late });
    this.today = today;
    this.state = {
      tab: 'accueil',
      coursCh: 0, coursOn: null, migDone: [], smsLogin: false, smsUser: null, bureauOk: false, smsDemo: false, smsStep: 'id', smsFirst: '', smsLast: '', smsPhone: '', smsCode: '', smsErr: '', smsInfo: '', smsBusy: false, bureauOpen: false, bureauKey: '', bureauWho: 'admin', smsExpect: '', pdfPages: [], pdfMsg: '', pdfTitle: '', pdfHref: '', pdfFile: '', libOnly: (() => { try { return /[?&]bibliotheque\b/.test(window.location.search); } catch (e) { return false; } })(), biblioAdd: [], biblioHidden: [], bForm: null, bConfirm: null, bBusy: false,
      syncOn: false, syncNeedCode: false, syncStatus: '', syncHasAdmin: false, syncBusy: false, codeDraft: '', codeErr: '', adminKeyDraft: '',
      members: [
        mk(1, 'Serigne', 'Mbacké', '06 12 34 56 78', 'FR76 3000 2000 0901', 240, 50, 30, 20, false),
        mk(2, 'Mame Diarra', 'Bousso', '06 98 76 54 32', 'FR76 3000 2000 0902', 200, 90, 25, 25, false),
        mk(3, 'Cheikh', 'Ibrahima', '07 11 22 33 44', 'FR76 3000 2000 0903', 220, 0, 30, 20, true),
        mk(4, 'Amsatou', 'Diallo', '06 55 44 33 22', 'FR76 3000 2000 0904', 160, 30, 20, 10, true),
        mk(5, 'Ousmane', 'Sow', '07 88 99 00 11', 'FR76 3000 2000 0905', 240, 50, 60, 20, false),
        mk(6, 'Sokhna', 'Lo', '06 44 33 22 11', 'FR76 3000 2000 0906', 180, 20, 10, 10, true),
        mk(7, 'Modou', 'Fall', '07 33 22 11 00', 'FR76 3000 2000 0907', 240, 50, 30, 20, false),
        mk(8, 'Fatou', 'Ndiaye', '06 22 11 00 99', 'FR76 3000 2000 0908', 220, 45, 25, 30, false),
        mk(9, 'Ababacar', 'Sadikh', '06 01 02 03 04', 'FR76 3000 2000 0909', 240, 50, 30, 20, false),
        mk(10, 'Aminata', 'Cissé', '07 05 06 07 08', 'FR76 3000 2000 0910', 200, 30, 15, 10, true)
      ],
      ops: [
        { n: 412, date: '2026-10-31', memberId: 1, name: 'Serigne Mbacké', fund: 'mens', mode: 'Virement', amount: 20, note: 'Cotisation octobre' },
        { n: 411, date: '2026-10-30', memberId: 2, name: 'Mame Diarra Bousso', fund: 'magal', mode: 'Wero', amount: 50, note: 'Préparation du Magal' },
        { n: 410, date: '2026-10-29', memberId: 5, name: 'Ousmane Sow', fund: 'kst', mode: 'Espèces', amount: 30, note: '' },
        { n: 409, date: '2026-10-28', memberId: 8, name: 'Fatou Ndiaye', fund: 'jay', mode: 'Orange Money', amount: 15, note: 'Entraide' },
        { n: 408, date: '2026-10-28', memberId: 7, name: 'Modou Fall', fund: 'mens', mode: 'Chèque', amount: 20, note: '' }
      ],
      expenses: [
        { n: 87, date: '2026-10-30', fund: 'bark', type: 'Location de salle', who: '', mode: 'Virement', amount: 180, event: 'Barkelou', note: 'Location de la salle pour la soirée' },
        { n: 86, date: '2026-10-20', fund: 'magal', type: 'Denrées / repas', who: 'Comité logistique', mode: 'Virement', amount: 300, note: 'Achat de denrées' },
        { n: 85, date: '2026-10-12', fund: 'jay', type: 'Aide sociale', who: 'Famille d’un membre', mode: 'Espèces', amount: 150, note: 'Soutien' },
        { n: 84, date: '2026-09-15', fund: 'kst', type: 'Travaux', who: 'Quincaillerie', mode: 'Virement', amount: 240, note: 'Petits travaux du local' }
      ],
      fundTotals: { mens: 9840, magal: 5850, kst: 2310, jay: 1120 },
      nextRec: 413, nextDep: 88, year: 2026, opening: 5320, outBase: 3000, archives: [],
      relTemplate: null, relSent: {}, relKind: 'mens', relTplKst: null, relSentKst: {}, autoRemind: true, remindDay: '5', remindChannel: 'SMS',
      events: (() => {
        const nd = new Date(today + 'T12:00:00');
        nd.setDate(nd.getDate() + (((6 - nd.getDay()) + 7) % 7 || 7));
        const sat = nd.toISOString().slice(0, 10);
        return [
          { id: 2, startYear: 2026, kind: 'cloture', title: 'Saas Keur Serigne Touba', indivSal: 250, indivEtu: 150, goal: 0, date: '2027-01-31', time: '', place: '', fund: 'kst', desc: 'Salarié 250 € · Étudiant 150 €. Chaque membre est invité à apporter sa contribution.', notified: null, short: 'KST', remindMonths: 3, remindEve: true, poster: 'affiches/saas-kst-2027.jpg' },
          { id: 4, startYear: 2026, kind: 'event', title: 'Grand Magal de Touba', hijri: '18 Safar 1449 · date estimée, à confirmer', date: '2027-07-23', time: '', place: 'Touba', fund: 'magal', desc: 'Date estimée (18 Safar 1449), à confirmer selon l’annonce officielle.', notified: null, short: 'Magal', remindMonths: 3, remindEve: true }
        ];
      })(),
      nextEventId: 14, evShowAll: false,
      evId: null, evKind: 'event', evTitle: '', evDate: '', evTime: '', evPlace: '', evFund: '', evDesc: '', evNotify: false, evChannel: 'SMS', evReminder: true, evRemindMonths: '3', evShort: '', evError: '', evSent: {}, evTpl: null,
      kw: { fund: {}, type: {} }, kwDraft: {}, txFundTouched: false, eCatTouched: false, eTypeTouched: false, txKwHint: '', eKwHint: '',
      txEdit: null, txConfirm: false, eEdit: null, eConfirm: false, lastBackup: null,
      aJoin: '0', user: { role: 'tresorier', memberId: null }, loginPhone: '', loginCode: '', loginStep: 'phone', loginError: '',
      search: '', status: 'all', page: 0, depType: 'all', eType: 'Autre', eEvent: '', opFrom: '', opTo: '', depFund: 'all', depFrom: '', depTo: '', depSearch: '', opSearch: '', opFund: 'all', opMode: 'all',
      modal: null, toast: '',
      demo: true, resetStep: 0, actingRole: 'admin', auditLog: [], auFilterWho: 'all', auFilterType: 'all', auSearch: '', auAll: false,
      siege: 'chez Alioune SENE, 9 bis square de Lamartine, 49130 Les Ponts-de-Cé', siegeDraft: null,
      transfers: [], cashOpening: 250, tfKind: 'depot', tfAmount: '', tfDate: '', tfNote: '', tfError: '', cashOpenDraft: '',
      jtFrom: '', jtTo: '', jtAll: false, repFrom: '', repTo: '', txOcc: 'Barkelou', eOcc: 'Barkelou', txOccTouched: false, eOccTouched: false, barkOccs: [], occDraft: '', txMember: '1', txAmount: '', txFund: 'mens', txMode: 'Virement', txDate: today, txNote: '', txError: '',
      aFirst: '', aLast: '', aPhone: '', aIban: '', aError: '', aAlias: '', aStudent: 'non', aSex: 'M', aEditId: null,
      eCat: 'autres', eAmount: '', eWho: '', eMode: 'Virement', eDate: today, eNote: '', eError: '',
      bankStep: null, bankLinked: false, bankSync: '', bankConsent: false, bankError: '', bankImported: false, bankAssign: {},
      bankFund: {},
      bankInclude: {},
      bankLines: [], bankSeen: {}, bankLastImport: ''
    };
    const firsts = ['Abdou', 'Aliou', 'Assane', 'Babacar', 'Bineta', 'Coumba', 'Daouda', 'Fallou', 'Khady', 'Mor', 'Ndeye', 'Pape', 'Rokhaya', 'Saliou', 'Seynabou', 'Thierno', 'Yacine', 'Moustapha', 'Astou', 'Ibrahima', 'Mariama', 'Lamine'];
    const lasts = ['Diop', 'Ndiaye', 'Sarr', 'Gueye', 'Faye', 'Mbaye', 'Seck', 'Thiam', 'Kane', 'Diouf', 'Ba', 'Niang', 'Sy', 'Wade', 'Dieng', 'Touré'];
    for (let i = 11; i <= 37; i++) {
      const late = i % 11 === 0;
      const phone = ''; // numéros réels saisis dans la fiche (pas de numéro d'exemple)
      this.state.members.push(mk(i, firsts[i % firsts.length], lasts[Math.floor(i / firsts.length) % lasts.length], phone, 'FR76 3000 2000 ' + (900 + i), (late ? 140 : 180) + (i % 4) * 20, i % 3 === 0 ? 0 : 20 + (i % 5) * 10, 10 + (i % 4) * 10, (i % 6) * 5, late));
    }
    let curM0 = 10;
    try { curM0 = new Date(today + 'T12:00:00').getMonth(); } catch (e) {}
    this.state.members = this.state.members.map(m => {
      const joinMonth = m.id % 9 === 0 ? 2 + (m.id % 8) : 0;
      const expected = Math.max(0, 10 * (curM0 - joinMonth + 1));
      const annual = 10 * (12 - joinMonth);
      const mens = m.late ? Math.max(0, expected - 10 * (1 + (m.id % 2))) : (m.id % 4 === 0 ? annual : expected);
      return Object.assign({}, m, { joinMonth, joinYear: joinMonth ? 2026 : 2019, arrears: 0, mens, bark: (m.id % 5) * 5 });
    });
    // Les 37 adhérents actuels du Dahira (fichier de suivi 2026) : noms réels, montants d'exemple.
    const REAL = [["Bamba", "Ndiaye", false, true, ""], ["Khadim", "Diop", false, true, ""], ["Moustapha", "Niang", false, true, "Niang Demba"], ["Mor Talla", "Dieng", false, true, ""], ["Mamadou", "Diallo", false, true, ""], ["Sonhibou", "Mbacké", true, true, ""], ["Magaye", "Ndir", false, true, ""], ["Moustapha", "Ndir", false, true, ""], ["Alioune", "Sene", false, true, ""], ["Malick", "Seck", false, false, ""], ["Mame Mor", "Mbaye", false, true, ""], ["Assane", "Niang", false, true, ""], ["Bilal", "Fall", false, true, ""], ["Oumar", "Tall", false, true, ""], ["Oumar", "Kane", false, true, ""], ["Ndiogou", "Thiam", false, true, ""], ["Madicke", "Dioum", true, true, ""], ["Mame Mor", "Fall", false, true, ""], ["Momar", "Lo", true, true, ""], ["Fadel", "Diop", false, false, ""], ["Saliou", "Thiam", false, true, ""], ["Cheikh Awa", "Fall", false, true, ""], ["Sokhna Fatou", "Coulibaly", false, true, ""], ["Ibrahima", "Sylla", false, true, ""], ["Ibrahima", "Dia", true, true, ""], ["Sokhna Adji Fatou", "Mbaye", true, true, ""], ["Mbaye Diodio", "Mbaye", false, false, ""], ["Modou", "Djigueul", false, true, ""], ["Sokhna", "Gueye", true, true, ""], ["Sokhna Mame Diarra", "Niang", true, true, ""], ["Moussa", "Niang", false, true, ""], ["Magatte", "Diop", false, true, ""], ["Abdoulahat", "Cissé", false, true, ""], ["Sokhna Macoumba", "Mbaye", true, true, ""], ["Sokhna Diakhou", "Thiam", true, true, ""], ["Abdourahmane", "Fall", true, true, ""], ["El Hadji", "Fall", false, true, ""]];
    this.state.members = this.state.members.map(m => {
      const r = REAL[m.id - 1];
      return r ? Object.assign({}, m, { first: r[0], last: r[1].toUpperCase(), student: r[2], dahiraMember: r[3], alias: r[4] }) : m;
    });
    this.state.ops = this.state.ops.map(o => { const m = this.state.members.find(x => x.id === o.memberId); return m ? Object.assign({}, o, { name: m.first + ' ' + m.last }) : o; });
    const sum = k => this.state.members.reduce((a, m) => a + m[k], 0);
    this.state.fundTotals = { mens: sum('mens'), magal: sum('magal'), kst: sum('kst'), jay: sum('jay'), bark: sum('bark') };
    // Aperçu Claude : garder les saisies (adhérents ajoutés, encaissements…) d'une ouverture à l'autre.
    // Sur le site de production, c'est app.js qui s'en charge (window.Vue présent).
    this._protoStore = (typeof window !== 'undefined' && !window.Vue);
    if (this._protoStore) {
      try {
        const saved = JSON.parse(window.localStorage.getItem(PROTO_KEY) || 'null');
        if (saved) PROTO_PERSIST.forEach(k => { if (k in saved) this.state[k] = saved[k]; });
      } catch (e) {}
    }
    try {
      const q = new URLSearchParams(window.location.search).get('banque');
      if (q) {
        const m = { ok: 'Compte LCL relié à la plateforme. Vous pouvez maintenant synchroniser les opérations.', refus: 'Autorisation LCL annulée : le compte n’a pas été relié.', expire: 'Le délai de connexion a expiré : recommencez « Relier le compte LCL ».' }[q];
        if (m) setTimeout(() => { this.notify(m); if (q === 'ok') this.audit('Banque LCL', 'Compte LCL relié à la plateforme (connexion directe).'); }, 400);
        try { const hm = /banque-session=([^&]+)/.exec(window.location.hash || ''); if (hm) this.state.bankSid = decodeURIComponent(hm[1]); } catch (e) {}
        try { window.history.replaceState(null, '', window.location.pathname); } catch (e) {}
      }
    } catch (e) {}
    this.loadLogo();
  }

  protoSave() {
    if (!this._protoStore) return;
    clearTimeout(this._ps);
    this._ps = setTimeout(() => {
      try {
        const st = this.state, o = {};
        PROTO_PERSIST.forEach(k => { if (k in st) o[k] = st[k]; });
        const j = JSON.stringify(o);
        if (j !== this._psLast) { window.localStorage.setItem(PROTO_KEY, j); this._psLast = j; }
      } catch (e) {}
    }, 400);
  }

  // Facture jointe à une dépense : les photos sont réduites (1400 px, JPEG) pour rester légères ; les PDF jusqu'à 1,5 Mo.
  attachFacture(f) {
    const isPdf = /pdf/i.test(f.type) || /\.pdf$/i.test(f.name || '');
    const isImg = /^image\//i.test(f.type);
    if (!isPdf && !isImg) { this.setState({ eFileErr: 'Format non pris en charge : choisissez une photo (JPG, PNG…) ou un PDF.' }); return; }
    if (isPdf && f.size > 1.5 * 1024 * 1024) { this.setState({ eFileErr: 'PDF trop lourd (plus de 1,5 Mo). Prenez plutôt une photo de la facture.' }); return; }
    this.setState({ eFileBusy: true, eFileErr: '' });
    const rd = new FileReader();
    rd.onerror = () => this.setState({ eFileBusy: false, eFileErr: 'Impossible de lire ce fichier.' });
    rd.onload = () => {
      const data = String(rd.result || '');
      if (isPdf) { this.setState({ eFileBusy: false, eFile: { name: f.name || 'facture.pdf', type: 'application/pdf', size: f.size, data } }); return; }
      const img = new Image();
      img.onerror = () => this.setState({ eFileBusy: false, eFileErr: 'Image illisible : réessayez avec une autre photo.' });
      img.onload = () => {
        try {
          const max = 1400, k = Math.min(1, max / Math.max(img.width, img.height));
          const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
          const g = c.getContext('2d'); g.fillStyle = '#ffffff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
          const out = c.toDataURL('image/jpeg', 0.72);
          this.setState({ eFileBusy: false, eFile: { name: (f.name || 'facture').replace(/\.[^.]+$/, '') + '.jpg', type: 'image/jpeg', size: Math.round(out.length * 0.75), data: out } });
        } catch (er) { this.setState({ eFileBusy: false, eFile: { name: f.name || 'facture', type: f.type, size: f.size, data } }); }
      };
      img.src = data;
    };
    rd.readAsDataURL(f);
  }

  loadBankLines(out, source) {
    out.sort((a, b) => b.date.localeCompare(a.date));
    const inc = {}; out.forEach(l => { inc[l.id] = true; });
    let when = ''; try { when = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) {}
    this.setState({ modal: 'bank', bankLines: out, bankInclude: inc, bankFund: {}, bankAssign: {}, bankImported: false, bankStep: 'review', bankError: '', bankBusy: false, bankLastImport: source + ', le ' + when });
  }

  // Connexion directe LCL : appel du serveur bancaire du Dahira (Cloudflare Worker + Enable Banking).
  bankApiCall(path) {
    const base = String(this.state.bankApi || '').trim().replace(/\/$/, '');
    return fetch(base + path, { headers: { 'X-Dahira-Key': this.state.bankKey || '', 'X-Bank-Session': this.state.bankSid || '' } }).then(r => r.json().then(j => ({ ok: r.ok, status: r.status, j })));
  }
  bankTest() {
    if (!this.state.bankApi) { this.setState({ bankApiMsg: 'Indiquez d’abord l’adresse du serveur bancaire.' }); return; }
    this.setState({ bankApiMsg: 'Vérification…' });
    this.bankApiCall('/status').then(({ ok, status, j }) => {
      if (status === 401) { this.setState({ bankApiMsg: 'Clé d’accès refusée par le serveur.' }); return; }
      if (!ok) { this.setState({ bankApiMsg: 'Le serveur répond, mais avec une erreur (' + status + ').' }); return; }
      if (!j.connected) { this.setState({ bankApiMsg: j.expired ? 'L’autorisation LCL a expiré : cliquez sur « Relier le compte LCL » pour la renouveler.' : 'Serveur prêt. Le compte LCL n’est pas encore relié : cliquez sur « Relier le compte LCL ».', bankApiOk: false }); return; }
      const until = j.valid_until ? new Date(j.valid_until).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
      this.setState({ bankApiOk: true, bankApiMsg: 'Compte LCL relié' + (j.accounts && j.accounts[0] && j.accounts[0].iban ? ' (' + j.accounts[0].iban + ')' : '') + (until ? ' · autorisation valable jusqu’au ' + until : '') + '.' });
    }).catch(() => this.setState({ bankApiMsg: 'Serveur injoignable : vérifiez l’adresse (elle commence par https://).' }));
  }
  bankSync() {
    const st = this.state;
    const d = st.bankLastSync ? new Date(st.bankLastSync) : new Date(Date.now() - 90 * 86400e3);
    d.setDate(d.getDate() - 7);
    const from = d.toISOString().slice(0, 10);
    this.setState({ bankBusy: true, bankError: '' });
    this.bankApiCall('/transactions?from=' + from).then(({ ok, status, j }) => {
      if (status === 401) { this.setState({ bankBusy: false, bankError: 'Clé d’accès refusée : vérifiez-la dans Réglages du bureau › Connexion bancaire.' }); return; }
      if (status === 409) { this.setState({ bankBusy: false, bankError: 'Le compte LCL n’est pas encore relié : Réglages du bureau › Connexion bancaire › « Relier le compte LCL ».' }); return; }
      if (!ok) { this.setState({ bankBusy: false, bankError: 'La banque n’a pas répondu (' + ((j && j.message) || status) + '). Si l’autorisation a expiré, reliez à nouveau le compte.' }); return; }
      const seen = st.bankSeen || {};
      const out = [];
      (j.transactions || []).forEach((t, i) => {
        if (!t.amount || !t.date) return;
        const key = t.id ? 'EB|' + t.id : t.date + '|' + Number(t.amount).toFixed(2) + '|' + String(t.label + t.ref).replace(/\s+/g, '').toUpperCase().slice(0, 60);
        if (seen[key] || out.some(o => o.key === key)) return;
        out.push({ id: 'S' + i + '-' + Math.abs(Math.round(t.amount * 100)), key, date: t.date, label: t.label || 'Opération', ref: t.ref || t.label || '', amount: t.amount, iban: t.iban || '', who: t.amount < 0 ? t.label : undefined });
      });
      const bal = (j.balances || [])[0];
      this.setState({ bankLastSync: new Date().toISOString().slice(0, 10), bankApiBalance: bal ? bal.amount : null, bankApiBalanceDate: bal ? bal.date : '' });
      if (!out.length) { this.setState({ bankBusy: false, bankError: '', modal: 'bank', bankStep: 'intro' }); this.notify('Compte LCL à jour : aucune nouvelle opération depuis le ' + new Date(from).toLocaleDateString('fr-FR') + '.'); return; }
      this.loadBankLines(out, 'Synchronisation LCL');
    }).catch(() => this.setState({ bankBusy: false, bankError: 'Serveur bancaire injoignable. Vérifiez votre connexion internet, puis réessayez.' }));
  }

  // Import du relevé LCL (CSV) : colonnes détectées automatiquement (date, montant ou débit/crédit, libellé).
  importBankFile(f) {
    const rd = new FileReader();
    rd.onerror = () => this.setState({ bankError: 'Impossible de lire ce fichier.' });
    rd.onload = () => {
      try {
        let txt = '';
        try { txt = new TextDecoder('utf-8', { fatal: true }).decode(rd.result); } catch (er) { txt = new TextDecoder('windows-1252').decode(rd.result); }
        const lines = txt.split(/\r?\n/).filter(l => l.trim());
        if (!lines.length) { this.setState({ bankError: 'Le fichier est vide.' }); return; }
        const sep = (lines.slice(0, 5).join('\n').match(/;/g) || []).length >= (lines.slice(0, 5).join('\n').match(/,/g) || []).length / 2 ? ';' : (lines[0].includes('\t') ? '\t' : ',');
        const split = l => { const out = []; let cur = '', q = false; for (const ch of l) { if (ch === '"') { q = !q; continue; } if (ch === sep && !q) { out.push(cur.trim()); cur = ''; } else cur += ch; } out.push(cur.trim()); return out; };
        const rows = lines.map(split);
        const isDate = v => /^\d{1,2}[\/.-]\d{1,2}[\/.-]\d{2,4}$/.test(v) || /^\d{4}-\d{2}-\d{2}$/.test(v);
        const toISO = v => { if (/^\d{4}-\d{2}-\d{2}$/.test(v)) return v; const m = v.split(/[\/.-]/); let y = m[2]; if (y.length === 2) y = '20' + y; return y + '-' + m[1].padStart(2, '0') + '-' + m[0].padStart(2, '0'); };
        const num = v => { const t = String(v || '').replace(/\s|\u00a0|€|EUR/gi, ''); if (!/^[-+−]?\d+([.,]\d+)*$/.test(t)) return null; let n = t.replace('−', '-'); if (/,\d{1,2}$/.test(n)) n = n.replace(/\./g, '').replace(',', '.'); else n = n.replace(/,/g, ''); const x = parseFloat(n); return isNaN(x) ? null : x; };
        const head = rows[0].map(h => h.toLowerCase());
        const iDebit = head.findIndex(h => /d[ée]bit/.test(h)), iCredit = head.findIndex(h => /cr[ée]dit/.test(h));
        const seen = this.state.bankSeen || {};
        const out = [];
        rows.forEach((r, ri) => {
          const di = r.findIndex(isDate); if (di < 0) return;
          let amt = null;
          if (iDebit >= 0 && iCredit >= 0) { const d = num(r[iDebit]), c = num(r[iCredit]); if (d) amt = -Math.abs(d); else if (c) amt = Math.abs(c); }
          if (amt === null) { for (let i = 0; i < r.length; i++) { if (i === di || isDate(r[i])) continue; const n = num(r[i]); if (n !== null && /[.,]/.test(r[i]) ) { amt = n; break; } } }
          if (amt === null) { for (let i = 0; i < r.length; i++) { if (i === di || isDate(r[i])) continue; const n = num(r[i]); if (n !== null && Math.abs(n) < 1e6) { amt = n; break; } } }
          if (!amt) return;
          const texts = r.filter((v, i) => i !== di && !isDate(v) && num(v) === null && v);
          const label = (texts[0] || 'Opération').replace(/\s+/g, ' ').slice(0, 80);
          const ref = texts.slice(1).join(' ').replace(/\s+/g, ' ').slice(0, 120) || label;
          const date = toISO(r[di]);
          const key = date + '|' + amt.toFixed(2) + '|' + (label + ref).replace(/\s+/g, '').toUpperCase().slice(0, 60);
          if (seen[key] || out.some(o => o.key === key)) return;
          out.push({ id: 'L' + ri + '-' + Math.abs(Math.round(amt * 100)), key, date, label, ref, amount: Math.round(amt * 100) / 100, who: amt < 0 ? label : undefined });
        });
        if (!out.length) { this.setState({ bankError: 'Aucune nouvelle opération trouvée dans ce fichier (déjà importées, ou format non reconnu : choisissez le format CSV dans votre espace LCL).' }); return; }
        this.loadBankLines(out, f.name || 'relevé');
      } catch (er) { this.setState({ bankError: 'Ce fichier n’a pas pu être lu. Choisissez le format CSV dans votre espace LCL.' }); }
    };
    rd.readAsArrayBuffer(f);
  }

  // Mise en service : efface les montants d'exemple et garde la structure (adhérents, documents, rendez-vous, réglages).
  goLive() {
    const st = this.state;
    const eur = n => Number(n).toLocaleString('fr-FR', { maximumFractionDigits: 2 }) + ' €';
    const num = v => { const t = String(v || '').replace(/\s|\u00a0|€/g, '').replace(',', '.'); if (t === '') return 0; const n = parseFloat(t); return isNaN(n) ? null : n; };
    const bankAmt = num(st.resetBank), cashAmt = num(st.resetCash);
    if (bankAmt === null || cashAmt === null || bankAmt < 0 || cashAmt < 0) { this.setState({ resetErr: 'Indiquez des montants valides (ex. 4250 ou 4 250,00).' }); return; }
    if (String(st.resetBank || '').trim() === '') { this.setState({ resetErr: 'Indiquez le solde actuel du compte LCL (0 si le compte est vide).' }); return; }
    const now = new Date(); const Y = now.getFullYear(); const M = now.getMonth();
    const members = st.members.map(m => {
      const k = KNOWN_PHONES[(m.first || '') + '|' + String(m.last || '').toUpperCase()] || '';
      return { id: m.id, first: m.first, last: m.last, alias: m.alias || '', student: !!m.student, dahiraMember: m.dahiraMember !== false, phone: k, iban: '', mens: 0, magal: 0, kst: 0, jay: 0, bark: 0, arrears: 0, late: false, joinMonth: M, joinYear: Y, matYear: m.matYear || Y };
    });
    const events = (st.events || []).map(ev => Object.assign({}, ev, { startYear: Y }));
    this.setState({
      demo: false, resetStep: 0, resetErr: '', members, events,
      ops: [], expenses: [], transfers: [], archives: [], fundTotals: { mens: 0, magal: 0, kst: 0, jay: 0, bark: 0 },
      nextRec: 1, nextDep: 1, year: Y, opening: Math.round((bankAmt + cashAmt) * 100) / 100, outBase: 0, cashOpening: Math.round(cashAmt * 100) / 100,
      relSent: {}, relSentKst: {}, evSent: {}, bankLines: [], bankSeen: {}, bankImported: true, bankLastImport: '', auditLog: [], lastBackup: null,
      docSub: 'fin', resetBank: '', resetCash: ''
    });
    setTimeout(() => this.audit('Mise en service', 'Plateforme mise en service : montants d’exemple effacés. Solde de départ ' + eur(bankAmt + cashAmt) + ' (LCL ' + eur(bankAmt) + ', trésorier ' + eur(cashAmt) + ').'), 50);
  }

  // Import d'une liste d'adhérents (CSV : colonnes Prénom ; Nom ; Téléphone ; IBAN ; Étudiant — l'ordre importe peu si la 1re ligne contient les titres).
  importMembersFile(f) {
    const rd = new FileReader();
    rd.onload = () => {
      let txt = '';
      try { txt = new TextDecoder('utf-8', { fatal: true }).decode(rd.result); } catch (er) { txt = new TextDecoder('windows-1252').decode(rd.result); }
      const lines = txt.split(/\r?\n/).filter(l => l.trim());
      if (!lines.length) { this.notify('Le fichier est vide.'); return; }
      const sep = (lines[0].match(/;/g) || []).length >= (lines[0].match(/,/g) || []).length ? ';' : ',';
      const split = l => { const out = []; let cur = '', q = false; for (const ch of l) { if (ch === '"') { q = !q; continue; } if (ch === sep && !q) { out.push(cur.trim()); cur = ''; } else cur += ch; } out.push(cur.trim()); return out; };
      const rows = lines.map(split);
      const norm = v => String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
      const head = rows[0].map(norm);
      const find = re => head.findIndex(h => re.test(h));
      let iF = find(/prenom/), iL = find(/^nom|nom de famille|^name/), iP = find(/tel|phone|portable|mobile/), iI = find(/iban|rib/), iS = find(/etudiant|student|statut/);
      let body = rows.slice(1);
      if (iF < 0 && iL < 0) { iF = 0; iL = 1; iP = 2; iI = 3; iS = 4; body = rows; }
      const st = this.state;
      let members = st.members.slice(); let nextId = members.reduce((m, x) => Math.max(m, x.id), 0) + 1; let added = 0, updated = 0;
      const now = new Date();
      body.forEach(r => {
        const first = String(r[iF] || '').trim(); const last = String(r[iL] || '').trim().toLocaleUpperCase('fr-FR');
        if (!first && !last) return;
        const phone = iP >= 0 ? String(r[iP] || '').trim() : ''; const iban = iI >= 0 ? String(r[iI] || '').trim().toUpperCase() : '';
        const student = iS >= 0 ? /oui|yes|etudiant|1|x/.test(norm(r[iS])) : false;
        const ex = members.find(m => norm(m.first) === norm(first) && norm(m.last) === norm(last));
        if (ex) {
          const upd = Object.assign({}, ex);
          let ch = false;
          if (phone && phone !== ex.phone) { upd.phone = phone; ch = true; }
          if (iban && iban !== ex.iban) { upd.iban = iban; ch = true; }
          if (iS >= 0 && student !== !!ex.student) { upd.student = student; ch = true; }
          if (ch) { members = members.map(m => (m === ex ? upd : m)); updated++; }
        } else {
          members.push({ id: nextId++, first, last, phone, iban, alias: '', student, dahiraMember: true, mens: 0, magal: 0, kst: 0, jay: 0, bark: 0, arrears: 0, late: false, joinMonth: now.getMonth(), joinYear: now.getFullYear(), matYear: now.getFullYear() });
          added++;
        }
      });
      if (!added && !updated) { this.notify('Aucun adhérent nouveau ou modifié dans « ' + f.name + ' ».'); return; }
      this.setState({ members });
      this.audit('Adhérent', 'Import de « ' + f.name + ' » : ' + added + ' adhérent(s) ajouté(s), ' + updated + ' mis à jour.');
    };
    rd.onerror = () => this.notify('Impossible de lire ce fichier.');
    rd.readAsArrayBuffer(f);
  }

  setParts(k, sal, etu) {
    const num = v => { const t = String(v || '').replace(/\s|\u00a0|€/g, '').replace(',', '.'); if (t === '') return 0; const n = Math.round(parseFloat(t)); return n > 0 ? n : 0; };
    const S = num(sal), E = num(etu);
    if (k === 'kst') {
      // Les parts du Keur Serigne Touba sont celles du Saas (rendez-vous de clôture de la collecte).
      const ev = (this.state.events || []).find(e => e.id === 2);
      if (!ev || (!S && !E) || ((Number(ev.indivSal) || 0) === (S || E) && (Number(ev.indivEtu) || 0) === (E || S))) return;
      this.setState({ events: this.state.events.map(e => (e.id === 2 ? Object.assign({}, e, { indivSal: S || E, indivEtu: E || S, desc: 'Salarié ' + (S || E) + ' € · Étudiant ' + (E || S) + ' €. Chaque membre est invité à apporter sa contribution.' }) : e)) });
      this.audit('Objectifs', 'Part par tête Keur Serigne Touba (Saas) : ' + (S || E) + ' € (salarié), ' + (E || S) + ' € (étudiant).');
      return;
    }
    const cur = (this.state.fundParts || {})[k] || {};
    if ((cur.sal || 0) === S && (cur.etu || 0) === E) return;
    const p = Object.assign({}, this.state.fundParts || {});
    if (!S && !E) delete p[k]; else p[k] = { sal: S || E, etu: E || S };
    this.setState({ fundParts: p });
    const lbl = ({ magal: 'Grand Magal', jay: 'Jayanté', bark: 'Barkelou' })[k];
    this.audit('Objectifs', (!S && !E) ? 'Part individuelle ' + lbl + ' retirée.' : 'Part individuelle ' + lbl + ' : ' + (S || E) + ' € (salarié), ' + (E || S) + ' € (étudiant).');
  }

  setGoal(k, v) {
    const lbl = ({ magal: 'Grand Magal', kst: 'Keur Serigne Touba', jay: 'Jayanté', bark: 'Barkelou' })[k];
    const raw = String(v || '').replace(/\s|\u00a0|€/g, '').replace(',', '.');
    const g = Object.assign({}, this.state.fundGoals || {});
    if (raw === '' && !g[k]) return;
    if (raw === '') { delete g[k]; this.setState({ fundGoals: g }); this.audit('Objectifs', 'Objectif ' + lbl + ' retiré (à définir).'); return; }
    const n = Math.round(parseFloat(raw));
    if (!(n > 0)) { this.notify('Indiquez un montant en euros (ex. 8000), ou laissez vide.'); return; }
    if (g[k] === n) return;
    g[k] = n;
    this.setState({ fundGoals: g });
    this.audit('Objectifs', 'Objectif ' + lbl + ' fixé à ' + n.toLocaleString('fr-FR') + ' €.');
  }

  fallbackCopy(v) {
    try { const t = document.createElement('textarea'); t.value = v; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); } catch (e) {}
  }

  componentWillUnmount() { clearTimeout(this._t); }

  // Historique « qui a fait quoi » : chaque action importante est notée avec son auteur, la date et l'heure.
  audit(type, msg) {
    this.notify(msg);
    try {
      const st = this.state, u = this._loginEnabled === false ? { role: st.actingRole || 'admin' } : (st.user || {});
      const names = { tresorier: 'Alioune SENE (trésorier)', president: 'Bamba NDIAYE (président)', admin: 'Mor Talla DIENG (administrateur)', secretaire: 'Adji Fatou MBAYE (secrétaire générale)' };
      let who = type === 'Année' ? 'Automatique' : (names[u.role] || '');
      if (!who && u.memberId != null) { const m = (st.members || []).find(x => x.id === u.memberId); who = m ? m.first + ' ' + m.last + ' (membre)' : 'Membre'; }
      const d = new Date(); const p2 = n => String(n).padStart(2, '0');
      const at = d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()) + ' ' + p2(d.getHours()) + ':' + p2(d.getMinutes());
      this.setState({ auditLog: [{ id: Date.now() + '-' + Math.round(Math.random() * 1e6), at, who: who || 'Bureau', type, text: String(msg) }].concat(st.auditLog || []).slice(0, 3000) });
    } catch (e) {}
  }

  notify(msg) {
    clearTimeout(this._t);
    this.setState({ toast: msg });
    this._t = setTimeout(() => this.setState({ toast: '' }), Math.max(4000, String(msg || '').length * 70));
  }

  /* ---------- Reçus PDF (bibliothèque jsPDF, présente sur le site de production) ---------- */
  pdfLib() { return (typeof window !== 'undefined' && window.jspdf && window.jspdf.jsPDF) || null; }
  loadLogo() {
    try {
      if (this._logoTried || typeof fetch === 'undefined' || typeof FileReader === 'undefined') return;
      this._logoTried = true;
      const tryUrl = u => fetch(u).then(r => (r.ok ? r.blob() : null)).catch(() => null);
      tryUrl('logo-dahira.jpg').then(b => (b && /image/.test(b.type) ? b : tryUrl('/_blob/89ca2e2ee95e5d68d8f1acdf72a653ab'))).then(b => {
        if (!b) return;
        const fr = new FileReader();
        fr.onload = () => { this._logo = fr.result; };
        fr.readAsDataURL(b);
      }).catch(() => {});
    } catch (e) {}
  }
  pt(t) { return String(t == null ? '' : t).replace(/[  ]/g, ' ').replace(/[‘’]/g, "'").replace(/[«»]/g, '"').replace(/…/g, '...').replace(/[−–—]/g, '-'); }
  pdfMoney(n) { return this.pt(Number(n).toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })) + ' €'; }
  /* Coordonnées imprimées sous le nom du Dahira (laisser '' pour masquer une ligne) */
  // Adresse du siège : imprimée seulement sur le rapport financier AG (jamais affichée dans la plateforme ni sur les reçus).
  orgLines(withAddress) { const a = String((this.state && this.state.siege) || '').trim(); return withAddress && a ? ['Association - Angers (49)', 'Siège : ' + a] : ['Association - Angers (49)']; }
  frWords(n) {
    const u = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize'];
    const t = ['', 'dix', 'vingt', 'trente', 'quarante', 'cinquante', 'soixante', 'soixante', 'quatre-vingt', 'quatre-vingt'];
    const b100 = x => {
      if (x < 17) return u[x];
      if (x < 20) return 'dix-' + u[x - 10];
      const d = Math.floor(x / 10), r = x % 10;
      if (d === 7 || d === 9) return t[d] + (d === 7 && r === 1 ? ' et ' : '-') + b100(10 + r);
      if (r === 0) return t[d] + (d === 8 ? 's' : '');
      if (r === 1 && d !== 8) return t[d] + ' et un';
      return t[d] + '-' + u[r];
    };
    const b1000 = x => { const c = Math.floor(x / 100), r = x % 100; let w = c ? (c > 1 ? u[c] + ' cent' + (r ? '' : 's') : 'cent') : ''; if (r) w += (w ? ' ' : '') + b100(r); return w; };
    if (!n) return 'zéro';
    const th = Math.floor(n / 1000), r = n % 1000;
    let w = th ? (th > 1 ? b1000(th) + ' mille' : 'mille') : '';
    if (r) w += (w ? ' ' : '') + b1000(r);
    return w;
  }
  amountWords(x) {
    const e = Math.floor(x), c = Math.round((x - e) * 100);
    let w = this.frWords(e) + ' euro' + (e > 1 ? 's' : '');
    if (c) w += ' et ' + this.frWords(c) + ' centime' + (c > 1 ? 's' : '');
    return w.charAt(0).toUpperCase() + w.slice(1);
  }
  pdfHeader(doc, W, withAddress) {
    if (this._logo) { try { doc.addImage(this._logo, 'JPEG', 12, 9, 24, 24); } catch (e) {} }
    doc.setTextColor(10, 61, 46); doc.setFont('helvetica', 'bold'); doc.setFontSize(13);
    doc.text('DAHIRA FAWAA IDOU DARAYNI', 40, 16);
    doc.setTextColor(168, 129, 26); doc.setFontSize(9.5); doc.text('TOUBA ANGERS', 40, 22);
    doc.setTextColor(110, 120, 115); doc.setFont('helvetica', 'normal'); doc.setFontSize(7.5);
    this.orgLines(withAddress).filter(Boolean).forEach((l, i) => doc.text(this.pt(l), 40, 27.5 + i * 4));
    doc.setDrawColor(10, 61, 46); doc.setLineWidth(0.8); doc.line(12, 38, W - 12, 38);
    doc.setDrawColor(197, 155, 39); doc.setLineWidth(0.3); doc.line(12, 39.6, W - 12, 39.6);
    doc.setLineWidth(0.2);
  }
  pdfFooter(doc, W, H) {
    doc.setDrawColor(228, 220, 196); doc.line(12, H - 16, W - 12, H - 16);
    doc.setTextColor(120, 130, 125); doc.setFont('helvetica', 'normal'); doc.setFontSize(7.5);
    doc.text(this.pt('Document interne du Dahira Fawaa Idou Darayni - Touba Angers, établi par la plateforme du Dahira. Ne constitue pas un reçu fiscal.'), W / 2, H - 10, { align: 'center', maxWidth: W - 24 });
  }
  pdfDeliver(doc, filename, text, phone, mode) {
    if (mode === 'share') {
      try {
        const file = new File([doc.output('blob')], filename, { type: 'application/pdf' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], text }).catch(() => {});
          return 'shared';
        }
      } catch (e) {}
      saveFile(filename, doc.output('blob'));
      let d = String(phone || '').replace(/\D/g, '');
      if (d.startsWith('0')) d = '33' + d.slice(1);
      try { window.open('https://wa.me/' + d + '?text=' + encodeURIComponent(text + ' (PDF joint : ' + filename + ')'), '_blank', 'noopener'); } catch (e) {}
      return 'downloaded+wa';
    }
    saveFile(filename, doc.output('blob'));
    return 'downloaded';
  }
  makeReceipt(r, mode) {
    const J = this.pdfLib();
    if (!J) { this.notify('Les reçus PDF fonctionnent sur le site de production (dossier dahira-plateforme).'); return; }
    const doc = new J({ unit: 'mm', format: 'a5' });
    const W = 148, H = 210;
    this.pdfHeader(doc, W);
    doc.setTextColor(23, 35, 30); doc.setFont('helvetica', 'bold'); doc.setFontSize(15);
    doc.text(this.pt('REÇU DE VERSEMENT'), W / 2, 52, { align: 'center' });
    doc.setTextColor(168, 129, 26); doc.setFontSize(10); doc.text('N° ' + r.ref, W / 2, 58.5, { align: 'center' });
    const rows = [
      ['Reçu de', r.name],
      ['Matricule', r.mat],
      ['Au titre de', r.fund],
      ['Mode de paiement', r.mode],
      ['Date du versement', r.date]
    ];
    if (r.note) rows.push(['Libellé', r.note]);
    let y = 68;
    rows.forEach(([k, v]) => {
      doc.setTextColor(110, 120, 115); doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5); doc.text(this.pt(k + ' :'), 14, y);
      doc.setTextColor(23, 35, 30); doc.setFont('helvetica', 'bold'); doc.setFontSize(10); doc.text(this.pt(v), 52, y, { maxWidth: W - 66 });
      doc.setDrawColor(215, 210, 195); doc.setLineDashPattern([0.6, 0.8], 0); doc.line(52, y + 1.6, W - 14, y + 1.6); doc.setLineDashPattern([], 0);
      y += 8;
    });
    y += 3;
    doc.setDrawColor(10, 61, 46); doc.setLineWidth(0.6); doc.rect(14, y, W - 28, 20); doc.setLineWidth(0.2);
    doc.setTextColor(10, 61, 46); doc.setFont('helvetica', 'bold'); doc.setFontSize(9); doc.text(this.pt('MONTANT REÇU'), 19, y + 8);
    doc.setFontSize(19); doc.text(this.pdfMoney(r.amount), W - 19, y + 10, { align: 'right' });
    doc.setTextColor(110, 120, 115); doc.setFont('helvetica', 'italic'); doc.setFontSize(8.5);
    doc.text(this.pt('Soit : ' + this.amountWords(r.amount)), 19, y + 16, { maxWidth: W - 38 });
    y += 28;
    doc.setTextColor(23, 35, 30); doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5);
    doc.text(this.pt('Le Dahira Fawaa Idou Darayni - Touba Angers certifie avoir reçu la somme indiquée ci-dessus.'), 14, y, { maxWidth: W - 28 });
    y += 8;
    doc.text(this.pt('Fait à Angers, le ' + r.issued + '.'), 14, y);
    y += 6;
    doc.setDrawColor(150, 150, 140); doc.setLineDashPattern([1, 1], 0); doc.circle(34, y + 13, 12, 'S'); doc.setLineDashPattern([], 0);
    doc.setTextColor(150, 150, 140); doc.setFont('helvetica', 'italic'); doc.setFontSize(8); doc.text(this.pt('Cachet du Dahira'), 34, y + 14, { align: 'center' });
    doc.setTextColor(110, 120, 115); doc.setFont('helvetica', 'normal'); doc.setFontSize(9); doc.text(this.pt('Le Trésorier'), W - 14, y + 4, { align: 'right' });
    doc.setTextColor(10, 61, 46); doc.setFont('helvetica', 'bold'); doc.setFontSize(10.5); doc.text(this.pt(r.treasurer), W - 14, y + 10, { align: 'right' });
    doc.setDrawColor(150, 150, 140); doc.line(W - 62, y + 22, W - 14, y + 22);
    doc.setTextColor(150, 150, 140); doc.setFont('helvetica', 'italic'); doc.setFontSize(7.5); doc.text('Signature', W - 14, y + 26, { align: 'right' });
    this.pdfFooter(doc, W, H);
    const text = 'Assalamou alaykoum ' + r.first + '. Voici votre reçu ' + r.ref + ' : ' + this.pt(this.pdfMoney(r.amount)) + ' (' + r.fund + ') du ' + r.date + '. Jërëjëf ! Dahira Fawaa Idou Darayni';
    const res = this.pdfDeliver(doc, r.ref + '.pdf', text, r.phone, mode);
    this.audit('Document', res === 'downloaded' ? 'Reçu ' + r.ref + '.pdf téléchargé.' : (res === 'shared' ? 'Choisissez WhatsApp pour envoyer le reçu.' : 'Reçu téléchargé : joignez-le dans la conversation WhatsApp qui vient de s’ouvrir.'));
  }
  makeRecap(r, mode) {
    const J = this.pdfLib();
    if (!J) { this.notify('Les récapitulatifs PDF fonctionnent sur le site de production (dossier dahira-plateforme).'); return; }
    const doc = new J({ unit: 'mm', format: 'a4' });
    const W = 210, H = 297;
    this.pdfHeader(doc, W);
    doc.setTextColor(10, 61, 46); doc.setFont('helvetica', 'bold'); doc.setFontSize(18);
    doc.text(this.pt('RÉCAPITULATIF ANNUEL ' + r.year), 14, 58);
    doc.setTextColor(91, 107, 99); doc.setFont('helvetica', 'normal'); doc.setFontSize(9);
    doc.text(this.pt('Émis le ' + r.issued), W - 14, 58, { align: 'right' });
    doc.setTextColor(23, 35, 30); doc.setFont('helvetica', 'bold'); doc.setFontSize(13); doc.text(this.pt(r.name), 14, 68);
    doc.setTextColor(122, 92, 15); doc.setFontSize(10); doc.text(this.pt('Matricule ' + r.mat), 14, 74);
    const cw = (W - 28 - 12) / 5;
    r.cards.forEach((c, i) => {
      const x = 14 + i * (cw + 3);
      doc.setDrawColor(215, 210, 195); doc.rect(x, 82, cw, 24, 'S');
      doc.setFillColor(c.rgb[0], c.rgb[1], c.rgb[2]); doc.rect(x, 82, cw, 1.6, 'F');
      doc.setTextColor(91, 107, 99); doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.text(this.pt(c.name), x + 3, 90);
      doc.setTextColor(10, 61, 46); doc.setFont('helvetica', 'bold'); doc.setFontSize(11.5); doc.text(this.pdfMoney(c.amount), x + 3, 100);
    });
    let y = 116;
    doc.setDrawColor(10, 61, 46); doc.setLineWidth(0.6); doc.rect(14, y, W - 28, 22, 'S'); doc.setLineWidth(0.2);
    doc.setTextColor(110, 120, 115); doc.setFont('helvetica', 'normal'); doc.setFontSize(9);
    doc.text(this.pt('Mensualités ' + r.year + ' : ' + r.dueLine), 20, y + 9, { maxWidth: W - 40 });
    doc.setTextColor(10, 61, 46); doc.setFont('helvetica', 'bold'); doc.setFontSize(12);
    doc.text(this.pt(r.statusLine), 20, y + 17);
    doc.setTextColor(23, 35, 30); doc.text(this.pt('Total versé : ' + this.pdfMoney(r.total)), W - 20, y + 17, { align: 'right' });
    y += 34;
    doc.setTextColor(10, 61, 46); doc.setFont('helvetica', 'bold'); doc.setFontSize(12); doc.text(this.pt('Détail des versements'), 14, y);
    y += 6;
    const cols = [14, 50, 82, 130, W - 14];
    const head = () => {
      doc.setDrawColor(10, 61, 46); doc.setLineWidth(0.5); doc.line(14, y - 5, W - 14, y - 5); doc.line(14, y + 3, W - 14, y + 3); doc.setLineWidth(0.2);
      doc.setTextColor(10, 61, 46); doc.setFont('helvetica', 'bold'); doc.setFontSize(8.5);
      ['Date', 'N° reçu', 'Caisse', 'Mode'].forEach((h, i) => doc.text(this.pt(h), cols[i] + 2, y));
      doc.text('Montant', cols[4] - 2, y, { align: 'right' });
      y += 8;
    };
    head();
    if (!r.lines.length) { doc.setTextColor(91, 107, 99); doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5); doc.text(this.pt('Aucun versement enregistré sur la plateforme pour cette année.'), 16, y); y += 8; }
    r.lines.forEach((l, i) => {
      if (y > H - 30) { this.pdfFooter(doc, W, H); doc.addPage(); y = 20; head(); }
      doc.setDrawColor(230, 226, 214); doc.line(14, y + 2.5, W - 14, y + 2.5);
      doc.setTextColor(23, 35, 30); doc.setFont('helvetica', 'normal'); doc.setFontSize(9);
      [l.date, l.ref, l.fund, l.mode].forEach((t, k) => doc.text(this.pt(t), cols[k] + 2, y));
      doc.setFont('helvetica', 'bold'); doc.text(this.pdfMoney(l.amount), cols[4] - 2, y, { align: 'right' });
      y += 7.5;
    });
    y += 10;
    if (y > H - 40) { this.pdfFooter(doc, W, H); doc.addPage(); y = 30; }
    doc.setTextColor(23, 35, 30); doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5); doc.text(this.pt('Fait à Angers, le ' + r.issued + '.'), 14, y);
    doc.setTextColor(91, 107, 99); doc.setFont('helvetica', 'normal'); doc.setFontSize(9); doc.text(this.pt('Le Trésorier'), W - 14, y, { align: 'right' });
    doc.setTextColor(10, 61, 46); doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.text(this.pt(r.treasurer), W - 14, y + 6, { align: 'right' });
    this.pdfFooter(doc, W, H);
    const fname = 'recapitulatif-' + r.year + '-' + r.mat + '.pdf';
    const text = 'Assalamou alaykoum ' + r.first + '. Voici votre récapitulatif ' + r.year + ' du Dahira Fawaa Idou Darayni : ' + this.pt(this.pdfMoney(r.total)) + ' versés. ' + r.statusLine + '. Jërëjëf !';
    const res = this.pdfDeliver(doc, fname, text, r.phone, mode);
    this.audit('Document', res === 'downloaded' ? 'Récapitulatif ' + fname + ' téléchargé.' : (res === 'shared' ? 'Choisissez WhatsApp pour envoyer le récapitulatif.' : 'Récapitulatif téléchargé : joignez-le dans la conversation WhatsApp qui vient de s’ouvrir.'));
  }

  biblioFile(e) {
    const file = e.target.files && e.target.files[0]; e.target.value = '';
    if (!file) return;
    const F = this.state.bForm || {};
    const put = patch => this.setState({ bForm: Object.assign({}, this.state.bForm, patch) });
    const title = F.title || file.name.replace(/\.[a-z0-9]+$/i, '').replace(/[-_]+/g, ' ');
    let key = ''; try { key = localStorage.getItem('dfidta-cle-admin') || ''; } catch (er) {}
    const local = () => {
      if (file.size > 2.5e6) { put({ err: 'Fichier trop lourd pour cet appareil (2,5 Mo max ici). Sur le site en ligne avec la clé administrateur, la limite est de 5 Mo ; sinon, ajoutez-le par un lien (Google Drive, YouTube…).', fileName: '' }); return; }
      const fr = new FileReader(); fr.onload = () => put({ data: fr.result, fileName: file.name, title, url: '', err: '' }); fr.readAsDataURL(file);
    };
    if (typeof window !== 'undefined' && window.Vue && key && typeof fetch !== 'undefined') {
      if (file.size > 5e6) { put({ err: 'Fichier trop lourd (5 Mo maximum). Ajoutez-le plutôt par un lien (Google Drive, YouTube…).' }); return; }
      this.setState({ bBusy: true });
      fetch('/api/fichiers', { method: 'POST', headers: { 'X-Dahira-Admin': key, 'Content-Type': file.type || 'application/octet-stream', 'X-File-Name': encodeURIComponent(file.name) }, body: file })
        .then(r => (r.ok ? r.json() : Promise.reject(r.status)))
        .then(j => { this.setState({ bBusy: false }); put({ data: j.url, fileName: file.name, title, url: '', err: '' }); })
        .catch(() => { this.setState({ bBusy: false }); local(); });
      return;
    }
    local();
  }

  biblioSave() {
    const F = this.state.bForm || {};
    const put = patch => this.setState({ bForm: Object.assign({}, F, patch) });
    const title = String(F.title || '').trim();
    if (!title) { put({ err: 'Donnez un titre à la ressource.' }); return; }
    let url = String(F.url || '').trim();
    if (!F.data && !url) { put({ err: 'Ajoutez un fichier ou un lien.' }); return; }
    if (url && !/^https?:\/\//i.test(url)) url = 'https://' + url;
    const item = { id: 'r' + Date.now().toString(36), kind: F.kind || 'Document', title, meta: String(F.meta || '').trim(), url: F.data || url, file: F.data ? F.fileName : '', addedBy: ({ admin: 'Mor Talla DIENG', president: 'Bamba NDIAYE' })[this.state.actingRole || 'admin'] || '', addedAt: new Date().toISOString().slice(0, 10) };
    this.setState({ biblioAdd: (this.state.biblioAdd || []).concat([item]), bForm: null });
    this.audit('Bibliothèque', 'Ressource ajoutée : ' + title + '.');
    this.notify('« ' + title + ' » est maintenant dans la Bibliothèque, visible par tous.');
  }

  smsFind(first, last, phone) {
    const fold = v => String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]+/g, ' ').trim();
    const t9 = v => String(v || '').replace(/\D/g, '').slice(-9);
    const f = fold(first).replace(/^(serigne|sokhna) /, ''), l = fold(last), p = t9(phone);
    return (this.state.members || []).find(m => t9(m.phone) === p && fold(m.last) === l && (fold(m.first) === f || fold(m.first).indexOf(f) >= 0 || f.indexOf(fold(m.first)) >= 0)) || null;
  }

  smsSend(resend) {
    const st = this.state;
    const first = String(st.smsFirst || '').trim(), last = String(st.smsLast || '').trim(), phone = String(st.smsPhone || '').replace(/\D/g, '');
    if (!first || !last) { this.setState({ smsErr: 'Saisissez votre prénom et votre nom.' }); return; }
    if (phone.length < 10) { this.setState({ smsErr: 'Saisissez votre numéro de téléphone à 10 chiffres.' }); return; }
    const sync = typeof window !== 'undefined' ? window.dfidtaSync : null;
    if (st.smsLogin && sync && sync.sendCode) {
      this.setState({ smsBusy: true, smsErr: '' });
      sync.sendCode(first, last, phone).then(r => {
        if (r && r.error === 'trop') { this.setState({ smsBusy: false, smsErr: 'Trop de demandes. Réessayez dans 15 minutes.' }); return; }
        if (r && r.error) { this.setState({ smsBusy: false, smsErr: 'L’envoi du SMS n’a pas fonctionné. Réessayez dans un instant ou contactez le trésorier.' }); return; }
        this.setState({ smsBusy: false, smsStep: 'code', smsCode: '', smsInfo: r && r.devCode ? 'Mode test : code ' + r.devCode : (resend ? 'Un nouveau code a été envoyé.' : '') });
      }).catch(() => this.setState({ smsBusy: false, smsErr: 'Pas de connexion internet.' }));
      return;
    }
    // Aperçu (sans serveur) : aucun SMS, le code s'affiche à l'écran.
    const m = this.smsFind(first, last, phone);
    if (!m) { this.setState({ smsErr: 'Nous ne trouvons pas d’adhérent avec ce prénom, ce nom et ce numéro. Vérifiez l’orthographe, ou demandez au trésorier d’enregistrer votre numéro.' }); return; }
    const code = String(Math.floor(Math.random() * 100000)).padStart(5, '0');
    this.setState({ smsStep: 'code', smsCode: '', smsErr: '', smsExpect: code + ':' + m.id, smsInfo: 'Démonstration : aucun SMS n’est envoyé dans cet aperçu. Votre code : ' + code });
  }

  smsVerify() {
    const st = this.state; const code = String(st.smsCode || '').replace(/\D/g, '');
    if (code.length !== 5) { this.setState({ smsErr: 'Le code contient 5 chiffres.' }); return; }
    const sync = typeof window !== 'undefined' ? window.dfidtaSync : null;
    if (st.smsLogin && sync && sync.verify) {
      this.setState({ smsBusy: true, smsErr: '' });
      sync.verify(st.smsPhone, code).then(r => {
        if (!r || r.error) { this.setState({ smsBusy: false, smsErr: r && r.error === 'expire' ? 'Code expiré : demandez un nouveau code.' : r && r.error === 'bloque' ? 'Trop d’essais : demandez un nouveau code.' : 'Code incorrect. Vérifiez le SMS reçu.' }); return; }
        this.setState({ smsBusy: false, smsUser: { memberId: r.memberId, first: r.first, last: r.last }, smsStep: 'id', smsCode: '', smsInfo: '', smsErr: '', tab: 'moi', modal: null });
      }).catch(() => this.setState({ smsBusy: false, smsErr: 'Pas de connexion internet.' }));
      return;
    }
    const [want, mid] = String(st.smsExpect || '').split(':');
    if (!want || code !== want) { this.setState({ smsErr: 'Code incorrect.' }); return; }
    const m = (st.members || []).find(x => String(x.id) === mid);
    if (!m) { this.setState({ smsErr: 'Adhérent introuvable.' }); return; }
    this.setState({ smsUser: { memberId: m.id, first: m.first, last: m.last }, smsStep: 'id', smsCode: '', smsExpect: '', smsInfo: '', smsErr: '', tab: 'moi', modal: null });
    this.notify('Assalamou alaykoum, ' + salutOf(m.first, m.sex) + ' !');
  }

  bureauEnter() {
    const st = this.state; const key = String(st.bureauKey || '').trim(); const who = st.bureauWho || 'admin';
    const done = role => this.setState({ bureauOk: true, bureauOpen: false, bureauKey: '', smsErr: '', actingRole: role === 'secretaire' ? 'secretaire' : who, tab: role === 'secretaire' ? 'doc' : 'accueil' });
    const sync = typeof window !== 'undefined' ? window.dfidtaSync : null;
    if (st.smsLogin && sync && sync.bureau) {
      if (!key) { this.setState({ smsErr: 'Saisissez votre clé.' }); return; }
      this.setState({ smsBusy: true });
      sync.bureau(key).then(r => { this.setState({ smsBusy: false }); if (!r || !r.role) { this.setState({ smsErr: 'Clé refusée.' }); return; } if (r.role === 'secretaire' && who !== 'secretaire') { this.setState({ smsErr: 'Cette clé est celle de la secrétaire générale.' }); return; } if (r.role === 'admin' && who === 'secretaire') { done('admin'); return; } done(r.role); }).catch(() => this.setState({ smsBusy: false, smsErr: 'Pas de connexion internet.' }));
      return;
    }
    done(who === 'secretaire' ? 'secretaire' : 'admin');
  }

  loadPdfJs() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    if (this._pdfjsP) return this._pdfjsP;
    const site = !!window.Vue;
    const lib = site ? 'vendor/pdf.min.js' : '/_blob/60f94535d35536ff6e09b6ed91800f2e';
    const wk = site ? 'vendor/pdf.worker.min.js' : '/_blob/0e7e0d1e266ab8ea1a4215343d35ff02';
    this._pdfjsP = new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = lib; sc.onload = () => { try { window.pdfjsLib.GlobalWorkerOptions.workerSrc = wk; res(window.pdfjsLib); } catch (e) { rej(e); } }; sc.onerror = () => { this._pdfjsP = null; rej(new Error('pdfjs')); }; document.head.appendChild(sc); });
    return this._pdfjsP;
  }

  // Lecture directe d'un document dans la plateforme : chaque page du PDF est affichée en image (fonctionne partout, sans application).
  openPdf(href, title, file) {
    if (!href) return;
    const tok = (this._pdfTok = (this._pdfTok || 0) + 1);
    const isImg = /^data:image\//.test(href) || /\.(png|jpe?g|webp|gif)$/i.test(file || href);
    this.setState({ modal: 'pdf', pdfTitle: title || 'Document', pdfHref: href, pdfFile: file || 'document.pdf', pdfPages: isImg ? [href] : [], pdfMsg: isImg ? '' : 'Ouverture du document…' });
    if (isImg) return;
    const W = Math.min(1500, Math.max(900, Math.round((window.innerWidth || 800) * Math.min(2, window.devicePixelRatio || 1))));
    Promise.all([this.loadPdfJs(), fetch(href).then(r => { if (!r.ok) throw new Error('http'); return r.arrayBuffer(); })])
      .then(([lib, buf]) => lib.getDocument({ data: new Uint8Array(buf) }).promise)
      .then(doc => {
        const n = doc.numPages;
        const step = i => {
          if (tok !== this._pdfTok) return null;
          if (i > n) { this.setState({ pdfMsg: '' }); return null; }
          this.setState({ pdfMsg: 'Chargement de la page ' + i + ' sur ' + n + '…' });
          return doc.getPage(i).then(pg => {
            const v1 = pg.getViewport({ scale: 1 }); const vp = pg.getViewport({ scale: W / v1.width });
            const cv = document.createElement('canvas'); cv.width = Math.round(vp.width); cv.height = Math.round(vp.height);
            const ctx = cv.getContext('2d'); ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, cv.width, cv.height);
            return pg.render({ canvasContext: ctx, viewport: vp }).promise.then(() => {
              if (tok !== this._pdfTok) return null;
              this.setState({ pdfPages: (this.state.pdfPages || []).concat([cv.toDataURL('image/jpeg', 0.86)]) });
              cv.width = cv.height = 0;
              return step(i + 1);
            });
          });
        };
        return step(1);
      })
      .catch(() => { if (tok === this._pdfTok) this.setState({ pdfMsg: 'Impossible d’afficher ce document ici. Utilisez « Télécharger ».' }); });
  }

  coursStop() {
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
    if (this.state.coursOn != null) this.setState({ coursOn: null });
  }

  coursSay(idx) {
    const ss = typeof window !== 'undefined' ? window.speechSynthesis : null;
    if (!ss) { this.notify('La lecture audio n’est pas disponible sur cet appareil.'); return; }
    try { ss.cancel(); } catch (e) {}
    const ch = TAZ_COURS[Number(this.state.coursCh) || 0];
    // Voix française la plus claire disponible, débit lent, une pause entre chaque point.
    const vs = ss.getVoices().filter(v => v.lang && v.lang.toLowerCase().indexOf('fr') === 0);
    const sc = v => { const n = (v.name || '').toLowerCase(); let k = 0; if (/natural|neural|online|premium|enhanced/.test(n)) k += 40; if (/google/.test(n)) k += 20; if (/henri|thomas|paul|claude|antoine|daniel|nicolas|guillaume/.test(n)) k += 15; if ((v.lang || '').toLowerCase() === 'fr-fr') k += 5; return k; };
    const voice = vs.sort((a, b) => sc(b) - sc(a))[0] || null;
    const q = [];
    idx.forEach(j => { const f = ch.f[j]; [f.t + '.'].concat(f.p).concat(f.n ? ['À retenir : ' + f.n] : []).forEach((t, k) => q.push({ t, j, first: k === 0 })); });
    q.forEach((e, i) => {
      const u = new SpeechSynthesisUtterance(e.t.replace(/\s*;\s*/g, ', '));
      u.lang = 'fr-FR'; u.rate = 0.78; u.pitch = 0.92; if (voice) u.voice = voice;
      if (e.first) u.onstart = () => this.setState({ coursOn: e.j });
      u.onend = () => { if (i === q.length - 1) this.setState({ coursOn: null }); };
      ss.speak(u);
    });
  }

  makeReleve(r) {
    const J = this.pdfLib();
    if (!J) { this.notify('Le relevé PDF se télécharge depuis le site de production (dossier dahira-plateforme).'); return; }
    const doc = new J({ unit: 'mm', format: 'a4' });
    const W = 210, H = 297, L = 14, R = W - 14, TW = R - L;
    const M = n => this.pdfMoney(n);
    this.pdfHeader(doc, W, false);
    let y = 56;
    const GREEN = [10, 61, 46], GOLD = [168, 129, 26], INK = [40, 50, 45], GREY = [110, 120, 115];
    const font = (st, sz, rgb) => { doc.setFont('helvetica', st); doc.setFontSize(sz); doc.setTextColor(rgb[0], rgb[1], rgb[2]); };
    font('bold', 18, [23, 35, 30]); doc.text(this.pt('RELEVÉ DES OPÉRATIONS'), W / 2, y, { align: 'center' }); y += 6.5;
    font('normal', 10, GREY); doc.text(this.pt(r.periodTxt), W / 2, y, { align: 'center' }); y += 10;
    const boxes = [['Solde avant la période', r.before, GREEN], ['Entrées', r.tIn, [20, 97, 74]], ['Sorties', r.tOut, GOLD], ['Solde en fin de période', r.after, GREEN]];
    const bw = (TW - 9) / 4;
    boxes.forEach((b, i) => { const x = L + i * (bw + 3); doc.setDrawColor(215, 210, 195); doc.rect(x, y - 4, bw, 20, 'S'); doc.setFillColor(b[2][0], b[2][1], b[2][2]); doc.rect(x, y - 4, bw, 1.4, 'F'); font('normal', 7.8, GREY); doc.text(this.pt(b[0]), x + 3, y + 2.5); font('bold', 12, b[2]); doc.text(M(b[1]), x + 3, y + 11); });
    y += 24;
    const cols = [{ w: 22, h: 'Date' }, { w: 30, h: 'N°' }, { w: TW - 22 - 30 - 26 - 26 - 28, h: 'Libellé' }, { w: 26, h: 'Entrée', a: 'r' }, { w: 26, h: 'Sortie', a: 'r' }, { w: 28, h: 'Solde', a: 'r' }];
    const rowH = 6.4;
    const head = () => { doc.setFillColor(10, 61, 46); doc.rect(L, y - 4.5, TW, rowH, 'F'); font('bold', 8.2, [255, 255, 255]); let x = L; cols.forEach(c => { doc.text(this.pt(c.h), c.a === 'r' ? x + c.w - 2 : x + 2, y, { align: c.a === 'r' ? 'right' : 'left' }); x += c.w; }); y += rowH; };
    const newPage = () => { this.pdfFooter(doc, W, H); doc.addPage(); y = 20; head(); };
    head();
    const line = (cells, opt) => {
      if (y + rowH > H - 22) newPage();
      if (opt && opt.fill) { doc.setFillColor(opt.fill[0], opt.fill[1], opt.fill[2]); doc.rect(L, y - 4.5, TW, rowH, 'F'); }
      let x = L;
      cells.forEach((v, i) => {
        const c = cols[i];
        font(opt && opt.bold || i === 5 ? 'bold' : 'normal', 8.4, i === 3 ? [20, 97, 74] : (i === 4 ? GOLD : INK));
        let t = this.pt(v);
        if (i === 2) { const ls = doc.splitTextToSize(t, c.w - 3); t = ls.length > 1 ? ls[0].replace(/\s*\S*$/, '') + '…' : ls[0] || ''; }
        doc.text(t, c.a === 'r' ? x + c.w - 2 : x + 2, y, { align: c.a === 'r' ? 'right' : 'left' });
        x += c.w;
      });
      doc.setDrawColor(228, 220, 196); doc.line(L, y + 1.9, R, y + 1.9);
      y += rowH;
    };
    line(['', '', 'Solde avant la période', '', '', M(r.before)], { fill: [251, 243, 220], bold: true });
    r.rows.forEach((m, i) => line([m[0], m[1], m[2], m[3] ? M(m[3]) : '', m[4] ? M(m[4]) : '', M(m[5])], i % 2 ? { fill: [250, 248, 242] } : null));
    if (!r.rows.length) line(['', '', 'Aucune opération sur cette période', '', '', '']);
    line(['', '', 'Totaux et solde en fin de période', M(r.tIn), M(r.tOut), M(r.after)], { fill: [251, 243, 220], bold: true });
    y += 8;
    if (y + 30 > H - 22) { this.pdfFooter(doc, W, H); doc.addPage(); y = 24; }
    font('normal', 9, INK); doc.text(this.pt('Relevé établi le ' + r.issued + ' à partir du journal de trésorerie du Dahira (compte LCL, espèces et Wero).'), L, y); y += 10;
    font('normal', 9, GREY); doc.text(this.pt('Le Trésorier'), L, y); font('bold', 11, GREEN); doc.text(this.pt(r.treasurer), L, y + 6);
    this.pdfFooter(doc, W, H);
    const res = this.pdfDeliver(doc, r.fname, 'Relevé des opérations du Dahira Fawaa Idou Darayni - ' + r.periodTxt + '.', '', 'download');
    this.audit('Document', res === 'downloaded' ? 'Relevé téléchargé : ' + r.fname : 'Relevé prêt : ' + r.fname);
  }

  makeReport(r) {
    const J = this.pdfLib();
    if (!J) { this.notify('Le rapport PDF se télécharge depuis le site de production (dossier dahira-plateforme).'); return; }
    const doc = new J({ unit: 'mm', format: 'a4' });
    const W = 210, H = 297, L = 14, R = W - 14, TW = R - L;
    const M = n => this.pdfMoney(n);
    const pct = (a, b) => (b ? Math.round(a / b * 100) : 0) + ' %';
    this.pdfHeader(doc, W, true);
    let y = 56;
    const page = need => { if (y + need > H - 22) { this.pdfFooter(doc, W, H); doc.addPage(); y = 20; } };
    const font = (st, sz, rgb) => { doc.setFont('helvetica', st); doc.setFontSize(sz); doc.setTextColor(rgb[0], rgb[1], rgb[2]); };
    const GREEN = [10, 61, 46], GOLD = [168, 129, 26], INK = [40, 50, 45], GREY = [110, 120, 115], RED = [143, 36, 36];
    const title = t => { page(18); font('bold', 13, GREEN); doc.text(this.pt(t), L, y); doc.setDrawColor(197, 155, 39); doc.setLineWidth(0.5); doc.line(L, y + 2, L + 26, y + 2); doc.setLineWidth(0.2); y += 9; };
    const para = (t, sz) => { font('normal', sz || 9.5, INK); const ls = doc.splitTextToSize(this.pt(t), TW); page(ls.length * 4.6 + 2); font('normal', sz || 9.5, INK); doc.text(ls, L, y); y += ls.length * 4.6 + 2; };
    // tableau : colonnes {w, a ('l'|'r'|'c')}, en-tête, lignes, ligne de total facultative, barres facultatives
    const table = (cols, head, rows, opt) => {
      opt = opt || {};
      const rowH = 6.6;
      const drawHead = () => { page(rowH * 2); doc.setFillColor(10, 61, 46); doc.rect(L, y - 4.6, TW, rowH, 'F'); font('bold', 8.5, [255, 255, 255]); let x = L; head.forEach((h, i) => { const c = cols[i]; doc.text(this.pt(h), c.a === 'r' ? x + c.w - 2 : (c.a === 'c' ? x + c.w / 2 : x + 2), y, { align: c.a === 'r' ? 'right' : (c.a === 'c' ? 'center' : 'left') }); x += c.w; }); y += rowH; };
      drawHead();
      rows.forEach((row, ri) => {
        if (y + rowH > H - 22) { this.pdfFooter(doc, W, H); doc.addPage(); y = 20; drawHead(); }
        const tot = opt.total && ri === rows.length - 1;
        if (tot) { doc.setFillColor(251, 243, 220); doc.rect(L, y - 4.6, TW, rowH, 'F'); }
        else if (ri % 2) { doc.setFillColor(250, 248, 242); doc.rect(L, y - 4.6, TW, rowH, 'F'); }
        let x = L;
        row.forEach((v, i) => {
          const c = cols[i];
          if (c.bar) { const val = Number(v) || 0; const bw = opt.max ? Math.max(0, (c.w - 6) * val / opt.max) : 0; doc.setFillColor(c.bar[0], c.bar[1], c.bar[2]); if (bw > 0.3) doc.rect(x + 2, y - 3, bw, 3, 'F'); x += c.w; return; }
          font(tot || (c.bold && !tot) ? 'bold' : 'normal', 9, c.rgb && !tot ? c.rgb : INK);
          doc.text(this.pt(v), c.a === 'r' ? x + c.w - 2 : (c.a === 'c' ? x + c.w / 2 : x + 2), y, { align: c.a === 'r' ? 'right' : (c.a === 'c' ? 'center' : 'left') });
          x += c.w;
        });
        doc.setDrawColor(228, 220, 196); doc.line(L, y + 2, R, y + 2);
        y += rowH;
      });
      y += 4;
    };
    // Titre
    font('bold', 18, [23, 35, 30]); doc.text(this.pt(r.title || 'RAPPORT FINANCIER ' + r.year), W / 2, y, { align: 'center' }); y += 6.5;
    font('normal', 10, GREY); doc.text(this.pt(r.sub || 'Assemblée générale · situation au ' + r.issued), W / 2, y, { align: 'center' }); y += 10;
    // 1. Synthèse
    title('1. Synthèse');
    const BL = r.boxLbl || ['Solde au 1er janvier ' + r.year, 'Recettes ' + r.year, 'Dépenses ' + r.year, 'Solde au ' + r.issuedShort];
    const boxes = [[BL[0], r.opening, GREEN], [BL[1], r.annualIn, [20, 97, 74]], [BL[2], r.annualOut, RED], [BL[3], r.solde, GOLD]];
    const bw = (TW - 9) / 4;
    page(26);
    boxes.forEach((b, i) => { const x = L + i * (bw + 3); doc.setDrawColor(215, 210, 195); doc.rect(x, y - 4, bw, 20, 'S'); doc.setFillColor(b[2][0], b[2][1], b[2][2]); doc.rect(x, y - 4, bw, 1.4, 'F'); font('normal', 7.8, GREY); doc.text(this.pt(b[0]), x + 3, y + 2.5); font('bold', 12, b[2]); doc.text(M(b[1]), x + 3, y + 11); });
    y += 22;
    para((r.resLbl || 'Résultat de l’année') + ' : ' + (r.annualIn - r.annualOut >= 0 ? 'excédent de ' : 'déficit de ') + M(Math.abs(r.annualIn - r.annualOut)) + '.' + (r.showSplit === false ? '' : ' Répartition du solde actuel : ' + M(r.bank) + ' sur le compte LCL et ' + M(r.cash) + ' chez le trésorier (espèces et Wero).'));
    y += 2;
    // 2. Recettes
    title('2. Recettes par caisse');
    const inMax = Math.max(1, ...r.inRows.map(x => x[1]));
    table([{ w: 70 }, { w: 34, a: 'r', bold: true, rgb: [20, 97, 74] }, { w: 22, a: 'r' }, { w: TW - 126, bar: [197, 155, 39] }], ['Caisse', 'Montant', 'Part', ''],
      r.inRows.map(x => [x[0], M(x[1]), pct(x[1], r.annualIn), x[1]]).concat([['Total des recettes', M(r.annualIn), '100 %', 0]]), { total: true, max: inMax });
    if (r.occRows.length) {
      page(28); para('Barkelou par occasion :', 9.5);
      table([{ w: 80 }, { w: 34, a: 'r', rgb: [20, 97, 74] }, { w: 34, a: 'r', rgb: RED }, { w: TW - 148, a: 'r', bold: true }], ['Occasion', 'Collecté', 'Dépensé', 'Solde'], r.occRows.map(x => [x[0], M(x[1]), M(x[2]), M(x[1] - x[2])]));
    }
    // 3. Dépenses
    title('3. Dépenses par caisse');
    const outMax = Math.max(1, ...r.outRows.map(x => x[1]));
    table([{ w: 70 }, { w: 34, a: 'r', bold: true, rgb: RED }, { w: 22, a: 'r' }, { w: TW - 126, bar: [179, 58, 58] }], ['Caisse', 'Montant', 'Part', ''],
      r.outRows.map(x => [x[0], M(x[1]), pct(x[1], r.annualOut), x[1]]).concat([['Total des dépenses', M(r.annualOut), '100 %', 0]]), { total: true, max: outMax });
    if (r.typeRows.length) {
      page(28); para('Par type de dépense :', 9.5);
      table([{ w: 96 }, { w: 40, a: 'r', bold: true }, { w: TW - 136, a: 'r' }], ['Type', 'Montant', 'Part'], r.typeRows.map(x => [x[0], M(x[1]), pct(x[1], r.annualOut)]));
    }
    para(r.fedeTxt); y += 3;
    // 4. Évolution mensuelle
    title('4. Évolution mois par mois');
    const mMax = Math.max(1, ...r.months.map(m => Math.max(m[1], m[2])));
    table([{ w: 40 }, { w: 30, a: 'r', rgb: [20, 97, 74] }, { w: 30, a: 'r', rgb: RED }, { w: 34, a: 'r', bold: true }, { w: (TW - 134) / 2, bar: [20, 97, 74] }, { w: (TW - 134) / 2, bar: [179, 58, 58] }],
      ['Mois', 'Entrées', 'Sorties', 'Solde fin de mois', 'Entrées', 'Sorties'], r.months.map(m => [m[0], m[1] ? M(m[1]) : '-', m[2] ? M(m[2]) : '-', M(m[3]), m[1], m[2]]), { max: mMax });
    if (r.undetailed) para(r.undetailed, 8.5);
    y += 3;
    // 5. Adhérents
    title('5. Adhérents et cotisations');
    table([{ w: 110 }, { w: TW - 110, a: 'r', bold: true }], ['Indicateur', 'Valeur'], r.memberRows);
    // 6. Rendez-vous
    title('6. Rendez-vous et collectes');
    if (r.events.length) table([{ w: 32 }, { w: 64, bold: true }, { w: TW - 96 }], ['Date', 'Rendez-vous', 'Collecte'], r.events);
    else para('Aucun rendez-vous programmé.');
    // 7. Signatures
    page(46); y += 4;
    font('normal', 9.5, INK); doc.text(this.pt('Rapport arrêté à Angers, le ' + r.issued + ', pour présentation à l’Assemblée générale.'), L, y); y += 12;
    [[L, 'Le Trésorier', r.treasurer], [W / 2 + 6, 'Le Président', r.president]].forEach(sg => { font('normal', 9, GREY); doc.text(this.pt(sg[1]), sg[0], y); font('bold', 11, GREEN); doc.text(this.pt(sg[2]), sg[0], y + 6); doc.setDrawColor(200, 195, 180); doc.line(sg[0], y + 22, sg[0] + 70, y + 22); font('normal', 7.5, GREY); doc.text('Signature', sg[0], y + 26); });
    this.pdfFooter(doc, W, H);
    const fname = r.fname || 'rapport-financier-AG-' + r.year + '.pdf';
    const res = this.pdfDeliver(doc, fname, 'Rapport financier ' + (r.fname ? r.sub.toLowerCase() : r.year) + ' du Dahira Fawaa Idou Darayni - Touba Angers.', '', 'download');
    this.audit('Document', res === 'downloaded' ? 'Rapport téléchargé : ' + fname : 'Rapport prêt : ' + fname);
  }

  guideContent(g) {
    const occ = (g.occ || []).join(', ');
    const ex = 'FID-004';
    const kwRows = [['h', 'Caisse', 'Mot-clé à écrire', 'Exemple de libellé']].concat((g.kw || []).map(r => ['r', r.name, r.words, ex + ' ' + r.example]));
    return [
      { t: 'Bienvenue', items: [
        ['p', 'Ce guide explique, simplement, comment fonctionne la plateforme de gestion du Dahira Fawaa Idou Darayni - Touba Angers : ce que vous versez, comment le verser, et comment votre versement est reconnu et enregistré. Gardez-le à portée de main.']] },
      { t: '1. La plateforme en bref', items: [
        ['b', 'Elle enregistre toutes les entrées (vos cotisations) et toutes les sorties (dépenses du Dahira), chacune avec sa date.'],
        ['b', 'Le solde du compte du Dahira est tenu à jour en permanence, sans interruption d’une année à l’autre.'],
        ['b', 'Chaque versement reçoit un numéro de reçu et vous pouvez recevoir le reçu en PDF.'],
        ['b', 'Chaque membre ne voit que ses propres informations ; les bilans du Dahira sont visibles par tous, sans les noms des autres membres.']] },
      { t: '2. Vos cotisations', items: [
        ['bb', 'Mensualité : 10 € par mois, soit 120 € par an. Si vous adhérez en cours d’année, vous payez à partir de votre mois d’inscription (ex. inscrit en septembre : 40 € jusqu’à décembre).'],
        ['bb', g.saas.label + ' : ' + g.saas.salarie + ' € (salarié) ou ' + g.saas.etudiant + ' € (étudiant), avant le ' + g.saasDeadline + '. Vous pouvez payer en plusieurs fois.'],
        ['b', 'Grand Magal de Touba : participations pour l’organisation et le soutien du Grand Magal.'],
        ['b', 'Jayanté & entraide : dons volontaires, solidarité et aides d’urgence aux membres, tout ce qui découle de la bonne volonté des membres.'],
        ['b', 'Barkelou : ' + occ + '…'],
        ['p', 'Un rendez-vous peut avoir un objectif collectif ou une part individuelle fixée par le bureau : votre espace personnel vous indique alors votre part, ce que vous avez versé et ce qu’il reste.']] },
      { t: '3. Comment payer', items: [
        ['b', 'Par virement sur le compte du Dahira (titulaire FAWAA IDOU DARAYNI, LCL) : IBAN FR98 3000 2051 3700 0011 7168 B41 · BIC CRLYFRPP. C’est le moyen le plus simple, il est reconnu automatiquement.'],
        ['b', 'Par Wero, depuis l’application de votre banque, vers le numéro du trésorier : 06 51 59 40 35. Indiquez votre matricule et la caisse dans le message.'],
        ['b', 'En espèces auprès du trésorier, lors des séances : précisez-lui la caisse (et l’occasion pour Barkelou) ; il enregistre aussitôt et vous remet votre reçu.']] },
      { t: '4. Le libellé de votre virement : les mots-clés', items: [
        ['p', 'La plateforme lit le libellé (le motif) de votre virement pour savoir qui a payé et pour quelle caisse. Écrivez toujours, dans cet ordre :'],
        ['bb', 'VOTRE MATRICULE  +  LE MOT-CLÉ DE LA CAISSE  (+ l’occasion pour Barkelou)'],
        ['p', 'Votre matricule (ex. ' + ex + ') figure sur tous vos reçus. Sans matricule, la plateforme vous reconnaît quand même grâce à votre prénom et nom, au compte (RIB) d’où part le virement, ou à votre numéro de téléphone écrit dans le libellé.']].concat(kwRows).concat([
        ['p', 'Occasions Barkelou, à ajouter après BARKELOU : ' + (g.occWords || 'RAMADAN / NDOGOU, LAYLATOUL QADR, KAZU RAJAB, POROKHANE, KHASSIDA, GAMOU') + '.'],
        ['b', 'Un virement = une seule caisse. Pour payer deux caisses, faites deux virements (ou demandez au trésorier).'],
        ['b', 'Majuscules ou minuscules, avec ou sans accents : tout est reconnu (Magal, MAGAL, magal).'],
        ['b', 'Sans mot-clé, le virement est rangé en mensualité. En cas d’erreur, le trésorier peut corriger : rien n’est perdu.']]) },
      { t: '5. Vos reçus et vos rappels', items: [
        ['b', 'Chaque versement reçoit un numéro (REC-' + g.year + '-0001, REC-' + g.year + '-0002…) et un reçu PDF, envoyé par WhatsApp sur demande.'],
        ['b', 'Vous pouvez demander à tout moment votre récapitulatif de l’année : total par caisse et situation de vos mensualités.'],
        ['b', 'Avant les grands rendez-vous (Magal, Saas KST…), un rappel est envoyé 3 mois, 2 mois et 1 mois avant, puis la veille.'],
        ['b', 'En cas de retard de mensualité, un petit rappel vous est adressé. Un retard d’une année passe en arriéré : vos versements suivants le règlent en premier.']] },
      { t: '6. Votre espace personnel', items: [
        ['p', 'Bientôt, vous pourrez vous connecter avec votre numéro de téléphone et un code reçu par SMS. Vous y verrez :'],
        ['b', 'vos versements par caisse et votre total de l’année ;'],
        ['b', 'le calendrier de vos mensualités (payé, à régler, à venir) et vos reçus à télécharger ;'],
        ['b', 'votre part pour les rendez-vous (Saas, Magal…) : versé et reste à verser ;'],
        ['b', 'les documents du Dahira : bilans, journal de trésorerie avec le solde à jour, fiche pratique et ce guide.'],
        ['p', 'Astuce : installez la plateforme sur votre téléphone comme une application. Sur Android, touchez « Installer l’application » ; sur iPhone, touchez Partager puis « Sur l’écran d’accueil ».']] },
      { t: '7. Questions fréquentes', items: [
        ['bb', 'J’ai oublié le mot-clé ou je me suis trompé de caisse ?'],
        ['p', 'Prévenez le trésorier : il corrige l’opération, et votre reçu est mis à jour.'],
        ['bb', 'Je suis étudiant, quel tarif pour la Saas ?'],
        ['p', 'Le tarif étudiant (' + g.saas.etudiant + ' €) s’applique : signalez votre statut au trésorier.'],
        ['bb', 'Puis-je payer en plusieurs fois ?'],
        ['p', 'Oui, pour toutes les caisses. Chaque versement est ajouté à votre total.'],
        ['bb', 'J’ai changé de numéro de téléphone ?'],
        ['p', 'Donnez le nouveau numéro au trésorier : c’est lui qui vous permettra de vous connecter et de recevoir les rappels.']] },
      { t: '8. Contacts du bureau', items: [
        ['b', 'Président : ' + g.bureau.president + ' · 06 73 47 78 55'],
        ['b', 'Trésorier : 06 51 59 40 35 (aussi pour Wero)'],
        ['b', 'Administrateur : ' + g.bureau.admin + ' · 07 53 11 39 14']] }
    ];
  }

  makeGuide(g, mode) {
    const J = this.pdfLib();
    if (!J) { this.notify('Le guide PDF se télécharge depuis le site de production.'); return; }
    const doc = new J({ unit: 'mm', format: 'a4' });
    const W = 210, H = 297, L = 16, TW = W - 32;
    this.pdfHeader(doc, W);
    let y = 54;
    const page = need => { if (y + need > H - 22) { this.pdfFooter(doc, W, H); doc.addPage(); y = 20; } };
    const title = t => { page(16); doc.setTextColor(10, 61, 46); doc.setFont('helvetica', 'bold'); doc.setFontSize(13); doc.text(this.pt(t), L, y); doc.setDrawColor(197, 155, 39); doc.setLineWidth(0.4); doc.line(L, y + 2, L + 24, y + 2); doc.setLineWidth(0.2); y += 9; };
    const para = t => { doc.setTextColor(40, 50, 45); doc.setFont('helvetica', 'normal'); doc.setFontSize(10); const lines = doc.splitTextToSize(this.pt(t), TW); page(lines.length * 5); doc.setTextColor(40, 50, 45); doc.setFont('helvetica', 'normal'); doc.setFontSize(10); doc.text(lines, L, y); y += lines.length * 5 + 2; };
    const bullet = (b, t) => { doc.setFontSize(10); const lines = doc.splitTextToSize(this.pt(t), TW - 6); page(lines.length * 5 + 1); doc.setFontSize(10); doc.setTextColor(168, 129, 26); doc.setFont('helvetica', 'bold'); doc.text('•', L + 1, y); doc.setTextColor(40, 50, 45); doc.setFont('helvetica', b ? 'bold' : 'normal'); doc.text(lines, L + 6, y); y += lines.length * 5 + 1.5; };
    doc.setTextColor(23, 35, 30); doc.setFont('helvetica', 'bold'); doc.setFontSize(18);
    doc.text(this.pt('GUIDE DE L’ADHÉRENT'), W / 2, y, { align: 'center' }); y += 7;
    doc.setTextColor(110, 120, 115); doc.setFont('helvetica', 'normal'); doc.setFontSize(10);
    doc.text(this.pt('Comment fonctionne la plateforme du Dahira · ' + g.year), W / 2, y, { align: 'center' }); y += 12;
    this.guideContent(g).forEach(sec => {
      title(sec.t);
      sec.items.forEach(it => {
        if (it[0] === 'p') para(it[1]);
        else if (it[0] === 'h' || it[0] === 'r') {
          const cw = [42, 62, TW - 104], head = it[0] === 'h';
          doc.setFontSize(9.5); doc.setFont('helvetica', head ? 'bold' : 'normal');
          const cells = [it[1], it[2], it[3]].map((t, i) => doc.splitTextToSize(this.pt(t), cw[i] - 4));
          const h = Math.max(...cells.map(c => c.length)) * 4.6 + 3;
          page(h + 1); doc.setFontSize(9.5); doc.setFont('helvetica', head ? 'bold' : 'normal');
          if (head) { doc.setFillColor(10, 61, 46); doc.rect(L, y - 4.5, TW, h, 'F'); doc.setTextColor(255, 255, 255); }
          else { doc.setDrawColor(228, 220, 196); doc.rect(L, y - 4.5, TW, h); doc.setTextColor(40, 50, 45); }
          let x = L + 2;
          cells.forEach((c, i) => { if (!head) doc.setFont('helvetica', i === 1 ? 'bold' : 'normal'); if (!head && i === 1) doc.setTextColor(122, 92, 15); else if (!head) doc.setTextColor(40, 50, 45); doc.text(c, x, y); x += cw[i]; });
          y += h; if (it[0] === 'r' && false) y += 0;
        } else bullet(it[0] === 'bb', it[1]);
      });
      y += 1;
    });
    y += 4; page(14);
    doc.setTextColor(10, 61, 46); doc.setFont('helvetica', 'italic'); doc.setFontSize(10.5);
    doc.text(this.pt('Qu’Allah agrée vos efforts. Jërëjëf !'), W / 2, y, { align: 'center' });
    this.pdfFooter(doc, W, H);
    const res = this.pdfDeliver(doc, 'guide-adherent-dahira.pdf', 'Assalamou alaykoum. Voici le guide de la plateforme du Dahira Fawaa Idou Darayni - Touba Angers : cotisations, paiement, reçus et rappels. Jërëjëf !', '', mode);
    this.notify(res === 'downloaded' ? 'Guide téléchargé : guide-adherent-dahira.pdf' : (res === 'shared' ? 'Choisissez WhatsApp pour envoyer le guide.' : 'Guide téléchargé : joignez-le dans WhatsApp qui vient de s’ouvrir.'));
  }

  renderVals() {
    this.protoSave();
    const s = this.state;
    const today = this.today;
    // Connexion par téléphone désactivée pour le moment : passer à true pour réactiver l'écran de connexion.
    const LOGIN_ENABLED = false;
    this._loginEnabled = LOGIN_ENABLED;
    // Sans connexion : chaque appareil choisit qui l'utilise (par défaut l'administrateur), pour l'historique et l'en-tête.
    // La secrétaire générale voit uniquement ses propres cotisations (comme un membre) et tous les documents administratifs.
    const secM = s.members.find(m => /adji fatou/i.test(m.first || '') && /mbaye/i.test(m.last || ''));
    const user = s.smsUser && s.smsUser.memberId != null ? { role: 'membre', memberId: Number(s.smsUser.memberId) } : LOGIN_ENABLED ? s.user : (/^m:\d+$/.test(s.actingRole || '') ? { role: 'membre', memberId: Number(s.actingRole.slice(2)) } : s.actingRole === 'secretaire' ? { role: 'membre', sub: 'secretaire', memberId: secM ? secM.id : null } : { role: s.actingRole || 'admin', memberId: null });
    const isSecretary = !!user && user.sub === 'secretaire';
    const isStaff = !!user && user.role !== 'membre';
    const isMember = !!user && user.role === 'membre';
    const isSec = !!user && user.sub === 'secretaire';
    const canSeeOps = isStaff || isSec;
    const F = {
      mens: { name: 'Mensualités', short: 'Mensualité', color: '#14614a', soft: '#e3f0e8', fg: '#0f4a38', goal: 14400, icon: 'M4 6h16v14H4z M4 10h16 M9 3v5 M15 3v5', help: '10 € par mois. Adhérent depuis janvier : 120 € pour l’année. Adhésion en cours d’année : 10 € par mois, du mois d’inscription jusqu’à décembre (ex. inscrit en septembre = 40 €).' },
      magal: { name: 'Grand Magal de Touba', short: 'Grand Magal', color: '#a8811a', soft: '#fbf3dc', fg: '#5c450b', goal: 8000, icon: 'M6 21V10a6 6 0 0 1 12 0v11 M3 21h18 M12 4V2 M10 21v-5a2 2 0 0 1 4 0v5', help: 'Uniquement les participations destinées à l’organisation ou au soutien du Grand Magal.' },
      kst: { name: 'Keur Serigne Touba', short: 'Keur Serigne Touba', color: '#2f6f8f', soft: '#e1edf3', fg: '#1f4f66', goal: 5000, icon: 'M3 10l9-6 9 6 M5 10v10 M19 10v10 M9 10v10 M15 10v10 M3 21h18', help: 'Les contributions pour le projet Keur Serigne Touba, le Daara et l’entretien des locaux.' },
      jay: { name: 'Jayanté & entraide', short: 'Jayanté', color: '#8a4f7d', soft: '#f2e5ef', fg: '#6b3a60', goal: 1500, icon: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z', help: 'Les dons volontaires, la solidarité et les aides d’urgence aux membres : tout ce qui découle de la bonne volonté des membres.' },
      bark: { name: 'Barkelou', short: 'Barkelou', color: '#4b5aa8', soft: '#e6e9f6', fg: '#323f86', goal: 0, icon: 'M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2z M22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z', help: 'Ramadan / Ndogou, Laylatoul Qadr, Kazu Rajab, Magal de Porokhane, Journée Khassidas, Gamou, Autres : contribution Gamou Tidianes, parrainage étudiants, caisse de solidarité…' },
    };
    // « Autres / à répartir » : versements sans libellé reconnu, en attente que le trésorier les répartisse après échange avec la personne.
    F.att = { name: 'Autres · à répartir', short: 'À répartir', color: '#7a6f5a', soft: '#f1ece0', fg: '#5c5240', goal: 0, icon: 'M12 8v4l3 2 M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z', help: 'Versements sans libellé : le trésorier les répartit dans la bonne caisse après avoir consulté la personne.' };
    const keys = ['mens', 'magal', 'kst', 'jay', 'bark'];
    const allKeys = keys.concat('att');
    const EXP = {
      magal: { label: 'Grand Magal', color: '#a8811a', soft: '#fbf3dc', fg: '#5c450b' },
      kst: { label: 'Keur Serigne Touba', color: '#2f6f8f', soft: '#e1edf3', fg: '#1f4f66' },
      jay: { label: 'Jayanté & entraide', color: '#8a4f7d', soft: '#f2e5ef', fg: '#6b3a60' },
      bark: { label: 'Barkelou', color: '#4b5aa8', soft: '#e6e9f6', fg: '#323f86' },
      fede: { label: 'Fédération', color: '#9a5b2a', soft: '#f6e9dd', fg: '#6a3c17' },
      autres: { label: 'Autres / fonctionnement', color: '#5b6b63', soft: '#ecebe6', fg: '#3e4a44' }
    };
    const expKeys = ['magal', 'kst', 'jay', 'bark', 'fede', 'autres'];
    // Occasions Barkelou : séances et autres événements suivis dans la caisse Barkelou.
    const occN = v => (!v || v === 'Séance Barkelou' ? 'Barkelou' : (['Autre', 'Gamou Tidianes', 'Parrainage étudiants', 'Caisse de solidarité'].indexOf(v) >= 0 ? 'Autres' : v));
    const OCC_DEF = ['Barkelou', 'Ramadan / Ndogou', 'Laylatoul Qadr', 'Kazu Rajab', 'Magal de Porokhane', 'Journée Khassidas', 'Gamou'];
    const OCC_KW = { 'Ramadan / Ndogou': ['RAMADAN', 'NDOGOU', 'NDOGU', 'IFTAR'], 'Laylatoul Qadr': ['LAYLATOUL', 'LAYLATUL', 'QADR', 'KADRI', 'QADRI'], 'Kazu Rajab': ['KAZU', 'KAZOU', 'RAJAB'], 'Magal de Porokhane': ['POROKHANE', 'POROKHAN'], 'Journée Khassidas': ['KHASSIDA', 'KHASSIDAS', 'JOURNEE KHASSIDA'], 'Autres': ['TIDIANE', 'TIDIANES', 'TIDJANE', 'TIJANE', 'PARRAINAGE', 'PARRAIN', 'FILLEUL', 'SOLIDARITE'], 'Gamou': ['GAMOU', 'MAWLID', 'MAOULOUD'] };
    const occCustom = (s.barkOccs || []).filter(o => OCC_DEF.indexOf(o) < 0);
    const OCC_LIST = OCC_DEF.concat(occCustom, ['Autres']);
    const occNorm = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();
    const occFromText = txt => {
      const T = occNorm(txt);
      for (const o of occCustom) { const w = occNorm(o); if (w.length >= 3 && T.includes(w)) return o; }
      for (const o of Object.keys(OCC_KW)) if (OCC_KW[o].some(w => T.includes(w))) return o;
      return '';
    };
    const fundLbl = o => F[o.fund].short + (o.fund === 'bark' && occN(o.occ) !== 'Barkelou' ? ' · ' + occN(o.occ) : '');
    const expLbl = x => EXP[x.fund].label + (x.fund === 'bark' && occN(x.occ) !== 'Barkelou' ? ' · ' + occN(x.occ) : '');
    const inRange = (d, a, b) => (!a || d >= a) && (!b || d <= b);
    let curM = 10;
    try { curM = new Date(today + 'T12:00:00').getMonth(); } catch (e) {}
    const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
    const todayYear = Number(today.slice(0, 4));
    const Y = s.year || todayYear;
    const curMEx = Y < todayYear ? 11 : (Y > todayYear ? -1 : curM);
    const fedeExp = s.expenses.filter(x => !x.cancelled && x.fund === 'fede' && String(x.year || x.date.slice(0, 4)) === String(Y));
    // Fédération : un virement annuel (cotisation de l'année).
    const fedeLast = fedeExp.slice().sort((a, b) => b.date.localeCompare(a.date))[0];
    const fedePaid = fedeExp.length > 0;
    const fedeAll = s.expenses.filter(x => !x.cancelled && x.fund === 'fede').slice().sort((a, b) => b.date.localeCompare(a.date))[0];
    const DUE = m => {
      const j = m.joinYear === Y ? (m.joinMonth || 0) : ((m.joinYear || 0) > Y ? 12 : 0);
      const annual = 10 * (12 - j);
      const expected = Math.max(0, 10 * (curMEx - j + 1));
      const arrears = m.arrears || 0;
      return { join: j, annual, expected, arrears, reste: Math.max(0, annual - m.mens), late: m.mens < expected || arrears > 0, solde: m.mens >= annual && !arrears, advance: arrears ? 0 : Math.max(0, Math.min(m.mens, annual) - expected), credit: Math.max(0, m.mens - annual) };
    };
    const applyPay = (x, fund, amt) => {
      if (fund !== 'mens' || !(x.arrears > 0)) return Object.assign({}, x, { [fund]: (x[fund] || 0) + amt });
      const toArr = Math.min(x.arrears, amt);
      return Object.assign({}, x, { arrears: x.arrears - toArr, mens: x.mens + amt - toArr });
    };
    const unPay = (x, o) => {
      if (o.fund !== 'mens') return Object.assign({}, x, { [o.fund]: Math.max(0, (x[o.fund] || 0) - o.amount) });
      const ta = o.toArr || 0;
      return Object.assign({}, x, { mens: Math.max(0, (x.mens || 0) - (o.amount - ta)), arrears: (x.arrears || 0) + ta });
    };
    const statusOf = m => { const d = DUE(m); return d.late ? ['En retard', '#fdeaea', '#8f2424'] : (d.solde ? ['Soldé ' + Y + (d.credit ? ' + avance' : ''), '#fbf3dc', '#5c450b'] : (d.advance ? ['En avance', '#e1edf3', '#1f4f66'] : ['À jour', '#e3f0e8', '#0f4a38'])); };
    const eur = n => Number(n).toLocaleString('fr-FR', { maximumFractionDigits: 2 }) + ' €';
    const fdate = d => { try { return new Date(d + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return d; } };
    const pad = (n, w) => String(n).padStart(w, '0');
    const matOf = m => 'FID-' + pad(m ? m.id : 0, 3);
    const matById = id => matOf(s.members.find(x => x.id === id) || { id });
    const yearOf = o => String(o.year || (o.date ? o.date.slice(0, 4) : Y));
    const keyOf = o => yearOf(o) + '-' + o.n;
    const rec = (n, d, y) => 'REC-' + (y || (d ? d.slice(0, 4) : Y)) + '-' + pad(n, 4);
    const dep = (n, d, y) => 'DEP-' + (y || (d ? d.slice(0, 4) : Y)) + '-' + pad(n, 4);
    const bind = key => e => this.setState({ [key]: e.target.value });
    const on = { background: '#0a3d2e', color: '#ffffff', border: '1px solid #0a3d2e', weight: 800 };
    const chip = active => active
      ? 'background: #0a3d2e; color: #ffffff; border: 1px solid #0a3d2e; font-weight: 800'
      : 'background: #ffffff; color: #17231e; border: 1px solid #d8cfb4; font-weight: 600';

    const openTx = id => this.setState({ txExtName: '', modal: 'tx', txOcc: 'Barkelou', txOccTouched: false, txFundTouched: false, txKwHint: '', txEdit: null, txConfirm: false, txMember: String(id || (s.members[0] && s.members[0].id) || ''), txAmount: '', txFund: 'mens', txMode: 'Virement', txDate: today, txNote: '', txError: '' });

    const tabDefs = [
      ['accueil', 'Accueil', 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z'],
      ['adh', 'Adhérents', 'M9 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6 M16 4.5a3.5 3.5 0 0 1 0 7 M21.5 20c0-2.8-1.6-4.9-4-5.7'],
      ['cot', 'Cotisations & entrées', 'M12 19V5 M5 12l7-7 7 7'],
      ['dep', 'Dépenses & sorties', 'M12 5v14 M5 12l7 7 7-7'],
      ['doc', 'Documents & bilans', 'M7 3h7l5 5v13H7z M14 3v5h5 M10 13h6 M10 17h6'],
      ['biblio', 'Bibliothèque', 'M4 19.5V5a2 2 0 0 1 2-2h5v18H6a2 2 0 0 1-2-1.5z M11 3h7a2 2 0 0 1 2 2v14.5a1.5 1.5 0 0 1-1.5 1.5H11 M14 7h3 M14 11h3'],
      ['fiche', 'Fiche pratique', 'M4 5a2 2 0 0 1 2-2h12v18H6a2 2 0 0 1-2-2z M8 7h6 M8 11h6']
    ];
    const tabs = (isStaff ? tabDefs : [['moi', 'Mon espace', 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21c0-4 3.6-7 8-7s8 3 8 7']].concat(tabDefs.filter(t => (t[0] === 'doc' && isSec) || t[0] === 'fiche' || t[0] === 'biblio' || (isSec && (t[0] === 'accueil' || t[0] === 'cot' || t[0] === 'dep'))))).map(t => ({
      label: t[1], icon: t[2], pressed: String(s.tab === t[0]),
      style: s.tab === t[0]
        ? 'background: #c59b27; color: #0a3d2e; border: 1px solid #c59b27; font-weight: 800'
        : 'background: rgba(255,255,255,0.08); color: #ffffff; border: 1px solid rgba(197,155,39,0.3); font-weight: 700',
      go: () => this.setState({ tab: t[0] })
    }));

    const longD = d => { try { return new Date(d + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return d; } };
    const TREASURER = 'Alioune SENE';
    /* Saas Keur Serigne Touba (affiche de la Commission finance) : montant fixé par statut, date limite */
    const saasEv = (s.events || []).find(e => e.id === 2);
    const numOr = (v, d) => (v === '' || v == null || isNaN(Number(v)) ? d : Number(v));
    const SAAS = { label: 'Saas Keur Serigne Touba', salarie: numOr(saasEv && saasEv.indivSal, 250), etudiant: numOr(saasEv && saasEv.indivEtu, 150), startYear: 2026, deadline: saasEv ? saasEv.date : '2027-01-31', poster: 'affiches/saas-kst-2027.jpg' };
    const kstDue = m => (m && m.goals && m.goals.kst > 0 ? m.goals.kst : (m.student ? SAAS.etudiant : SAAS.salarie));
    const kstPaid = m => (m.kst || 0) + (s.archives || []).filter(a => a.year >= SAAS.startYear).reduce((t, a) => { const x = a.members.find(mm => mm.id === m.id); return t + (x ? (x.kst || 0) : 0); }, 0);
    const kstLeft = m => Math.max(0, kstDue(m) - kstPaid(m));
    const saasDue = s.members.reduce((a, m) => a + kstDue(m), 0);
    const saasPaid = s.members.reduce((a, m) => a + Math.min(kstPaid(m), kstDue(m)), 0);
    const saasDeadlineTxt = longD(SAAS.deadline);
    const ft = Object.assign({ mens: 0, magal: 0, kst: 0, jay: 0, bark: 0 }, s.fundTotals);
    // Objectifs de l'année : mensualités = 10 € × mois dus de chaque adhérent ; KST = objectif du Saas ; les autres sont fixés par le bureau.
    const FG = Object.assign({}, s.fundGoals || {});
    // Parts individuelles (par adhérent) fixées par le bureau : salarié / étudiant. Mensualités = 120 € ; KST = parts du Saas.
    const FP = Object.assign({}, s.fundParts || {});
    const partOf = (m, k) => { if (k === 'mens') return null; if (m && m.goals && m.goals[k] > 0) return m.goals[k]; if (k === 'kst') return kstDue(m); const p = FP[k]; if (!p) return 0; return (m && m.student ? (p.etu || p.sal || 0) : (p.sal || 0)); };
    const sumParts = k => s.members.reduce((t, m) => t + (partOf(m, k) || 0), 0);
    const goalOfFund = { mens: s.members.length * 120, kst: FG.kst || 0, magal: FG.magal || 0, jay: FG.jay || 0, bark: FG.bark || 0 };
    ['kst', 'magal', 'jay', 'bark'].forEach(k => { if (!goalOfFund[k] && sumParts(k)) goalOfFund[k] = sumParts(k); });
    // Deux niveaux d'objectif : global (pour la caisse) et par tête (salarié / étudiant).
    const PARTS = { kst: { sal: SAAS.salarie, etu: SAAS.etudiant } };
    ['magal', 'jay', 'bark'].forEach(k => { if (FP[k] && (FP[k].sal || FP[k].etu)) PARTS[k] = FP[k]; });
    const partsTxtOf = k => (k === 'mens' ? 'Par tête : 120 € par an, salarié comme étudiant' : (PARTS[k] ? 'Par tête : salarié ' + eur(PARTS[k].sal || PARTS[k].etu) + ' · étudiant ' + eur(PARTS[k].etu || PARTS[k].sal) : 'Par tête : à définir'));
    const goalNote = { mens: '120 € par adhérent', kst: 'fixé par le bureau', magal: 'fixé par le bureau', jay: 'fixé par le bureau', bark: 'fixé par le bureau' };
    ['magal', 'jay', 'bark'].forEach(k => { if (!FG[k] && sumParts(k)) goalNote[k] = 'somme des parts individuelles'; if (FP[k] && FP[k].sal) goalNote[k] += ' · part ' + eur(FP[k].sal) + (FP[k].etu && FP[k].etu !== FP[k].sal ? ' / étudiant ' + eur(FP[k].etu) : ''); });
    const funds = keys.map(k => ({
      key: k, name: F[k].name, color: F[k].color, soft: F[k].soft, icon: F[k].icon, help: F[k].help,
      amount: eur(ft[k]), goalTxt: eur(goalOfFund[k] || 0), hasGoal: (goalOfFund[k] || 0) > 0, pct: goalOfFund[k] ? Math.min(100, Math.round(ft[k] / goalOfFund[k] * 100)) : 0,
      pctTxt: goalOfFund[k] ? Math.round(ft[k] / goalOfFund[k] * 100) + ' %' : '', goalLineTxt: goalOfFund[k] ? 'Objectif global : ' + eur(goalOfFund[k]) + (k !== 'mens' && !FG[k] ? ' (somme des parts)' : '') : 'Objectif global à définir par le bureau',
      partsTxt: partsTxtOf(k),
      barColor: goalOfFund[k] && ft[k] >= goalOfFund[k] ? '#c59b27' : F[k].color,
      canEdit: isStaff && k !== 'mens', editing: isStaff && k !== 'mens' && s.goalEdit === k, notEditing: !(isStaff && k !== 'mens' && s.goalEdit === k),
      editLbl: goalOfFund[k] ? 'Modifier' : 'Définir', editAria: (goalOfFund[k] ? 'Modifier' : 'Définir') + ' l’objectif ' + F[k].name,
      draft: s.goalEdit === k ? (s.goalDraft || '') : '', onDraft: e => this.setState({ goalDraft: e.target.value }),
      hasParts: k === 'kst' || k === 'magal' || k === 'jay' || k === 'bark', partSal: s.goalEdit === k ? (s.partSalDraft || '') : '', partEtu: s.goalEdit === k ? (s.partEtuDraft || '') : '',
      onPartSal: e => this.setState({ partSalDraft: e.target.value }), onPartEtu: e => this.setState({ partEtuDraft: e.target.value }),
      startEdit: () => this.setState({ goalEdit: k, goalDraft: FG[k] ? String(FG[k]) : '', partSalDraft: PARTS[k] && PARTS[k].sal ? String(PARTS[k].sal) : '', partEtuDraft: PARTS[k] && PARTS[k].etu ? String(PARTS[k].etu) : '' }),
      cancelEdit: () => this.setState({ goalEdit: null, goalDraft: '' }),
      saveEdit: () => { this.setGoal(k, this.state.goalDraft); if (k === 'magal' || k === 'jay' || k === 'bark' || k === 'kst') this.setParts(k, this.state.partSalDraft, this.state.partEtuDraft); this.setState({ goalEdit: null, goalDraft: '' }); },
      hasSaas: k === 'kst', saasTxt: k === 'kst' ? 'Saas : ' + eur(saasPaid) + ' / ' + eur(saasDue) + ' · avant le ' + fdate(SAAS.deadline) : '',
      go: () => this.setState({ tab: 'cot', opFund: k, opSearch: '', opMode: 'all' }),
      pressed: String(s.opFund === k),
      cardStyle: s.opFund === k ? 'background: ' + F[k].soft + '; border: 2px solid ' + F[k].color : 'background: #ffffff; border: 1px solid #e4dcc4',
      filterTxt: s.opFund === k ? '✓ Journal filtré' : 'Voir dans le journal',
      filter: () => this.setState({ opFund: s.opFund === k ? 'all' : k, page: 0 })
    }));

    const RGB = { mens: [20, 97, 74], magal: [168, 129, 26], kst: [47, 111, 143], jay: [138, 79, 125], bark: [75, 90, 168] };
    const receiptOf = o => {
      const m = s.members.find(x => x.id === o.memberId);
      return { ref: rec(o.n, o.date, o.year), name: o.name, first: m ? salutOf(m.first, m.sex) : o.name.split(' ')[0], mat: o.memberId ? matById(o.memberId) : (o.ext === 'fede' ? 'Fédération' : 'Non-adhérent'), fund: F[o.fund].name + (o.fund === 'bark' && occN(o.occ) !== 'Barkelou' ? ' - ' + occN(o.occ) : ''), mode: o.mode, date: longD(o.date), note: o.note || '', amount: o.amount, phone: m ? m.phone : '', issued: longD(today), treasurer: TREASURER };
    };
    const recapOf = m => {
      const d = DUE(m);
      const ops = s.ops.filter(o => !o.cancelled && o.memberId === m.id && yearOf(o) === String(Y)).slice().sort((a, b) => a.date.localeCompare(b.date));
      const total = m.mens + m.magal + m.kst + m.jay + (m.bark || 0);
      return {
        year: String(Y), name: m.first + ' ' + m.last, first: salutOf(m.first, m.sex), mat: matOf(m), phone: m.phone, issued: longD(today), treasurer: TREASURER,
        cards: keys.map(k => ({ name: F[k].short, amount: m[k] || 0, rgb: RGB[k] })),
        total,
        dueLine: 'dû ' + eur(d.annual) + (d.join ? ' (adhésion en ' + MOIS[d.join] + ')' : ' (10 € × 12 mois)') + ', versé ' + eur(m.mens) + (d.arrears ? ', arriéré ' + (Y - 1) + ' ' + eur(d.arrears) : ''),
        statusLine: d.late ? 'Reste à régler : ' + eur(d.reste + d.arrears) : (d.solde ? 'Année ' + Y + ' soldée' : 'À jour · reste ' + eur(d.reste) + ' d’ici décembre'),
        lines: ops.map(o => ({ date: fdate(o.date), ref: rec(o.n, o.date, o.year), fund: fundLbl(o), mode: o.mode, amount: o.amount }))
      };
    };
    const opView = o => ({ pdf: () => this.makeReceipt(receiptOf(o), 'download'), share: () => this.makeReceipt(receiptOf(o), 'share'), ref: rec(o.n, o.date, o.year), date: fdate(o.date), who: o.name + (o.ext === 'fede' ? ' (fédération)' : (o.ext ? ' (non-adhérent)' : '')), fund: fundLbl(o), bg: F[o.fund].soft, fg: F[o.fund].fg, mode: o.mode, amount: '+ ' + eur(o.amount), note: o.note || '—' });
    const recentOps = s.ops.filter(o => !o.cancelled).slice(0, 5).map(opView);

    // Adhérents inactifs : aucune participation depuis 12 mois (ils sortent de la liste, sans être effacés).
    const cutISO = (() => { const d = new Date(); d.setFullYear(d.getFullYear() - 1); return d.toISOString().slice(0, 10); })();
    const lastPay = {};
    s.ops.forEach(o => { if (!o.cancelled && o.memberId && (!lastPay[o.memberId] || o.date > lastPay[o.memberId])) lastPay[o.memberId] = o.date; });
    const isInactive = m => {
      const joined = new Date(m.joinYear || 2000, m.joinMonth || 0, 1).toISOString().slice(0, 10);
      if (joined > cutISO) return false;
      if (m.reinstated && m.reinstated > cutISO) return false;
      if ((m.mens || 0) + (m.magal || 0) + (m.kst || 0) + (m.jay || 0) + (m.bark || 0) > 0) return false;
      if (lastPay[m.id] && lastPay[m.id] > cutISO) return false;
      return true;
    };
    const inactiveMembers = s.members.filter(isInactive);
    const actM = inactiveMembers.length ? s.members.filter(m => !isInactive(m)) : s.members;
    // Objectif des mensualités = nombre d'adhérents actifs × 120 € (10 € × 12 mois).
    if (actM.length !== s.members.length) {
      goalOfFund.mens = actM.length * 120;
      const fm = funds.find(x => x.key === 'mens');
      if (fm) Object.assign(fm, { goalTxt: eur(goalOfFund.mens), pct: Math.min(100, Math.round(ft.mens / goalOfFund.mens * 100)), pctTxt: Math.round(ft.mens / goalOfFund.mens * 100) + ' %', goalLineTxt: 'Objectif global : ' + eur(goalOfFund.mens) + ' (' + actM.length + ' adhérents actifs × 120 €)', barColor: ft.mens >= goalOfFund.mens ? '#c59b27' : F.mens.color });
    }
    const lateMembers = actM.filter(m => DUE(m).late);
    const DEFAULT_TPL = 'Assalamou alaykoum {prenom}. Petit rappel du Dahira Fawaa Idou Darayni - Touba Angers : votre cotisation mensuelle ({mois}) reste à régler, soit {montant}. Vous pouvez payer par virement (indiquez votre matricule {matricule}), Wero ou en espèces auprès du trésorier. Jërëjëf !';
    const tpl = s.relTemplate == null ? DEFAULT_TPL : s.relTemplate;
    const listFr = a => a.length <= 1 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' et ' + a[a.length - 1];
    const lateInfo = m => {
      const d = DUE(m);
      const due = Math.max(0, d.expected - m.mens) + d.arrears;
      const first = d.join + Math.floor(m.mens / 10);
      const months = [];
      if (d.arrears) months.push('arriéré ' + (Y - 1) + ' (' + eur(d.arrears) + ')');
      for (let i = first; i <= curMEx; i++) months.push(MOIS[i]);
      return { due, months, monthsTxt: listFr(months) };
    };
    const fillTpl = m => {
      const li = lateInfo(m);
      return tpl.split('{prenom}').join(salutOf(m.first, m.sex)).split('{montant}').join(eur(li.due)).split('{mois}').join(li.monthsTxt).split('{matricule}').join(matOf(m));
    };
    const intl = p => { let d = String(p || '').replace(/\D/g, ''); if (d.startsWith('0')) d = '33' + d.slice(1); return d; };
    const lateTotal = lateMembers.reduce((a, m) => a + lateInfo(m).due, 0);
    const lateList = lateMembers.slice(0, 5).map(m => ({ name: m.first + ' ' + m.last, due: eur(lateInfo(m).due) + ' · ' + lateInfo(m).monthsTxt, pay: () => openTx(m.id) }));
    const isK = s.relKind === 'kst';
    const kLate = actM.filter(m => kstLeft(m) > 0);
    const DEFAULT_KST_TPL = 'Assalamou alaykoum {prenom}. Saas Keur Serigne Touba : il vous reste {montant} à verser (tarif {tarif} : {total}) avant le {date}. Virement (matricule {matricule}), Wero ou espèces auprès du trésorier. Jërëjëf !';
    const tplK = s.relTplKst == null ? DEFAULT_KST_TPL : s.relTplKst;
    const fillK = m => tplK.split('{prenom}').join(salutOf(m.first, m.sex)).split('{montant}').join(eur(kstLeft(m))).split('{tarif}').join(m.student ? 'étudiant' : 'salarié').split('{total}').join(eur(kstDue(m))).split('{date}').join(saasDeadlineTxt).split('{matricule}').join(matOf(m));
    const relList = isK ? kLate : lateMembers;
    const sentMap = isK ? s.relSentKst : s.relSent;
    const relTotal = isK ? kLate.reduce((a, m) => a + kstLeft(m), 0) : lateTotal;
    const relRows = relList.map(m => {
      const msg = isK ? fillK(m) : fillTpl(m);
      const sent = sentMap[m.id];
      return {
        initials: (m.first[0] || '') + (m.last[0] || ''), name: m.first + ' ' + m.last, mat: matOf(m),
        due: isK ? eur(kstLeft(m)) + ' à verser' : eur(lateInfo(m).due) + ' à régler',
        months: isK ? 'Saas KST ' + (m.student ? 'étudiant' : 'salarié') + ' · ' + eur(kstPaid(m)) + ' versés sur ' + eur(kstDue(m)) : lateInfo(m).monthsTxt,
        sentTxt: sent ? 'Relancé le ' + fdate(sent) : 'Pas encore relancé', sentColor: sent ? '#0f4a38' : '#5b6b63',
        bg: sent ? '#f3f8f4' : '#ffffff',
        wa: 'https://wa.me/' + intl(m.phone) + '?text=' + encodeURIComponent(msg),
        sms: 'sms:' + String(m.phone || '').replace(/\s/g, '') + '?&body=' + encodeURIComponent(msg),
        mark: () => this.setState(isK ? { relSentKst: Object.assign({}, this.state.relSentKst, { [m.id]: today }) } : { relSent: Object.assign({}, this.state.relSent, { [m.id]: today }) }),
        pay: () => { openTx(m.id); if (isK) this.setState({ txFund: 'kst', txAmount: String(kstLeft(m)) }); }
      };
    });
    const sentCount = lateMembers.filter(m => s.relSent[m.id]).length;
    const relSentCount = relList.filter(m => sentMap[m.id]).length;
    const rel = {
      showRel: s.modal === 'relance',
      openRelance: () => this.setState({ modal: 'relance', relKind: 'mens' }),
      openRelanceKst: () => this.setState({ modal: 'relance', relKind: 'kst' }),
      relTitle: isK ? 'Relances Saas Keur Serigne Touba' : 'Relances des mensualités',
      relKinds: [['mens', 'Mensualités · ' + lateMembers.length], ['kst', 'Saas KST · ' + kLate.length]].map(k => ({ label: k[1], pressed: String(s.relKind === k[0]), style: chip(s.relKind === k[0]), pick: () => this.setState({ relKind: k[0] }) })),
      relVarsTxt: isK ? 'Mots remplacés automatiquement : {prenom} {montant} {tarif} {total} {date} {matricule}' : 'Mots remplacés automatiquement : {prenom} {montant} {mois} {matricule}',
      relSummary: isK ? kLate.length + ' adhérent(s) n’ont pas tout versé · ' + eur(relTotal) + ' à percevoir avant le ' + fdate(SAAS.deadline) + ' · ' + relSentCount + ' déjà relancé(s)' : lateMembers.length + ' adhérent(s) en retard · ' + eur(lateTotal) + ' à percevoir · ' + sentCount + ' déjà relancé(s)',
      relRows, relTemplate: isK ? tplK : tpl,
      onRelTemplate: e => this.setState(isK ? { relTplKst: e.target.value } : { relTemplate: e.target.value }),
      resetTemplate: () => this.setState(isK ? { relTplKst: null } : { relTemplate: null }),
      relPreviewName: relList[0] ? relList[0].first + ' ' + relList[0].last : '—',
      relPreview: relList[0] ? (isK ? fillK(relList[0]) : fillTpl(relList[0])) : (isK ? tplK : tpl),
      autoRemind: s.autoRemind, toggleAuto: () => this.setState({ autoRemind: !this.state.autoRemind }),
      remindDay: s.remindDay, onRemindDay: bind('remindDay'),
      dayOptions: [1, 5, 10, 15, 20, 25].map(n => ({ v: String(n), label: n === 1 ? '1er du mois' : n + ' du mois' })),
      remindChannel: s.remindChannel, onRemindChannel: bind('remindChannel'),
      autoTxt: s.autoRemind ? 'Chaque ' + (s.remindDay === '1' ? '1er' : s.remindDay) + ' du mois, la liste des adhérents à relancer est prête dans « À relancer » : chaque message part en un clic par ' + s.remindChannel + '.' : 'Relance automatique désactivée : les rappels se font à la main depuis cette liste.',
      markAllSent: () => { const key = isK ? 'relSentKst' : 'relSent'; const o = Object.assign({}, this.state[key]); relList.forEach(m => { o[m.id] = today; }); this.setState({ [key]: o }); this.audit('Relances', relList.length + ' adhérent(s) marqué(s) comme relancé(s).'); },
      hasLateAlert: lateMembers.length > 0,
      showLateOnly: () => this.setState({ status: 'late', page: 0, search: '' }),
      lateAlertTitle: lateMembers.length + ' adhérent(s) en retard de mensualité',
      lateAlertTxt: eur(lateTotal) + ' à percevoir · ' + sentCount + ' relancé(s) sur ' + lateMembers.length + (s.autoRemind ? ' · prochaine relance automatique le ' + (s.remindDay === '1' ? '1er' : s.remindDay) + ' du mois' : ''),
      hasLateMore: lateMembers.length > 5,
      lateMoreTxt: 'et ' + (lateMembers.length - 5) + ' autre(s)…',
      saasAlertTxt: kLate.length + ' adhérent(s) n’ont pas tout versé pour la Saas KST · ' + eur(kLate.reduce((a, m) => a + kstLeft(m), 0)) + ' attendus avant le ' + fdate(SAAS.deadline),
      hasSaasLate: kLate.length > 0,
      saasPoster: SAAS.poster, saasDeadlineTxt
    };
    const waText = 'Assalamou alaykoum. Petit rappel du Dahira Fawaa Idou Darayni - Touba Angers : votre mensualité est en attente. Vous pouvez la régler par virement, Wero ou en espèces auprès du trésorier. Jërëjëf !';
    const waHref = 'https://wa.me/?text=' + encodeURIComponent(waText);

    const q = s.search.trim().toLowerCase();
    const filteredMembers = actM.filter(m => {
      const hay = (m.first + ' ' + m.last + ' ' + matOf(m)).toLowerCase();
      const okQ = !q || hay.includes(q);
      const okS = s.status === 'all' || (s.status === 'late' ? DUE(m).late : !DUE(m).late);
      return okQ && okS;
    });
    const PAGE = 20;
    const pageCount = Math.max(1, Math.ceil(filteredMembers.length / PAGE));
    const page = Math.min(s.page || 0, pageCount - 1);
    const pageStart = page * PAGE;
    const openEditAdh = m => this.setState({ aGoalMagal: m.goals && m.goals.magal ? String(m.goals.magal) : '', aGoalKst: m.goals && m.goals.kst ? String(m.goals.kst) : '', aGoalJay: m.goals && m.goals.jay ? String(m.goals.jay) : '', aGoalBark: m.goals && m.goals.bark ? String(m.goals.bark) : '', modal: 'adh', aEditId: m.id, aFirst: m.first, aLast: m.last, aPhone: m.phone || '', aIban: m.iban || '', aAlias: m.alias || '', aStudent: m.student ? 'oui' : 'non', aSex: sexOf(m.first, m.sex), aJoin: (m.joinYear || 0) < Y ? 'old' : String(m.joinMonth || 0), aError: '' });
    const memberRows = filteredMembers.slice(pageStart, pageStart + PAGE).map((m, i) => ({
      mat: matOf(m),
      initials: (m.first[0] || '') + (m.last[0] || ''),
      name: m.first + ' ' + m.last,
      phone: m.phone ? m.phone.replace(/\D/g, '').slice(0, 2) + ' •• •• •• ' + m.phone.replace(/\D/g, '').slice(-2) : '—',
      iban: m.iban ? 'FR76 •••• ' + m.iban.replace(/\s/g, '').slice(-4) : '—',
      kstCampaign: eur(kstPaid(m)), kstSub: kstLeft(m) ? 'sur ' + eur(kstDue(m)) + (m.student ? ' (étud.)' : '') : 'soldé', kstSubColor: kstLeft(m) ? '#5b6b63' : '#0f4a38',
      mens: eur(m.mens), magal: eur(m.magal), kst: eur(m.kst), jay: eur(m.jay), bark: eur(m.bark || 0),
      annual: 'sur ' + eur(DUE(m).annual) + (DUE(m).join ? ' (depuis ' + MOIS[DUE(m).join] + ')' : ''),
      reste: (DUE(m).reste + DUE(m).arrears) ? eur(DUE(m).reste + DUE(m).arrears) + (DUE(m).arrears ? ' (dont arriéré ' + eur(DUE(m).arrears) + ')' : '') : '—',
      resteColor: DUE(m).late ? '#8f2424' : '#4a5a52',
      total: eur(m.mens + m.magal + m.kst + m.jay + (m.bark || 0)),
      status: statusOf(m)[0],
      sBg: statusOf(m)[1], sFg: statusOf(m)[2],
      hasTag: !!m.student,
      tag: 'Étudiant',
      tagBg: m.student ? '#e1edf3' : '#f4f1e8', tagFg: m.student ? '#1f4f66' : '#5b6b63',
      rowBg: i % 2 ? '#fcfaf4' : '#ffffff',
      pay: () => openTx(m.id),
      edit: () => openEditAdh(m),
      recap: () => this.makeRecap(recapOf(m), 'share')
    }));
    const okCount = actM.length - lateMembers.length;
    const statusChips = [['all', 'Tous', actM.length], ['ok', 'À jour', okCount], ['late', 'En retard', lateMembers.length]].map(c => ({
      label: c[1] + ' · ' + c[2], pressed: String(s.status === c[0]), style: chip(s.status === c[0]),
      pick: () => this.setState({ status: c[0], page: 0 })
    }));

    const oq = s.opSearch.trim().toLowerCase();
    const editOpState = o => ({ modal: 'tx', txOcc: occN(o.occ), txOccTouched: true, txEdit: keyOf(o), txConfirm: false, txMember: o.memberId ? String(o.memberId) : (o.ext || 'ext'), txExtName: o.memberId ? '' : o.name, txAmount: String(o.amount), txFund: o.fund === 'att' ? 'mens' : o.fund, txFundTouched: false, txMode: o.mode, txDate: o.date, txNote: o.note || '', txError: '' });
    const attOps = s.ops.filter(o => !o.cancelled && o.fund === 'att');
    const attRows = attOps.map(o => ({ date: fdate(o.date), who: o.name + (o.ext === 'fede' ? ' (fédération)' : (o.ext ? ' (non-adhérent)' : '')), amount: eur(o.amount), ref: o.note || 'Sans libellé', ref2: rec(o.n, o.date, o.year), go: () => this.setState(editOpState(o)) }));
    const filteredOps = s.ops.filter(o => (!oq || o.name.toLowerCase().includes(oq)) && (s.opFund === 'all' || o.fund === s.opFund) && (s.opMode === 'all' || o.mode === s.opMode) && inRange(o.date, s.opFrom, s.opTo));
    const filteredSum = filteredOps.filter(o => !o.cancelled).reduce((a, o) => a + o.amount, 0);
    const editable = o => !o.cancelled && yearOf(o) === String(Y);
    const editNote = o => (o.edits && o.edits.length ? ' · corrigé le ' + fdate(o.edits[o.edits.length - 1]) : '');
    const opRows = filteredOps.map(o => Object.assign(opView(o), {
      rowStyle: o.cancelled ? 'opacity: 0.5' : '',
      amount: o.cancelled ? 'annulé (' + eur(o.amount) + ')' : '+ ' + eur(o.amount),
      note: (o.note || '—') + editNote(o) + (o.cancelled ? ' · annulé le ' + fdate(o.cancelled) : ''),
      canEdit: editable(o), locked: !editable(o), lockTxt: o.cancelled ? 'Annulé' : 'Clôturé',
      edit: () => this.setState({ modal: 'tx', txOcc: occN(o.occ), txOccTouched: true, txEdit: keyOf(o), txConfirm: false, txMember: o.memberId ? String(o.memberId) : (o.ext || 'ext'), txExtName: o.memberId ? '' : o.name, txAmount: String(o.amount), txFund: o.fund, txMode: o.mode, txDate: o.date, txNote: o.note || '', txError: '' })
    }));

    const dq = s.depSearch.trim().toLowerCase();
    const expDated = s.expenses.filter(x => inRange(x.date, s.depFrom, s.depTo) && (s.depType === 'all' || (x.type || 'Autre') === s.depType) && (!dq || (x.who + ' ' + (x.note || '') + ' ' + (x.event || '')).toLowerCase().includes(dq)));
    const filteredExp = expDated.filter(x => s.depFund === 'all' || x.fund === s.depFund);
    const filteredExpSum = filteredExp.filter(x => !x.cancelled).reduce((a, x) => a + x.amount, 0);
    const docSub = (s.docSub === 'set' && !isStaff) ? 'off' : (s.docSub || 'off');
    // Petit graphique de l'Accueil : entrées et sorties des 6 derniers mois (toutes caisses).
    const chartMonths = (() => {
      const now = new Date(); const ms = [];
      for (let i = 5; i >= 0; i--) { const d = new Date(now.getFullYear(), now.getMonth() - i, 1); ms.push({ key: d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'), d }); }
      const sum = (arr, k) => arr.filter(x => !x.cancelled && String(x.date || '').slice(0, 7) === k).reduce((t, x) => t + (x.amount || 0), 0);
      const rows = ms.map(m => ({ m, inn: sum(s.ops, m.key), out: sum(s.expenses, m.key) }));
      const max = Math.max(1, ...rows.map(r => Math.max(r.inn, r.out)));
      return rows.map((r, i) => { const cur = i === rows.length - 1; const lbl = r.m.d.toLocaleDateString('fr-FR', { month: 'short' }).replace('.', '');
        return { label: lbl, inH: Math.round(r.inn / max * 100), outH: Math.round(r.out / max * 100), inColor: '#14614a', lblColor: cur ? '#7a5c0f' : '#4a5a52', inTxt: r.inn ? '+' + eur(r.inn) : '—', outTxt: r.out ? '−' + eur(r.out) : '', tip: lbl + ' : entrées ' + eur(r.inn) + ', sorties ' + eur(r.out) }; });
    })();
    const factX = s.modal === 'fact' ? s.expenses.find(x => keyOf(x) === s.factKey && x.facture) : null;
    const expRows = filteredExp.map(x => ({ ref: dep(x.n, x.date, x.year), date: fdate(x.date), cat: expLbl(x), type: x.type || 'Autre', bg: EXP[x.fund].soft, fg: EXP[x.fund].fg, who: x.who || (x.type || '—'), mode: x.mode, amount: x.cancelled ? 'annulé (' + eur(x.amount) + ')' : '− ' + eur(x.amount), note: (x.event ? x.event + (x.note ? ' · ' + x.note : '') : (x.note || '—')) + editNote(x) + (x.cancelled ? ' · annulé le ' + fdate(x.cancelled) : ''),
      rowStyle: x.cancelled ? 'opacity: 0.5' : '', canEdit: editable(x), locked: !editable(x), lockTxt: x.cancelled ? 'Annulé' : 'Clôturé',
      hasFact: !!(x.facture && x.facture.data), noFact: !(x.facture && x.facture.data), viewFact: () => this.setState({ modal: 'fact', factKey: keyOf(x) }),
      edit: () => this.setState({ modal: 'exp', eOcc: occN(x.occ), eOccTouched: true, eEdit: keyOf(x), eConfirm: false, eCat: x.fund, eType: x.type || 'Autre', eEvent: x.event || '', eFedeMonth: x.fedeMonth == null ? null : x.fedeMonth, eAmount: String(x.amount), eWho: x.who, eMode: x.mode, eDate: x.date, eNote: x.note || '', eError: '', eFile: x.facture || null, eFileErr: '' }) }));
    const occIn = {}, occOut = {};
    s.ops.filter(o => !o.cancelled && o.fund === 'bark' && yearOf(o) === String(Y)).forEach(o => { const k = occN(o.occ); occIn[k] = (occIn[k] || 0) + o.amount; });
    s.expenses.filter(x => !x.cancelled && x.fund === 'bark' && yearOf(x) === String(Y)).forEach(x => { const k = occN(x.occ); occOut[k] = (occOut[k] || 0) + x.amount; });
    const occNames = OCC_LIST.concat(Object.keys(occIn).concat(Object.keys(occOut)).filter(k => OCC_LIST.indexOf(k) < 0));
    const occSumIn = Object.keys(occIn).reduce((a, k) => a + occIn[k], 0);
    const occUndetailed = Math.max(0, (s.fundTotals && s.fundTotals.bark || 0) - occSumIn);
    if (occUndetailed) occIn['Barkelou'] = (occIn['Barkelou'] || 0) + occUndetailed;
    const occRows = occNames.map((k, i) => {
      const a = occIn[k] || 0, b = occOut[k] || 0;
      return { name: k, inTxt: a ? eur(a) : '—', outTxt: b ? '− ' + eur(b) : '—', balTxt: (a || b) ? eur(a - b) : '—', balColor: a - b < 0 ? '#8f2424' : '#0a3d2e', bg: i % 2 ? '#fcfaf4' : '#ffffff',
        custom: occCustom.indexOf(k) >= 0,
        remove: () => { this.setState({ barkOccs: (this.state.barkOccs || []).filter(o => o !== k) }); this.audit('Réglages', '« ' + k + ' » retiré de la liste des occasions (les montants déjà saisis restent).'); } };
    });
    const expCards = expKeys.map(k => ({
      name: EXP[k].label, color: EXP[k].color,
      amount: eur(expDated.filter(x => !x.cancelled && x.fund === k).reduce((a, x) => a + x.amount, 0)),
      pressed: String(s.depFund === k),
      style: s.depFund === k ? 'border: 2px solid ' + EXP[k].color + '; background: ' + EXP[k].soft : 'border: 1px solid #e4dcc4; background: #ffffff',
      sub: k === 'fede' ? (fedePaid ? 'Virement annuel ' + Y + ' effectué le ' + fdate(fedeLast.date) : 'Virement annuel ' + Y + ' à effectuer') : '',
      subColor: k === 'fede' && !fedePaid ? '#8f2424' : '#0f4a38',
      pick: () => this.setState({ depFund: this.state.depFund === k ? 'all' : k })
    }));
    const expListed = s.expenses.filter(x => !x.cancelled && yearOf(x) === String(Y)).reduce((a, x) => a + x.amount, 0);

    const opening = s.opening == null ? 5320 : s.opening;
    const annualIn = allKeys.reduce((a, k) => a + (ft[k] || 0), 0);
    const annualOut = (s.outBase || 0) + expListed;
    const solde = opening + annualIn - annualOut;
    // Banque et espèces : les versements et dépenses en espèces passent par la caisse du trésorier ; les dépôts et retraits déplacent l'argent sans changer le solde.
    // Argent détenu par le trésorier : espèces + paiements Wero (reçus sur son numéro), jusqu’au dépôt à la banque.
    const isCash = md => md === 'Espèces' || md === 'Wero';
    const cashIn = s.ops.filter(o => !o.cancelled && isCash(o.mode)).reduce((t, o) => t + o.amount, 0);
    const cashOutX = s.expenses.filter(x => !x.cancelled && isCash(x.mode)).reduce((t, x) => t + x.amount, 0);
    const tfList = (s.transfers || []).slice().sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
    const tfDep = tfList.filter(t => t.kind === 'depot').reduce((t, x) => t + x.amount, 0);
    const tfRet = tfList.filter(t => t.kind === 'retrait').reduce((t, x) => t + x.amount, 0);
    const cashBal = (Number(s.cashOpening) || 0) + cashIn - cashOutX - tfDep + tfRet;
    const bankBal = solde - cashBal;
    const ym = today.slice(0, 7);
    const monthIn = s.ops.filter(o => !o.cancelled && o.date.slice(0, 7) === ym).reduce((a, o) => a + o.amount, 0);
    const monthOut = s.expenses.filter(x => !x.cancelled && x.date.slice(0, 7) === ym).reduce((a, x) => a + x.amount, 0);
    let monthName = '';
    try { monthName = new Date(today + 'T12:00:00').toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }); } catch (e) { monthName = ym; }

    const nextId = s.members.reduce((a, m) => Math.max(a, m.id), 0) + 1;

    const memberOptions = s.members.map(m => ({ id: String(m.id), label: m.first + ' ' + m.last + ' (' + matOf(m) + ')' }));
    const quickAmounts = [10, 20, 50, 100].map(v => ({ label: v + ' €', style: chip(String(s.txAmount) === String(v)), pick: () => this.setState({ txAmount: String(v), txError: '' }) }));
    const txFundChoices = allKeys.map(k => ({
      label: F[k].short, color: F[k].color, pressed: String(s.txFund === k),
      style: s.txFund === k ? 'background: ' + F[k].soft + '; color: ' + F[k].fg + '; border: 2px solid ' + F[k].color + '; font-weight: 800' : 'background: #ffffff; color: #17231e; border: 1px solid #d8cfb4; font-weight: 600',
      pick: () => this.setState({ txFund: k, txFundTouched: true, txKwHint: '' })
    }));
    const txModeChoices = ['Virement', 'Espèces', 'Wero', 'Orange Money', 'Chèque'].map(m => ({ label: m, pressed: String(s.txMode === m), style: chip(s.txMode === m), pick: () => this.setState({ txMode: m }) }));

    const submitTx = e => {
      e.preventDefault();
      const st = this.state;
      const amt = parseFloat(String(st.txAmount).replace(',', '.'));
      if (!(amt > 0)) { this.setState({ txError: 'Indiquez un montant supérieur à 0 €.' }); return; }
      const extKind = st.txMember === 'ext' || st.txMember === 'fede' ? st.txMember : '';
      if (extKind) {
        const nm = String(st.txExtName || '').trim() || (extKind === 'fede' ? 'Fédération Miftahoul Khayri' : '');
        if (!nm) { this.setState({ txError: 'Indiquez le nom de la personne (non-adhérent).' }); return; }
        const base = { date: st.txDate || today, memberId: null, ext: extKind, name: nm, fund: st.txFund, occ: st.txFund === 'bark' ? (st.txOcc || 'Barkelou') : '', mode: st.txMode, amount: amt, note: st.txNote.trim(), toArr: 0 };
        if (st.txEdit) {
          const old = st.ops.find(o => keyOf(o) === st.txEdit);
          if (!old) { this.setState({ modal: null, txEdit: null }); return; }
          const members = old.memberId ? st.members.map(x => x.id === old.memberId ? unPay(x, old) : x) : st.members;
          const ftN = Object.assign({}, st.fundTotals); ftN[old.fund] = (ftN[old.fund] || 0) - old.amount; ftN[st.txFund] = (ftN[st.txFund] || 0) + amt;
          const upd = Object.assign({}, old, base, { edited: today });
          this.setState({ ops: st.ops.map(o => (o === old ? upd : o)), members, fundTotals: ftN, modal: null, txEdit: null, txConfirm: false });
          this.audit('Cotisation', 'Reçu ' + rec(upd.n, upd.date, upd.year) + ' corrigé : ' + eur(amt) + ' de ' + nm + ' (' + (extKind === 'fede' ? 'fédération' : 'non-adhérent') + ', ' + F[st.txFund].short + ').');
          return;
        }
        const op = Object.assign({ year: st.year, n: st.nextRec }, base);
        this.setState({ ops: [op, ...st.ops], fundTotals: Object.assign({}, st.fundTotals, { [st.txFund]: (st.fundTotals[st.txFund] || 0) + amt }), nextRec: st.nextRec + 1, modal: null });
        this.audit('Cotisation', 'Reçu ' + rec(op.n, op.date, op.year) + ' créé : ' + eur(amt) + ' de ' + nm + ' (' + (extKind === 'fede' ? 'fédération' : 'non-adhérent') + ', ' + F[st.txFund].short + ').');
        return;
      }
      const m = st.members.find(x => String(x.id) === String(st.txMember));
      if (!m) { this.setState({ txError: 'Choisissez un adhérent.' }); return; }
      if (st.txEdit) {
        const old = st.ops.find(o => keyOf(o) === st.txEdit);
        if (!old) { this.setState({ modal: null, txEdit: null }); return; }
        let members = st.members.map(x => x.id === old.memberId ? unPay(x, old) : x);
        const tgt = members.find(x => x.id === m.id);
        const toArr = st.txFund === 'mens' ? Math.min((tgt && tgt.arrears) || 0, amt) : 0;
        members = members.map(x => x.id === m.id ? applyPay(x, st.txFund, amt) : x);
        const ftN = Object.assign({}, st.fundTotals);
        ftN[old.fund] = (ftN[old.fund] || 0) - old.amount;
        ftN[st.txFund] = (ftN[st.txFund] || 0) + amt;
        const upd = Object.assign({}, old, { date: st.txDate || old.date, memberId: m.id, name: m.first + ' ' + m.last, fund: st.txFund, occ: st.txFund === 'bark' ? (st.txOcc || 'Barkelou') : '', mode: st.txMode, amount: amt, note: st.txNote.trim(), toArr, edits: (old.edits || []).concat([today]) });
        this.setState({ ops: st.ops.map(o => (o === old ? upd : o)), members, fundTotals: ftN, modal: null, txEdit: null, txConfirm: false });
        this.audit('Cotisation', 'Reçu ' + rec(upd.n, upd.date, upd.year) + ' corrigé : ' + eur(amt) + ' de ' + upd.name + ' (' + F[st.txFund].short + ').');
        return;
      }
      const op = { year: st.year, n: st.nextRec, date: st.txDate || today, memberId: m.id, name: m.first + ' ' + m.last, fund: st.txFund, occ: st.txFund === 'bark' ? (st.txOcc || 'Barkelou') : '', mode: st.txMode, amount: amt, note: st.txNote.trim(), toArr: st.txFund === 'mens' ? Math.min(m.arrears || 0, amt) : 0 };
      this.setState({
        ops: [op, ...st.ops],
        members: st.members.map(x => x.id === m.id ? applyPay(x, st.txFund, amt) : x),
        fundTotals: Object.assign({}, st.fundTotals, { [st.txFund]: (st.fundTotals[st.txFund] || 0) + amt }),
        nextRec: st.nextRec + 1,
        modal: null
      });
      this.audit('Cotisation', 'Reçu ' + rec(op.n, op.date, op.year) + ' créé : ' + eur(amt) + ' de ' + op.name + ' (' + F[st.txFund].short + ').');
    };

    const goalsFromForm = st => { const g = {}; [['magal', 'aGoalMagal'], ['kst', 'aGoalKst'], ['jay', 'aGoalJay'], ['bark', 'aGoalBark']].forEach(([k, f]) => { const n = Math.round(parseFloat(String(st[f] || '').replace(/\s|€/g, '').replace(',', '.'))); if (n > 0) g[k] = n; }); return g; };
    const submitAdh = e => {
      e.preventDefault();
      const st = this.state;
      const first = st.aFirst.trim(), last = st.aLast.trim().toLocaleUpperCase('fr-FR');
      if (!first || !last) { this.setState({ aError: 'Le prénom et le nom sont obligatoires.' }); return; }
      if (st.aEditId != null) {
        const old = st.members.find(x => x.id === st.aEditId);
        if (!old) { this.setState({ modal: null, aEditId: null }); return; }
        const isOld = st.aJoin === 'old';
        const upd = Object.assign({}, old, {
          first, last, phone: st.aPhone.trim(), iban: st.aIban.trim(), alias: st.aAlias.trim(), student: st.aStudent === 'oui', sex: st.aSex === 'F' ? 'F' : 'M', goals: goalsFromForm(st),
          joinYear: isOld ? ((old.joinYear || 0) < st.year ? old.joinYear : st.year - 1) : st.year,
          joinMonth: isOld ? (old.joinMonth || 0) : (Number(st.aJoin) || 0)
        });
        const nm2 = first + ' ' + last;
        this.setState({ members: st.members.map(x => (x.id === old.id ? upd : x)), ops: st.ops.map(o => (o.memberId === old.id ? Object.assign({}, o, { name: nm2 }) : o)), modal: null, aEditId: null });
        this.audit('Adhérent', 'Fiche de ' + nm2 + ' (' + matOf(upd) + ') mise à jour.');
        return;
      }
      const id = st.members.reduce((a, m) => Math.max(a, m.id), 0) + 1;
      const nm = { id, first, last, goals: goalsFromForm(st), phone: st.aPhone.trim(), iban: st.aIban.trim(), alias: st.aAlias.trim(), student: st.aStudent === 'oui', sex: st.aSex === 'F' ? 'F' : 'M', dahiraMember: true, joinMonth: Number(st.aJoin) || 0, joinYear: st.year, matYear: st.year, arrears: 0, mens: 0, magal: 0, kst: 0, jay: 0, bark: 0, late: false };
      this.setState({ members: [...st.members, nm], modal: null, tab: 'adh', search: '', status: 'all', page: Math.floor(st.members.length / 20) });
      this.audit('Adhérent', first + ' ' + last + ' ajouté(e) avec le matricule ' + matOf(nm) + '.');
    };

    const submitExp = e => {
      e.preventDefault();
      const st = this.state;
      const amt = parseFloat(String(st.eAmount).replace(',', '.'));
      if (!(amt > 0)) { this.setState({ eError: 'Indiquez un montant supérieur à 0 €.' }); return; }
      if (!st.eWho.trim() && st.eCat === 'jay') { this.setState({ eError: 'Pour une aide (Jayanté), indiquez le bénéficiaire.' }); return; }
      if (st.eEdit) {
        const old = st.expenses.find(o => keyOf(o) === st.eEdit);
        if (!old) { this.setState({ modal: null, eEdit: null }); return; }
        const upd = Object.assign({}, old, { date: st.eDate || old.date, fund: st.eCat, occ: st.eCat === 'bark' ? (st.eOcc || 'Barkelou') : '', type: st.eType || 'Autre', event: st.eEvent || '', fedeMonth: st.eCat === 'fede' && st.eFedeMonth != null && st.eFedeMonth >= 0 ? st.eFedeMonth : (st.eCat === 'fede' ? old.fedeMonth : null), who: st.eWho.trim(), mode: st.eMode, amount: amt, note: st.eNote.trim(), edits: (old.edits || []).concat([today]) });
        if (st.eFile) upd.facture = st.eFile; else delete upd.facture;
        this.setState({ expenses: st.expenses.map(o => (o === old ? upd : o)), modal: null, eEdit: null, eConfirm: false, eFile: null });
        this.audit('Dépense', 'Dépense ' + dep(upd.n, upd.date, upd.year) + ' corrigée : ' + eur(amt) + ' (' + expLbl(upd) + (upd.who ? ' · ' + upd.who : '') + ').');
        return;
      }
      const x = { year: st.year, n: st.nextDep, date: st.eDate || today, fund: st.eCat, occ: st.eCat === 'bark' ? (st.eOcc || 'Barkelou') : '', type: st.eType || 'Autre', event: st.eEvent || '', fedeMonth: st.eCat === 'fede' && st.eFedeMonth != null && st.eFedeMonth >= 0 ? st.eFedeMonth : null, who: st.eWho.trim(), mode: st.eMode, amount: amt, note: st.eNote.trim() };
      if (st.eFile) x.facture = st.eFile;
      this.setState({ expenses: [x, ...st.expenses], nextDep: st.nextDep + 1, modal: null, eFile: null });
      this.audit('Dépense', 'Dépense ' + dep(x.n, x.date, x.year) + ' enregistrée : ' + eur(amt) + ' (' + expLbl(x) + (x.who ? ' · ' + x.who : '') + ')' + (x.facture ? ' avec facture jointe' : '') + '.');
    };

    // Pour un membre simple : les noms des autres adhérents et des bénéficiaires d'entraide sont masqués.
    const myId = isMember && user ? user.memberId : null;
    const pubName = o => (canSeeOps || o.memberId === myId ? o.name : 'Adhérent');
    const pubWho = x => (canSeeOps || x.fund !== 'jay' ? x.who : 'Aide à un membre');
    // Journal de trésorerie : toutes les entrées et sorties datées, toutes années confondues, avec le solde après chaque opération.
    const mvAll = s.ops.filter(o => !o.cancelled).map(o => ({ date: o.date, ref: rec(o.n, o.date, o.year), label: fundLbl(o) + ' · ' + pubName(o), amt: o.amount, k: 'in' }))
      .concat(s.expenses.filter(x => !x.cancelled).map(x => ({ date: x.date, ref: dep(x.n, x.date, x.year), label: expLbl(x) + ' · ' + (x.type || 'Autre') + (pubWho(x) ? ' · ' + pubWho(x) : ''), amt: -x.amount, k: 'out' })))
      .concat((s.transfers || []).map(t => ({ date: t.date, ref: 'MVT', label: (t.kind === 'depot' ? 'Dépôt à la banque (espèces / Wero du trésorier)' : 'Retrait pour la caisse du trésorier') + ' · ' + eur(t.amount) + ' (mouvement interne)' + (t.note ? ' · ' + t.note : ''), amt: 0, k: 'mv' })))
      .sort((a, b) => a.date.localeCompare(b.date) || a.ref.localeCompare(b.ref));
    const jtStart = solde - mvAll.reduce((t, m) => t + m.amt, 0);
    let jtBal = jtStart;
    mvAll.forEach(m => { jtBal += m.amt; m.bal = jtBal; });
    const jtFiltered = mvAll.filter(m => inRange(m.date, s.jtFrom, s.jtTo));
    const jtBefore = (() => { const first = jtFiltered[0]; return first ? first.bal - first.amt : solde; })();
    const jtRowsAll = jtFiltered.slice().reverse().map((m, i) => ({ date: fdate(m.date), ref: m.ref, label: m.label, inTxt: m.amt > 0 ? '+ ' + eur(m.amt) : '', outTxt: m.amt < 0 ? '− ' + eur(-m.amt) : '', balTxt: eur(m.bal), bg: i % 2 ? '#fcfaf4' : '#ffffff' }));
    const exportJournal = () => {
      if (!isStaff) return;
      try {
        const rows = [['Date', 'N°', 'Libellé', 'Entrée (€)', 'Sortie (€)', 'Solde (€)'], ['', '', 'Solde avant la période', '', '', jtBefore]];
        jtFiltered.forEach(m => rows.push([m.date, m.ref, m.label, m.amt > 0 ? m.amt : '', m.amt < 0 ? -m.amt : '', m.bal]));
        const csv = '\ufeff' + rows.map(r => r.map(c => '"' + String(c).replace(/"/g, '""') + '"').join(';')).join('\n');
        saveFile('journal-tresorerie-dahira-' + today + '.csv', new Blob([csv], { type: 'text/csv;charset=utf-8' }));
        this.audit('Export', 'Journal de trésorerie téléchargé.');
      } catch (err) { this.notify('Le téléchargement est bloqué dans cet aperçu ; il fonctionnera sur le vrai site.'); }
    };
    const releveData = () => ({
      periodTxt: (s.jtFrom || s.jtTo) ? 'Du ' + (s.jtFrom ? longD(s.jtFrom) : 'début du suivi') + ' au ' + longD(s.jtTo && s.jtTo < today ? s.jtTo : today) : 'Toutes les opérations jusqu’au ' + longD(today),
      before: jtBefore, after: jtFiltered.length ? jtFiltered[jtFiltered.length - 1].bal : jtBefore,
      tIn: jtFiltered.reduce((t, m) => t + (m.amt > 0 ? m.amt : 0), 0), tOut: jtFiltered.reduce((t, m) => t + (m.amt < 0 ? -m.amt : 0), 0),
      rows: jtFiltered.map(m => [fdate(m.date), m.ref, m.label, m.amt > 0 ? m.amt : 0, m.amt < 0 ? -m.amt : 0, m.bal]),
      fname: 'releve-dahira-' + (s.jtFrom || 'debut') + '-au-' + (s.jtTo && s.jtTo < today ? s.jtTo : today) + '.pdf',
      issued: longD(today), treasurer: BUREAU_NAMES.tresorier
    });
    const exportBilan = () => {
      if (!isStaff) return;
      const st = this.state;
      try {
        const rows = [['Type', 'N°', 'Date', 'Nom', 'Caisse / catégorie', 'Mode', 'Montant (€)']];
        const P = st.repFrom || '', Q = st.repTo || '', per = !!(P || Q), inP = d => (per ? inRange(d, P, Q) : false);
        st.ops.filter(o => !o.cancelled && (per ? inP(o.date) : yearOf(o) === String(st.year))).forEach(o => rows.push(['Entrée', rec(o.n, o.date, o.year), o.date, pubName(o), fundLbl(o), o.mode, o.amount]));
        st.expenses.filter(x => !x.cancelled && (per ? inP(x.date) : yearOf(x) === String(st.year))).forEach(x => rows.push(['Sortie', dep(x.n, x.date, x.year), x.date, pubWho(x), expLbl(x) + ' · ' + (x.type || 'Autre'), x.mode, -x.amount]));
        const csv = '﻿' + rows.map(r => r.map(c => '"' + String(c).replace(/"/g, '""') + '"').join(';')).join('\n');
        const bn = 'bilan-dahira-darayni-' + (per ? (P || 'debut') + '-au-' + (Q || today) : st.year) + '.csv';
        saveFile(bn, new Blob([csv], { type: 'text/csv;charset=utf-8' }));
        this.audit('Export', 'Bilan exporté : ' + bn);
      } catch (err) {
        this.notify('Le téléchargement est bloqué dans cet aperçu ; il fonctionnera sur le vrai site.');
      }
    };

    const syncTime = () => { try { return new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; } };
    const deacc = t => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase();
    const KW_DEF = [
      { fund: 'bark', words: ['BARKELOU', 'BARKEELU', 'KHASSAIDE', 'KHASSAIDES', 'KHASSIDA', 'KHASSIDAS', 'POROKHANE', 'RAMADAN', 'NDOGOU', 'KAZU', 'KAZOU', 'RAJAB', 'GAMOU', 'LAYLATOUL', 'QADR', 'TIDIANE', 'TIDJANE', 'PARRAINAGE', 'SOLIDARITE'] },
      { fund: 'magal', words: ['MAGAL'] },
      { fund: 'kst', words: ['KST', 'KEUR SERIGNE TOUBA', 'KEUR S TOUBA', 'DAARA'] },
      { fund: 'jay', words: ['JAYANTE', 'JOYANTE', 'DJAYANTE', 'ENTRAIDE'] },
      { fund: 'fede', words: ['FEDERATION', 'FEDE', 'SAAS'] },
      { fund: 'mens', words: ['COTIS', 'MENSUALITE', 'MENSUEL', 'ADHESION'] }
    ];
    const TYPE_DEF = [
      { type: 'Cotisation fédération', words: ['FEDERATION', 'SAAS'] },
      { type: 'Location de salle', words: ['SALLE', 'LOYER', 'LOCATION SALLE'] },
      { type: 'Énergie & charges', words: ['EDF', 'ENGIE', 'ENERGIE', 'EAU', 'ELECTRICITE'] },
      { type: 'Denrées / repas', words: ['DENREE', 'REPAS', 'NOURRITURE', 'ALIMENT'] },
      { type: 'Transport', words: ['TRANSPORT', 'SNCF', 'BUS', 'MINIBUS', 'VEHICULE', '9 PLACES', 'CARBURANT', 'ESSENCE'] },
      { type: 'Travaux', words: ['TRAVAUX', 'QUINCAILLERIE'] },
      { type: 'Frais bancaires', words: ['FRAIS', 'COMMISSION', 'AGIOS'] }
    ];
    const kwc = Object.assign({ fund: {}, type: {} }, s.kw || {});
    const KW = KW_DEF.map(k => ({ fund: k.fund, words: (kwc.fund[k.fund] || []).concat(k.words), def: k.words })).concat([{ fund: 'autres', words: kwc.fund.autres || [], def: [] }]);
    const TYPE_KW = TYPE_DEF.map(k => ({ type: k.type, words: (kwc.type[k.type] || []).concat(k.words), def: k.words }));
    const reEsc = w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const STOP = ['VIR', 'SEPA', 'PRLV', 'INST', 'EMIS', 'RECU', 'FACTURE', 'DAHIRA', 'PAIEMENT', 'CARTE', 'POUR', 'AVEC', 'MONSIEUR', 'MADAME', 'OCTOBRE', 'NOVEMBRE', 'DECEMBRE', 'JANVIER', 'FEVRIER', 'MARS', 'AVRIL', 'JUIN', 'JUILLET', 'AOUT', 'SEPTEMBRE'];
    const kwCandidate = txt => (deacc(txt).match(/[A-Z]{4,}/g) || []).filter(w => STOP.indexOf(w) < 0).sort((x, y) => y.length - x.length)[0] || '';
    const findKw = (txt, list) => { const T = deacc(txt); for (const k of list) for (const w of k.words) if (w && (new RegExp('(^|[^A-Z0-9])' + reEsc(w) + '([^A-Z0-9]|$)').test(T) || (w.length > 5 && T.includes(w)))) return { k, w }; return null; };
    const detectFund = l => {
      const hit = findKw(l.label + ' ' + l.ref, KW.filter(k => l.amount > 0 ? (k.fund !== 'fede' && k.fund !== 'autres') : k.fund !== 'mens'));
      return hit ? { fund: hit.k.fund, word: hit.w } : { fund: l.amount > 0 ? 'att' : 'autres', word: '' };
    };
    const detectType = l => { const hit = findKw(l.label + ' ' + l.ref, TYPE_KW); return hit ? hit.k.type : 'Autre'; };
    // Reconnaître l'adhérent d'un virement, même sans matricule : matricule, puis RIB (compte émetteur), téléphone, prénom + nom, surnom, nom + initiale.
    const digitsOf = t => String(t || '').replace(/\D/g, '');
    const phoneKey = p => { const d = digitsOf(p); return d.length >= 9 ? d.slice(-9) : ''; };
    const ibanKey = i => String(i || '').replace(/\s/g, '').toUpperCase();
    const identifyMember = (l, members) => {
      const raw = (l.label || '') + ' ' + (l.ref || '');
      const T = deacc(raw);
      const mt = T.match(/FID\s*-?\s*(?:\d{4}\s*-?\s*)?(\d{1,3})(?!\d)/);
      if (mt) { const m = members.find(x => x.id === Number(mt[1])); if (m) return { m, by: 'matricule' }; }
      const ib = ibanKey(l.iban);
      const ibTxt = (ibanKey(raw).match(/FR\d{2}[0-9A-Z]{10,30}/) || [''])[0];
      for (const k of [ib, ibTxt]) if (k) { const m = members.find(x => x.iban && (ibanKey(x.iban) === k || (ibanKey(x.iban).length >= 14 && k.endsWith(ibanKey(x.iban).slice(-11))))); if (m) return { m, by: 'RIB' }; }
      const nums = (raw.replace(/(\+33|0033)\s?/g, '0').match(/0[1-9](?:[\s.-]?\d{2}){4}/g) || []).map(phoneKey);
      if (nums.length) { const m = members.find(x => x.phone && nums.indexOf(phoneKey(x.phone)) >= 0); if (m) return { m, by: 'téléphone' }; }
      const full = members.filter(m => m.first && m.last && T.includes(deacc(m.last)) && T.includes(deacc(m.first)));
      if (full.length) return { m: full.sort((a, b) => (b.first + b.last).length - (a.first + a.last).length)[0], by: 'prénom et nom' };
      const al = members.find(m => m.alias && T.includes(deacc(m.alias)));
      if (al) return { m: al, by: 'surnom' };
      const word = w => new RegExp('(^|[^A-Z])' + reEsc(w) + '([^A-Z]|$)');
      const initial = c => new RegExp('(^|[^A-Z])' + reEsc(c) + '\\.?([^A-Z]|$)');
      const cand = members.filter(m => m.last && m.first && word(deacc(m.last)).test(T) && initial(deacc(m.first)[0]).test(T));
      if (cand.length === 1) return { m: cand[0], by: 'nom et initiale' };
      return null;
    };
    const detectMember = (l, members) => { const r = identifyMember(l, members); return r ? r.m : null; };
    const fundFromText = (txt, credit) => { const hit = findKw(txt, KW.filter(k => credit ? (k.fund !== 'fede' && k.fund !== 'autres') : k.fund !== 'mens')); return hit ? { fund: hit.k.fund, word: hit.w } : null; };
    const typeFromText = txt => { const hit = findKw(txt, TYPE_KW); return hit ? { type: hit.k.type, word: hit.w } : null; };
    const addKw = (group, key, word) => {
      const w = deacc(word).trim().replace(/\s+/g, ' ');
      if (!w) return false;
      const cur = Object.assign({ fund: {}, type: {} }, this.state.kw || {});
      const list = (cur[group][key] || []).slice();
      if (list.indexOf(w) >= 0) return false;
      const next = { fund: Object.assign({}, cur.fund), type: Object.assign({}, cur.type) };
      next[group][key] = [w].concat(list);
      this.setState({ kw: next });
      return true;
    };
    const removeKw = (group, key, word) => {
      const cur = Object.assign({ fund: {}, type: {} }, this.state.kw || {});
      const next = { fund: Object.assign({}, cur.fund), type: Object.assign({}, cur.type) };
      next[group][key] = (cur[group][key] || []).filter(x => x !== word);
      this.setState({ kw: next });
    };
    const effFund = (l, st) => (st.bankFund[l.id] || detectFund(l).fund);
    const fundLabel = (f, credit) => credit ? F[f].short : EXP[f].label;
    const pendingLines = s.bankImported ? [] : s.bankLines;
    const bankRows = pendingLines.map(l => {
      const credit = l.amount > 0;
      const idf = credit ? identifyMember(l, s.members) : null;
      const m = idf ? idf.m : null;
      const incl = !!s.bankInclude[l.id];
      const det = detectFund(l);
      const f = effFund(l, s);
      const typ = credit ? '' : detectType(l);
      return {
        label: l.label, date: fdate(l.date), detail: 'Libellé : ' + l.ref + (l.iban ? ' · compte émetteur ' + ibanKey(l.iban).slice(0, 4) + ' •••• ' + ibanKey(l.iban).slice(-4) : ''),
        amount: (credit ? '+ ' : '− ') + eur(Math.abs(l.amount)),
        amountColor: credit ? '#0f4a38' : '#8f2424',
        include: incl, ariaLabel: 'Importer ' + l.label,
        bg: incl ? '#ffffff' : '#f7f4ea',
        hasMatch: true,
        match: (credit ? (m ? 'Reconnu par ' + idf.by + ' : ' + m.first + ' ' + m.last + ' → ' : ((s.bankAssign[l.id] || 'ext') === 'fede' ? 'Fédération → ' : ((s.bankAssign[l.id] || 'ext') === 'ext' ? 'Non-adhérent (non enregistré comme adhérent) → ' : 'Attribué à un adhérent → '))) : 'Dépense → ') + fundLabel(f, credit) + (typ ? ' · ' + typ : ''),
        matchBg: credit ? '#e3f0e8' : '#fdeaea', matchFg: credit ? '#0f4a38' : '#8f2424',
        why: s.bankFund[l.id] ? 'Caisse choisie à la main' : (det.word ? 'Mot repéré dans le libellé : « ' + det.word + ' »' : 'Aucun libellé reconnu : ' + (credit ? '« Autres · à répartir », le trésorier le répartira' : 'Autres') + ' par défaut'),
        whyColor: det.word || s.bankFund[l.id] ? '#7a5c0f' : '#5b6b63',
        fundSel: f,
        fundOptions: (credit ? allKeys.map(k => ({ v: k, label: F[k].short })) : expKeys.map(k => ({ v: k, label: EXP[k].label }))),
        onFund: e => this.setState({ bankFund: Object.assign({}, this.state.bankFund, { [l.id]: e.target.value }) }),
        canLearn: !!s.bankFund[l.id] && !!kwCandidate(l.ref) && !(kwc.fund[f] || []).includes(kwCandidate(l.ref)),
        learnTxt: 'Retenir « ' + kwCandidate(l.ref) + ' » → ' + fundLabel(f, credit),
        learn: () => { if (addKw('fund', f, kwCandidate(l.ref))) this.audit('Réglages', 'Mot-clé « ' + kwCandidate(l.ref) + ' » enregistré : les prochaines opérations seront classées en ' + fundLabel(f, credit) + '.'); },
        needsAssign: credit && !m,
        assign: s.bankAssign[l.id] || 'ext',
        onAssign: e => this.setState({ bankAssign: Object.assign({}, this.state.bankAssign, { [l.id]: e.target.value }), bankError: '' }),
        toggle: () => this.setState({ bankInclude: Object.assign({}, this.state.bankInclude, { [l.id]: !this.state.bankInclude[l.id] }), bankError: '' })
      };
    });
    const inclLines = pendingLines.filter(l => s.bankInclude[l.id]);
    const nIn = inclLines.filter(l => l.amount > 0).length;
    const nOut = inclLines.length - nIn;
    const stepIdx = { intro: 0, review: 1 }[s.bankStep];
    const bankSteps = ['Récupérer les opérations', 'Vérifier et valider'].map((t, i) => ({
      label: (i + 1) + '. ' + t,
      style: i === stepIdx ? 'background: #0a3d2e; color: #ffffff' : (i < stepIdx ? 'background: #e3f0e8; color: #0f4a38' : 'background: #f4f1e8; color: #5b6b63')
    }));

    const validateBank = () => {
      const st = this.state;
      const lines = (st.bankImported ? [] : st.bankLines).filter(l => st.bankInclude[l.id]);
      let members = st.members.slice();
      const ftNew = Object.assign({}, st.fundTotals);
      let nextRec = st.nextRec, nextDep = st.nextDep;
      const newOps = [], newExp = [];
      lines.slice().reverse().forEach(l => {
        const f = effFund(l, st);
        if (l.amount > 0) {
          const dm = detectMember(l, st.members);
          const asg = st.bankAssign[l.id] || 'ext';
          if (!dm && (asg === 'ext' || asg === 'fede')) {
            // Versement d'un non-adhérent (ou de la fédération) : accepté dans la caisse, la personne n'est pas ajoutée aux adhérents.
            const clean = String(l.label || '').replace(/^\s*(VIR(EMENT)?\s*(SEPA|INST(ANTANE)?|RECU|PERMANENT)?\s*(RECU|DE|EMIS)?\s*(M\.|MR|MME|M)?\s+)/i, '').trim();
            const nm = clean || (asg === 'fede' ? 'Fédération' : 'Non-adhérent');
            newOps.unshift({ toArr: 0, year: st.year, n: nextRec++, date: l.date, memberId: null, ext: asg, name: nm, fund: f, occ: f === 'bark' ? (occFromText(l.label + ' ' + l.ref) || 'Barkelou') : '', mode: 'Virement LCL', amount: l.amount, note: l.ref || '' });
            ftNew[f] = (ftNew[f] || 0) + l.amount;
            return;
          }
          const mid = dm ? dm.id : Number(asg);
          let m = members.find(x => x.id === mid);
          if (!m) return;
          if (l.iban && !m.iban) { members = members.map(x => x.id === mid ? Object.assign({}, x, { iban: l.iban }) : x); m = members.find(x => x.id === mid); }
          newOps.unshift({ toArr: f === 'mens' ? Math.min(m.arrears || 0, l.amount) : 0, year: st.year, n: nextRec++, date: l.date, memberId: mid, name: m.first + ' ' + m.last, fund: f, occ: f === 'bark' ? (occFromText(l.label + ' ' + l.ref) || 'Barkelou') : '', mode: 'Virement LCL', amount: l.amount, note: l.ref });
          members = members.map(x => x.id === mid ? applyPay(x, f, l.amount) : x);
          ftNew[f] = (ftNew[f] || 0) + l.amount;
        } else {
          newExp.unshift({ year: st.year, n: nextDep++, date: l.date, fund: f, occ: f === 'bark' ? (occFromText(l.label + ' ' + l.ref) || 'Barkelou') : '', type: detectType(l), who: l.who || l.label, mode: 'Prélèvement LCL', amount: -l.amount, note: l.ref });
        }
      });
      this.setState({ ops: newOps.concat(st.ops), expenses: newExp.concat(st.expenses), members, fundTotals: ftNew, nextRec, nextDep, bankImported: true, bankLines: [], bankSeen: Object.assign({}, st.bankSeen || {}, ...lines.map(l => ({ [l.key || l.id]: 1 }))), modal: null, bankStep: null, bankError: '' });
      this.audit('Banque LCL', 'Relevé LCL rapproché : ' + newOps.length + ' reçu(s) et ' + newExp.length + ' dépense(s) créés.');
    };

    const bank = {
      openBank: () => this.setState({ modal: 'bank', bankStep: (this.state.bankLines || []).length && !this.state.bankImported ? 'review' : 'intro', bankError: '' }),
      showBank: s.modal === 'bank',
      bankTitle: { intro: 'Connexion à LCL', review: 'Rapprocher les opérations' }[s.bankStep] || 'Relevé LCL',
      showBankSteps: stepIdx !== undefined, bankSteps,
      isBankIntro: s.bankStep === 'intro', isBankReview: s.bankStep === 'review',
      onBankFile: e => { const f = e.target.files && e.target.files[0]; try { e.target.value = ''; } catch (er) {} if (f) this.importBankFile(f); },
      bankLastImportTxt: s.bankLastImport ? 'Dernier relevé importé : ' + s.bankLastImport + '.' : 'Aucun relevé importé pour l’instant.',
      bankRows, noBankRows: bankRows.length === 0,
      bankRowCount: pendingLines.length + ' nouvelle(s) opération(s)',
      bankSummary: inclLines.length ? nIn + ' reçu(s) et ' + nOut + ' dépense(s) seront créés.' : 'Aucune opération sélectionnée.',
      validateBank,
      bankLater: () => this.setState({ modal: null, bankStep: null, bankError: '', bankLines: [], bankImported: true }),
      hasBankError: !!s.bankError, bankError: s.bankError,
      bankBtnLabel: 'Connexion à LCL',
      bankApiOn: !!s.bankApi, bankApiOff: !s.bankApi,
      bankSetupTxt: 'Pas encore installée : une fois le serveur bancaire du Dahira configuré (installation unique et gratuite), un clic suffira pour récupérer toutes les opérations et le solde du compte.',
      goBankSettings: () => { this.setState({ modal: null, tab: 'doc', docSub: 'set' }); setTimeout(() => { try { const el = document.getElementById('banque-lcl'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {} }, 120); }, bankSyncNow: () => this.bankSync(), bankTestNow: () => this.bankTest(),
      bankSyncLbl: s.bankBusy ? 'Récupération en cours…' : 'Récupérer les opérations',
      bankSinceTxt: s.bankLastSync ? ' depuis la dernière synchronisation (' + new Date(s.bankLastSync).toLocaleDateString('fr-FR') + ')' : ' des 90 derniers jours',
      bankApi: s.bankApi || '', bankKey: s.bankKey || '', onBankApi: e => this.setState({ bankApi: String(e.target.value || '').trim(), bankApiMsg: '' }), onBankKey: e => this.setState({ bankKey: e.target.value, bankApiMsg: '' }),
      bankConnectHref: s.bankApi ? String(s.bankApi).replace(/\/$/, '') + '/connect?key=' + encodeURIComponent(s.bankKey || '') : '#',
      hasBankApiMsg: !!s.bankApiMsg, bankApiMsg: s.bankApiMsg || '',
      hasBankBalance: typeof s.bankApiBalance === 'number', bankBalanceTxt: typeof s.bankApiBalance === 'number' ? s.bankApiBalance.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €' : '', bankBalanceDateTxt: s.bankApiBalanceDate ? 'au ' + new Date(s.bankApiBalanceDate).toLocaleDateString('fr-FR') : '',
      bankBtnStyle: 'background: transparent; color: #e9c766; border: 1.5px solid #c59b27',
      bankDot: 'transparent'
    };

    const KINDS = { event: 'Événement', cloture: 'Clôture de collecte', reunion: 'Réunion' };
    const dayDiff = d => { try { return Math.round((new Date(d + 'T12:00:00') - new Date(today + 'T12:00:00')) / 86400000); } catch (e) { return 0; } };
    const longDate = d => { try { return new Date(d + 'T12:00:00').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return d; } };
    const evMessage = ev => 'Dahira Fawaa Idou Darayni : ' + (ev.kind === 'cloture' ? 'clôture de la collecte « ' + ev.title.replace(/^Clôture de la collecte\s*/i, '') + ' »' : ev.title) + ' le ' + (ev.date ? longDate(ev.date) : '[date]') + (ev.time ? ' à ' + ev.time.replace(':', 'h') : '') + (ev.place ? ', ' + ev.place : '') + '.' + (ev.desc ? ' ' + ev.desc : '') + ' Jërëjëf !';
    const openEventForm = ev => this.setState({ modal: 'event', evGoal: ev && ev.goal ? String(ev.goal) : '', evIndivSal: ev && ev.indivSal ? String(ev.indivSal) : '', evIndivEtu: ev && ev.indivEtu ? String(ev.indivEtu) : '', evRemindMonths: ev ? String(ev.remindMonths == null ? 1 : ev.remindMonths) : '3', evShort: ev ? (ev.short || '') : '', evId: ev ? ev.id : null, evKind: ev ? ev.kind : 'event', evTitle: ev ? ev.title : '', evDate: ev ? ev.date : '', evTime: ev ? ev.time : '', evPlace: ev ? ev.place : '', evFund: ev ? ev.fund : '', evDesc: ev ? ev.desc : '', evNotify: false, evChannel: 'SMS', evReminder: ev ? ev.remindEve !== false : true, evError: '' });
    const shiftDate = (d, months, days) => { try { const dt = new Date(d + 'T12:00:00'); if (months) { const day = dt.getDate(); dt.setMonth(dt.getMonth() + months); if (dt.getDate() !== day) dt.setDate(0); } if (days) dt.setDate(dt.getDate() + days); return dt.toISOString().slice(0, 10); } catch (e) { return d; } };
    const DEFAULT_EV_TPL = 'Rappel Saal {nom} : Jour J -{delai}';
    const evTpl = s.evTpl == null ? DEFAULT_EV_TPL : s.evTpl;
    const autoShort = t => { const T = deacc(t); if (T.includes('MAGAL')) return 'Magal'; if (T.includes('KEUR SERIGNE TOUBA') || /\bKST\b/.test(T)) return 'KST'; if (T.includes('JAYANTE') || T.includes('JOYANTE')) return 'Jayanté'; if (T.includes('KAZU')) return 'Kazu Rajab'; if (T.includes('BARKELOU')) return 'Barkelou'; return String(t || '').replace(/^Clôture de la collecte\s*/i, '').trim() || 'événement'; };
    const shortOf = ev => (ev.short && ev.short.trim()) || autoShort(ev.title);
    const remindMsg = (ev, r) => evTpl
      .split('{nom}').join(shortOf(ev))
      .split('{delai}').join(r ? r.delai : 'X mois')
      .split('{evenement}').join(ev.title)
      .split('{date}').join(ev.date ? longDate(ev.date) : '[date]')
      .split('{heure}').join(ev.time ? ' à ' + ev.time.replace(':', 'h') : '')
      .split('{lieu}').join(ev.place ? ', ' + ev.place : '');
    const remindersOf = (ev, keepPast) => {
      const out = [];
      const n = ev.remindMonths == null ? (ev.remindMonth === false ? 0 : 1) : Number(ev.remindMonths);
      for (let i = n; i >= 1; i--) out.push({ key: ev.id + '-m' + i, label: 'J -' + i + ' mois', delai: i + ' mois', date: shiftDate(ev.date, -i, 0) });
      if (ev.remindEve) out.push({ key: ev.id + '-eve', label: 'J -1 jour', delai: '1 jour', date: shiftDate(ev.date, 0, -1) });
      return keepPast ? out : out.filter(r => r.date >= shiftDate(today, 0, -7));
    };
    // Objectifs d'un rendez-vous : collectif (montant total) et/ou individuel (salarié / étudiant), sur la caisse liée.
    const goalOf = ev => {
      if (!ev.fund) return null;
      const sal = Number(ev.indivSal) || 0, etu = Number(ev.indivEtu) || 0, goal = Number(ev.goal) || 0;
      const indiv = sal > 0 || etu > 0;
      const dueOf = m => (m && m.goals && m.goals[ev.fund] > 0 ? m.goals[ev.fund] : (m.student ? (etu || sal) : (sal || etu)));
      // La collecte d'un rendez-vous peut chevaucher deux années : on compte depuis son année de lancement, même après le passage à l'année suivante.
      const since = Number(ev.startYear) || Y;
      const arch = (s.archives || []).filter(a => a.year >= since);
      const paidOf = m => (ev.id === 2 ? kstPaid(m) : (m[ev.fund] || 0) + arch.reduce((t, a) => { const x = a.members.find(mm => mm.id === m.id); return t + (x ? (x[ev.fund] || 0) : 0); }, 0));
      const indivTotal = indiv ? s.members.reduce((a, m) => a + dueOf(m), 0) : 0;
      const collected = indiv ? s.members.reduce((a, m) => a + Math.min(paidOf(m), dueOf(m)), 0) : (s.fundTotals[ev.fund] || 0) + arch.reduce((t, a) => t + ((a.inBy || {})[ev.fund] || 0), 0);
      return { indiv, dueOf, paidOf, collected, since, target: goal || indivTotal };
    };
    // Un rendez-vous passé reste affiché tant que sa collecte n'a pas atteint l'objectif ; le trésorier peut aussi le supprimer.
    const evOpen = ev => { if (!ev.date) return false; if (dayDiff(ev.date) >= 0) return true; const g = goalOf(ev); return !!(g && g.target > 0 && g.collected < g.target); };
    const upcoming = s.events.filter(evOpen).sort((a, b) => (a.date + (a.time || '')).localeCompare(b.date + (b.time || '')));
    const events = upcoming.map(ev => {
      const dd = dayDiff(ev.date);
      let day = '', month = '';
      try { const dt = new Date(ev.date + 'T12:00:00'); day = String(dt.getDate()); month = dt.toLocaleDateString('fr-FR', { month: 'short' }).replace('.', ''); } catch (e) {}
      const parts = [];
      if (ev.hijri) parts.push(ev.hijri);
      if (ev.time) parts.push(ev.time.replace(':', 'h'));
      if (ev.place) parts.push(ev.place);
      if (ev.fund) parts.push('Collecté à ce jour : ' + eur(s.fundTotals[ev.fund] || 0));
      const partsMember = parts.filter(p => p.indexOf('Collecté') !== 0);
      if (ev.desc) partsMember.push(ev.desc);
      return {
        ...(() => {
          const g = goalOf(ev);
          if (!g) return { hasColl: false, hasGoal: false, pct: 0, collTxt: '', myPart: '', hasMyPart: false };
          const myM = isMember ? (s.members.find(x => x.id === user.memberId) || s.members[0]) : null;
          const mine = myM && g.indiv ? g.dueOf(myM) : 0;
          const myPaid = myM ? g.paidOf(myM) : 0;
          const myPart = mine ? 'Votre part : ' + eur(mine) + ' · versé ' + eur(Math.min(myPaid, mine)) + (mine > myPaid ? ' · reste ' + eur(mine - myPaid) : ' · réglé, Barakallahou fik') : '';
          return { hasColl: true, hasGoal: g.target > 0, pct: g.target ? Math.min(100, Math.round(g.collected / g.target * 100)) : 0, collTxt: 'Collecté ' + (g.since < Y ? 'depuis ' + g.since + ' ' : '') + eur(g.collected) + (g.target ? ' · reste ' + eur(Math.max(0, g.target - g.collected)) + ' sur ' + eur(g.target) : ''), myPart, hasMyPart: !!myPart };
        })(),
        day, month, title: ev.title, kindLabel: ev.kind === 'cloture' ? KINDS.cloture + ' ' + shortOf(ev) : KINDS[ev.kind],
        kindColor: ev.kind === 'cloture' ? '#e9c766' : '#9fc2b3',
        countdown: dd < 0 ? 'passé · collecte à compléter' : (dd === 0 ? 'aujourd’hui' : (dd === 1 ? 'demain' : 'dans ' + dd + ' jours')),
        badgeStyle: ev.kind === 'cloture' ? 'background: #fbf3dc; color: #0a3d2e; box-shadow: inset 0 0 0 2px #c59b27' : (ev.kind === 'event' ? 'background: #c59b27; color: #0a3d2e' : 'background: rgba(255,255,255,0.1); color: #e9c766'),
        sub: parts.join(' · ') || longDate(ev.date),
        subMember: partsMember.join(' · ') || longDate(ev.date),
        notifTxt: (remindersOf(ev).map(r => r.label + ' : ' + (s.evSent[r.key] ? 'envoyé' : (r.date < today ? 'à envoyer' : fdate(r.date)))).join(' · ') || 'Aucun rappel programmé') + (ev.notified ? ' · prévenus le ' + fdate(ev.notified.date) : ''),
        edit: () => openEventForm(ev),
        hasPoster: !!ev.poster,
        poster: ev.poster || '',
        sharePoster: () => {
          const text = remindMsg(ev, { delai: '' }).replace(' : Jour J -', '') + (ev.desc ? ' ' + ev.desc : '');
          try {
            fetch(ev.poster).then(r => r.blob()).then(b => {
              const file = new File([b], 'affiche-' + (ev.short || 'dahira') + '.jpg', { type: b.type || 'image/jpeg' });
              if (navigator.canShare && navigator.canShare({ files: [file] })) { navigator.share({ files: [file], text: ev.title + ' : ' + (ev.desc || '') }).catch(() => {}); }
              else { window.open(ev.poster, '_blank', 'noopener'); this.notify('Affiche ouverte : enregistrez-la puis envoyez-la dans le groupe WhatsApp.'); }
            }).catch(() => { window.open(ev.poster, '_blank', 'noopener'); });
          } catch (e) { this.notify('Partage indisponible dans cet aperçu.'); }
        }
      };
    });
    const evDraft = { kind: s.evKind, title: s.evTitle || '[titre]', date: s.evDate, time: s.evTime, place: s.evPlace, desc: s.evDesc };
    const allReminders = [];
    upcoming.forEach(ev => remindersOf(ev).forEach(r => allReminders.push(Object.assign({ ev }, r))));
    allReminders.sort((a, b) => a.date.localeCompare(b.date));
    const pendingReminders = allReminders.filter(r => !s.evSent[r.key]);
    const reminderRows = allReminders.map(r => {
      const sent = s.evSent[r.key];
      const late = !sent && r.date < today, now = !sent && r.date === today;
      const msg = remindMsg(r.ev, r);
      return {
        dateTxt: fdate(r.date), title: r.ev.title, label: r.label + ' · jour J le ' + fdate(r.ev.date),
        status: sent ? 'Envoyé le ' + fdate(sent) : (late ? 'Date dépassée : à envoyer' : (now ? 'À envoyer aujourd’hui' : 'Programmé')),
        statusBg: sent ? '#e3f0e8' : (late || now ? '#fdeaea' : '#fbf3dc'), statusFg: sent ? '#0f4a38' : (late || now ? '#8f2424' : '#5c450b'),
        msg, wa: 'https://wa.me/?text=' + encodeURIComponent(msg),
        mark: () => this.setState({ evSent: Object.assign({}, this.state.evSent, { [r.key]: today }) })
      };
    });
    const evt = {
      events, noEvents: events.length === 0,
      eventsShown: s.evShowAll ? events : events.slice(0, 5),
      hasMoreEvents: events.length > 5,
      moreEventsTxt: s.evShowAll ? 'Afficher seulement les 5 prochains' : 'Voir les ' + (events.length - 5) + ' autres rendez-vous (jusqu’en ' + (upcoming.length ? upcoming[upcoming.length - 1].date.slice(0, 4) : '') + ')',
      toggleEvents: () => this.setState({ evShowAll: !this.state.evShowAll }),
      openEventNew: () => openEventForm(null),
      showEvent: s.modal === 'event',
      evModalTitle: s.evId ? 'Modifier le rendez-vous' : 'Nouveau rendez-vous',
      evEditing: !!s.evId,
      evKinds: Object.keys(KINDS).map(k => ({ label: KINDS[k], pressed: String(s.evKind === k), style: chip(s.evKind === k), pick: () => this.setState({ evKind: k, evTitle: k === 'cloture' && !this.state.evTitle ? 'Clôture de la collecte ' : this.state.evTitle }) })),
      evDateLabel: s.evKind === 'cloture' ? 'Date de clôture' : 'Date',
      evTitle: s.evTitle, evDate: s.evDate, evTime: s.evTime, evPlace: s.evPlace, evFund: s.evFund, evDesc: s.evDesc,
      onEvTitle: e => this.setState({ evTitle: e.target.value, evError: '' }), onEvDate: e => this.setState({ evDate: e.target.value, evError: '' }),
      onEvTime: bind('evTime'), onEvPlace: bind('evPlace'), onEvFund: bind('evFund'), onEvDesc: bind('evDesc'),
      evNotify: s.evNotify, toggleEvNotify: () => this.setState({ evNotify: !this.state.evNotify }),
      evReminder: s.evReminder, toggleEvReminder: () => this.setState({ evReminder: !this.state.evReminder }),
      evRemindMonths: s.evRemindMonths, onEvRemindMonths: bind('evRemindMonths'),
      evShort: s.evShort, onEvShort: bind('evShort'), evShortPh: 'Ex : ' + autoShort(s.evTitle || 'Grand Magal'),
      evScheduleTxt: s.evDate ? (remindersOf({ id: 0, date: s.evDate, remindMonths: s.evRemindMonths, remindEve: s.evReminder }, true).map(r => r.label + ' : ' + (r.date < today ? 'tout de suite' : fdate(r.date))).join(' · ') || 'Aucun rappel') : 'Choisissez d’abord la date du jour J',
      evEveDateTxt: s.evDate ? 'le ' + fdate(shiftDate(s.evDate, 0, -1)) : 'choisissez d’abord la date',
      reminderRows, noReminders: reminderRows.length === 0,
      reminderBtnTxt: 'Rappels programmés · ' + pendingReminders.length,
      openReminders: () => this.setState({ modal: 'reminders' }),
      showReminders: s.modal === 'reminders',
      evTpl, onEvTpl: e => this.setState({ evTpl: e.target.value }), resetEvTpl: () => this.setState({ evTpl: null }),
      remindersIntro: pendingReminders.length + ' rappel(s) à venir : un rappel chaque mois avant le jour J (J -3 mois, J -2 mois, J -1 mois…) et la veille si coché.',
      evChannel: s.evChannel, onEvChannel: bind('evChannel'),
      evPreview: (s.evDate ? remindersOf({ id: 0, date: s.evDate, remindMonths: s.evRemindMonths, remindEve: s.evReminder }, true) : [{ delai: (s.evRemindMonths !== '0' ? s.evRemindMonths + ' mois' : '1 jour') }]).slice(0, 3).map(r => remindMsg(Object.assign({}, evDraft, { short: s.evShort }), r)).join('\n'),
      hasEvError: !!s.evError, evError: s.evError,
      evSubmitLabel: s.evNotify ? 'Enregistrer et prévenir' : 'Enregistrer et programmer',
      evGoal: s.evGoal || '', evIndivSal: s.evIndivSal || '', evIndivEtu: s.evIndivEtu || '',
      onEvGoal: bind('evGoal'), onEvIndivSal: bind('evIndivSal'), onEvIndivEtu: bind('evIndivEtu'),
      evGoalPreview: (() => { const tmp = { id: s.evId || -1, fund: s.evFund, goal: s.evGoal, indivSal: s.evIndivSal, indivEtu: s.evIndivEtu }; const g = goalOf(tmp); if (!s.evFund) return 'Choisissez une caisse liée pour suivre la collecte.'; if (!g || !g.target) return 'Sans objectif : seul le montant collecté sera affiché.'; return 'Objectif ' + eur(g.target) + (g.indiv && !(Number(s.evGoal) > 0) ? ' (somme des parts individuelles)' : '') + ' · déjà collecté ' + eur(g.collected); })(),
      submitEvent: e => {
        e.preventDefault();
        const st = this.state;
        if (!st.evTitle.trim()) { this.setState({ evError: 'Donnez un titre au rendez-vous.' }); return; }
        if (!st.evDate) { this.setState({ evError: 'Choisissez la date.' }); return; }
        if (st.evDate < today) { this.setState({ evError: 'La date est déjà passée.' }); return; }
        if (!st.evFund && (Number(st.evGoal) > 0 || Number(st.evIndivSal) > 0 || Number(st.evIndivEtu) > 0)) { this.setState({ evError: 'Pour suivre un objectif, choisissez la caisse liée.' }); return; }
        const id = st.evId || st.nextEventId;
        const prev = st.events.find(x => x.id === id);
        const ev = { id, startYear: prev && prev.startYear ? prev.startYear : Y, hijri: prev && prev.date === st.evDate ? prev.hijri : '', kind: st.evKind, title: st.evTitle.trim(), date: st.evDate, time: st.evTime, place: st.evPlace.trim(), fund: st.evFund, goal: Number(String(st.evGoal || '').replace(',', '.')) || 0, indivSal: Number(String(st.evIndivSal || '').replace(',', '.')) || 0, indivEtu: Number(String(st.evIndivEtu || '').replace(',', '.')) || 0, desc: st.evDesc.trim(), short: st.evShort.trim() || autoShort(st.evTitle), remindMonths: Number(st.evRemindMonths) || 0, remindEve: st.evReminder, channel: st.evChannel, notified: st.evNotify ? { date: today, channel: st.evChannel, count: st.members.length } : (prev ? prev.notified : null) };
        const list = st.evId ? st.events.map(x => x.id === id ? ev : x) : st.events.concat([ev]);
        this.setState({ events: list, nextEventId: st.evId ? st.nextEventId : st.nextEventId + 1, modal: null });
        const rs = remindersOf(ev, false); this.audit('Rendez-vous', 'Rendez-vous « ' + ev.title + ' » (' + fdate(ev.date) + ') enregistré.' + (rs.length ? ' Rappels programmés : ' + rs.map(r => r.label + ' (' + (r.date < today ? 'tout de suite' : fdate(r.date)) + ')').join(', ') + '.' : '') + (st.evNotify ? ' Barkelou prévenus par ' + st.evChannel + ' (simulation).' : ''));
      },
      deleteEvent: () => { const st = this.state; const gone = st.events.find(x => x.id === st.evId); this.setState({ events: st.events.filter(x => x.id !== st.evId), modal: null }); this.audit('Rendez-vous', 'Rendez-vous « ' + (gone ? gone.title : '') + ' » supprimé.'); }
    };

    const closeYear = auto => {
      const st = this.state;
      const Yc = st.year;
      const yExp = st.expenses.filter(x => !x.cancelled && yearOf(x) === String(Yc));
      const outBy = {};
      expKeys.forEach(k => { outBy[k] = yExp.filter(x => x.fund === k).reduce((a, x) => a + x.amount, 0); });
      outBy.autres += st.outBase || 0;
      const totIn = allKeys.reduce((a, k) => a + (st.fundTotals[k] || 0), 0);
      const totOut = expKeys.reduce((a, k) => a + outBy[k], 0);
      const soldeC = (st.opening == null ? 5320 : st.opening) + totIn - totOut;
      const snap = st.members.map(m => { const d = DUE(m); return { id: m.id, name: m.first + ' ' + m.last, mens: m.mens, magal: m.magal, kst: m.kst, jay: m.jay, bark: m.bark || 0, annual: d.annual, reste: d.reste, arrears: d.arrears }; });
      const archive = { year: Yc, opening: st.opening == null ? 5320 : st.opening, inBy: Object.assign({}, st.fundTotals), outBy, totIn, totOut, solde: soldeC, closedAt: today, members: snap };
      const members = st.members.map(m => { const d = DUE(m); return Object.assign({}, m, { arrears: d.arrears + d.reste, mens: d.credit, carried: d.credit, magal: 0, kst: 0, jay: 0, bark: 0, late: false }); });
      this.setState(Object.assign({ archives: [archive].concat(st.archives || []), year: Yc + 1, opening: soldeC, outBase: 0, fundTotals: { mens: 0, magal: 0, kst: 0, jay: 0, bark: 0 }, members, nextRec: 1, nextDep: 1, relSent: {} }, auto === true ? {} : { modal: null, tab: 'doc' }));
      this.audit('Année', 'Bonne année ' + (Yc + 1) + ' ! Le solde continue (' + eur(soldeC) + ') ; les mensualités ' + (Yc + 1) + ' démarrent et ce qui reste de ' + Yc + ' est suivi en arriéré.');
    };
    // Pas de clôture à faire : au 1er janvier, la plateforme passe toute seule à l'année suivante (le solde continue, les collectes à cheval sur deux années aussi).
    if (Y < todayYear && !this._rolling) { this._rolling = true; setTimeout(() => { this._rolling = false; if ((this.state.year || todayYear) < todayYear) closeYear(true); }, 0); }
    // Noms de famille en majuscules (aussi pour les données déjà enregistrées).
    // Numéros réels connus des membres du bureau (appliqués aussi aux données déjà enregistrées).
    if (!this._addedMT) {
      this._addedMT = true;
      if (!s.members.some(m => /^moustapha$/i.test(m.first || '') && /^thiam$/i.test(m.last || ''))) {
        const nowD = new Date();
        const nid = s.members.reduce((t, m) => Math.max(t, m.id), 0) + 1;
        const nm = { id: nid, first: 'Moustapha', last: 'THIAM', phone: '', iban: '', alias: '', student: false, dahiraMember: true, mens: 0, magal: 0, kst: 0, jay: 0, bark: 0, arrears: 0, late: false, joinMonth: nowD.getMonth(), joinYear: nowD.getFullYear(), matYear: nowD.getFullYear() };
        setTimeout(() => { if (!this.state.members.some(m => /^moustapha$/i.test(m.first || '') && /^thiam$/i.test(m.last || ''))) { this.setState({ members: this.state.members.concat(nm) }); this.audit('Adhérent', 'Moustapha THIAM ajouté comme adhérent (' + 'FID-' + String(nid).padStart(3, '0') + ').'); } }, 0);
      }
    }
    // Liste des adhérents avec leurs numéros (transmise le 17 novembre 2026) : numéros ajoutés, nouveaux adhérents créés. Une seule fois.
    if (!this._migPhones && !s.smsUser && !s.libOnly && (s.migDone || []).indexOf('tel-2026-11-17') < 0) {
      this._migPhones = true;
      const LST = [["DIENG", "Mor Talla", "0753113914", "Mor Talla|DIENG", "M"], ["FALL", "El Hadji", "0752922913", "El Hadji|FALL", "M"], ["MBOUP", "Mamy", "0744827218", null, "F"], ["CISSÉ", "Rokhaya", "0766214007", null, "F"], ["MBAYE", "Mor Talla", "0753334705", null, "M"], ["SOW", "Salimata", "0651393066", null, "F"], ["DIALLO", "Massamba", "0695017485", null, "M"], ["SOCK", "Ndeye Daba", "0767009067", null, "F"], ["FALL", "Aminata", "0673220304", null, "F"], ["THIAM", "Ndiogou", "0634295992", "Ndiogou|THIAM", "M"], ["MBAYE", "Adji Fatou", "0758879596", "Sokhna Adji Fatou|MBAYE", "F"], ["THIAM", "Moustapha", "0748530820", "Moustapha|THIAM", "M"], ["THIAM", "Serigne Saliou Khadim", "0778282959", "Saliou|THIAM", "M"], ["FALL", "Bilal", "0778096592", "Bilal|FALL", "M"], ["DIOP", "Magatte", "0631136024", "Magatte|DIOP", "M"], ["MBACKÉ", "Souhaibou", "0744746735", "Sonhibou|MBACKÉ", "M"], ["TALL", "Oumar", "0673226031", "Oumar|TALL", "M"], ["TINE", "Mbagnick", "0758899308", null, "M"], ["COULIBALY", "Fatou", "0749878943", "Sokhna Fatou|COULIBALY", "F"], ["NDIAYE", "Bamba", "0673477855", "Bamba|NDIAYE", "M"], ["GUEYE", "Serigne Falilou", "0769271603", null, "M"], ["THIAM", "Sokhna", "0753296216", "Sokhna Diakhou|THIAM", "F"], ["NDIR", "Magaye", "0751232555", "Magaye|NDIR", "M"], ["KANE", "Oumar", "0685431471", "Oumar|KANE", "M"], ["DIALLO", "Mamadou", "0749038839", "Mamadou|DIALLO", "M"], ["NDIAYE", "Serigne Tacko", "0764013982", null, "M"], ["MBENGUE", "Mame Anta", "0769516930", null, "F"], ["NDIR", "Moustapha", "0652488627", "Moustapha|NDIR", "M"], ["SENE", "Alioune", "0651594035", "Alioune|SENE", "M"], ["DIOP", "Ahmed Fadel", "0751555226", "Fadel|DIOP", "M"], ["NIANG", "Mame Diarra", "0631497283", "Sokhna Mame Diarra|NIANG", "F"], ["DIA", "Awa Dieynaba", "0745440030", null, "F"], ["DJIGUEUL", "Mamadou", "0751492959", "Modou|DJIGUEUL", "M"], ["SYLLA", "Aminata", "0751342750", null, "F"], ["MIRANDA", "Sokhna Awa", "0695126287", null, "F"], ["DIOP", "Cheikh", "0785697345", null, "M"], ["NIANG", "Moustapha", "0759264950", "Moustapha|NIANG", "M"], ["GUEYE", "Sokhna", "0752762980", "Sokhna|GUEYE", "F"]];
      const fold = v => String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z]+/g, ' ').trim();
      const fmt = t => String(t).replace(/\D/g, '').replace(/(\d{2})(?=\d)/g, '$1 ');
      setTimeout(() => {
        const st = this.state; if ((st.migDone || []).indexOf('tel-2026-11-17') >= 0) return;
        let members = st.members.slice(); let nid = members.reduce((t, m) => Math.max(t, m.id), 0);
        const nowD = new Date(); let upd = 0; const added = [];
        const seen = new Set();
        LST.forEach(([last, first, tel, key, sex]) => {
          const k = key ? key.split('|') : null;
          let i = k ? members.findIndex(m => fold(m.first) === fold(k[0]) && fold(m.last) === fold(k[1])) : -1;
          if (i < 0) i = members.findIndex(m => fold(m.first) === fold(first) && fold(m.last) === fold(last));
          if (i >= 0) { seen.add(members[i].id); const m = members[i]; const ph = fmt(tel); const patch = { phone: ph }; if (!m.sex) patch.sex = sex;
            if (String(m.phone || '').replace(/\D/g, '') !== tel.replace(/\D/g, '')) upd++;
            members[i] = Object.assign({}, m, patch); return; }
          nid += 1;
          members.push({ id: nid, first, last, phone: fmt(tel), sex, iban: '', alias: '', student: false, dahiraMember: true, mens: 0, magal: 0, kst: 0, jay: 0, bark: 0, arrears: 0, late: false, joinMonth: nowD.getMonth(), joinYear: nowD.getFullYear(), matYear: nowD.getFullYear() });
          seen.add(nid); added.push(first + ' ' + last);
        });
        // Les numéros d'exemple des adhérents absents de la liste sont effacés (à compléter dans leur fiche).
        let cleared = 0; members = members.map(m => { if (seen.has(m.id) || !m.phone) return m; cleared++; return Object.assign({}, m, { phone: '' }); });
        this.setState({ members, migDone: (st.migDone || []).concat(['tel-2026-11-17']) });
        this.audit('Adhérents', 'Liste du 17/11/2026 : ' + upd + ' numéro(s) de téléphone enregistré(s), ' + added.length + ' nouvel(le)s adhérent(e)s (' + added.join(', ') + '), ' + cleared + ' numéro(s) d’exemple effacé(s).');
      }, 30);
    }
    if (!this._phoneFix) {
      const fix = s.members.map(m => { const k = KNOWN_PHONES[(m.first || '') + '|' + String(m.last || '').toUpperCase()]; return k && String(m.phone || '').replace(/\D/g, '') !== k.replace(/\D/g, '') ? Object.assign({}, m, { phone: k }) : m; });
      this._phoneFix = true;
      if (fix.some((m, i) => m !== s.members[i])) setTimeout(() => this.setState({ members: this.state.members.map(m => { const k = KNOWN_PHONES[(m.first || '') + '|' + String(m.last || '').toUpperCase()]; return k && String(m.phone || '').replace(/\D/g, '') !== k.replace(/\D/g, '') ? Object.assign({}, m, { phone: k }) : m; }) }), 0);
    }
    if (!this._wero && ((s.ops || []).some(o => o.mode === 'Wave') || (s.expenses || []).some(x => x.mode === 'Wave') || /Wave/.test((s.relTemplate || '') + (s.evTpl || '')))) {
      this._wero = true;
      setTimeout(() => this.setState({
        ops: (this.state.ops || []).map(o => (o.mode === 'Wave' ? Object.assign({}, o, { mode: 'Wero' }) : o)),
        expenses: (this.state.expenses || []).map(x => (x.mode === 'Wave' ? Object.assign({}, x, { mode: 'Wero' }) : x)),
        relTemplate: typeof this.state.relTemplate === 'string' ? this.state.relTemplate.replace(/Wave/g, 'Wero') : this.state.relTemplate,
        evTpl: typeof this.state.evTpl === 'string' ? this.state.evTpl.replace(/Wave/g, 'Wero') : this.state.evTpl
      }), 0);
    }
    if (!this._upNorm && (s.members.some(m => m.last && m.last !== m.last.toLocaleUpperCase('fr-FR')))) {
      this._upNorm = true;
      setTimeout(() => {
        const st = this.state; const U = t => String(t || '').toLocaleUpperCase('fr-FR');
        const members = st.members.map(m => Object.assign({}, m, { last: U(m.last) }));
        const nameOf = id => { const m = members.find(x => x.id === id); return m ? m.first + ' ' + m.last : null; };
        const ops = st.ops.map(o => (nameOf(o.memberId) ? Object.assign({}, o, { name: nameOf(o.memberId) }) : o));
        const archives = (st.archives || []).map(a => Object.assign({}, a, { members: (a.members || []).map(x => (nameOf(x.id) ? Object.assign({}, x, { name: nameOf(x.id) }) : x)) }));
        this.setState({ members, ops, archives });
      }, 0);
    }
    const downloadArchive = ar => {
      if (!isStaff) return;
      try {
        const st = this.state;
        const inYear = o => yearOf(o) === String(ar.year);
        const rows = [['Bilan de l’année', ar.year], ['Passage à l’année suivante le', ar.closedAt], ['Solde au 1er janvier ' + ar.year, ar.opening]];
        allKeys.forEach(k => { if (k !== 'att' || ar.inBy[k]) rows.push(['Entrées · ' + F[k].name, ar.inBy[k] || 0]); });
        expKeys.forEach(k => rows.push(['Sorties · ' + EXP[k].label, -(ar.outBy[k] || 0)]));
        rows.push(['Total des entrées', ar.totIn], ['Total des sorties', -ar.totOut], ['Solde reporté en ' + (ar.year + 1), ar.solde], []);
        rows.push(['Type', 'N°', 'Date', 'Nom', 'Caisse / catégorie', 'Mode', 'Montant (€)']);
        st.ops.filter(o => !o.cancelled && inYear(o)).forEach(o => rows.push(['Entrée', rec(o.n, o.date, o.year), o.date, pubName(o), fundLbl(o), o.mode, o.amount]));
        st.expenses.filter(x => !x.cancelled && inYear(x)).forEach(x => rows.push(['Sortie', dep(x.n, x.date, x.year), x.date, pubWho(x), expLbl(x) + ' · ' + (x.type || 'Autre'), x.mode, -x.amount]));
        rows.push([], ['Adhérent', 'Mensualités versées', 'Dû ' + ar.year, 'Reste ' + ar.year, 'Arriéré antérieur', 'Grand Magal', 'KST', 'Jayanté', 'Barkelou']);
        ar.members.filter(m => isStaff || m.id === myId).forEach(m => rows.push([m.name, m.mens, m.annual, m.reste, m.arrears, m.magal, m.kst, m.jay, m.bark || 0]));
        const csv = '﻿' + rows.map(r => r.map(c => '"' + String(c).replace(/"/g, '""') + '"').join(';')).join('\n');
        saveFile('bilan-cloture-dahira-' + ar.year + '.csv', new Blob([csv], { type: 'text/csv;charset=utf-8' }));
        this.audit('Export', 'Bilan ' + ar.year + ' téléchargé.');
      } catch (err) { this.notify('Le téléchargement est bloqué dans cet aperçu ; il fonctionnera sur le vrai site.'); }
    };
    const closeLate = actM.filter(m => { const d = DUE(m); return d.reste + d.arrears > 0; });
    const closeArrTotal = closeLate.reduce((a, m) => { const d = DUE(m); return a + d.reste + d.arrears; }, 0);
    const yr = {
      yearTxt: String(Y), prevYearTxt: String(Y - 1), nextYearTxt: String(Y + 1),
      needsRollover: false,
      rolloverTitle: 'Bonne année ' + todayYear + ' ! L’exercice ' + Y + ' n’est pas encore clôturé.',
      rolloverTxt: 'Une fois les derniers versements de ' + Y + ' enregistrés, clôturez l’exercice : le bilan ' + Y + ' sera archivé et les mensualités repartiront à 120 € pour ' + (Y + 1) + '.',
      showClose: s.modal === 'close', openClose: () => this.setState({ modal: 'close' }), closeYear,
      closeEarly: Y >= todayYear && today < Y + '-12-01',
      closeWarn: 'Nous sommes le ' + fdate(today) + '. On clôture normalement l’exercice ' + Y + ' après le 31 décembre : les mensualités de ' + Y + ' non encore versées passeront en arriéré.',
      closeHint: Y < todayYear ? 'L’année ' + Y + ' est terminée : pensez à clôturer l’exercice pour démarrer ' + (Y + 1) + '.' : 'À faire après le 31 décembre : archive le bilan ' + Y + ' et remet les compteurs à zéro pour ' + (Y + 1) + '.',
      closeArrearsTxt: closeLate.length ? closeLate.length + ' adhérent(s) n’ont pas tout réglé : ' + eur(closeArrTotal) + ' passeront en arriéré sur ' + (Y + 1) + ' et resteront à percevoir.' : 'Tous les adhérents ont réglé leurs mensualités : aucun arriéré.',
      closeSoldeTxt: eur(solde),
      hasArchives: (s.archives || []).length > 0,
      archives: (s.archives || []).map(ar => ({
        year: String(ar.year), closedTxt: 'Passage à ' + (ar.year + 1) + ' le ' + fdate(ar.closedAt),
        inTxt: eur(ar.totIn), outTxt: eur(ar.totOut), soldeTxt: eur(ar.solde), openingTxt: eur(ar.opening),
        detail: allKeys.filter(k => k !== 'att' || ar.inBy[k]).map(k => F[k].short + ' ' + eur(ar.inBy[k] || 0)).join(' · '),
        download: () => downloadArchive(ar)
      }))
    };
    const ROLES = { president: 'Président', tresorier: 'Trésorier', admin: 'Administrateur', membre: 'Membre' };
    const norm = p => { let d = String(p || '').replace(/\D/g, ''); if (d.startsWith('33')) d = '0' + d.slice(2); return d; };
    const BUREAU = { '0600000001': 'president', '0600000002': 'tresorier', '0600000003': 'admin' };
    const BUREAU_NAMES = { president: 'Bamba NDIAYE', tresorier: 'Alioune SENE', admin: 'Mor Talla DIENG' };
    const KW_HIDE = ['COTIS', 'MENSUEL', 'KEUR S TOUBA', 'JOYANTE', 'DJAYANTE', 'BARKEELU', 'KHASSAIDES'];
    const kwOf = f => { const k = KW.find(x => x.fund === f); return k ? k.words.filter(w => w.length > 2 && KW_HIDE.indexOf(w) < 0).slice(0, 3) : []; };
    const guideKw = [['mens', 'Mensualité', 'MENSUALITE NOVEMBRE'], ['magal', 'Grand Magal', 'MAGAL'], ['kst', 'Saas Keur Serigne Touba', 'KST'], ['jay', 'Jayanté & entraide', 'JAYANTE'], ['bark', 'Barkelou', 'BARKELOU KAZU RAJAB']]
      .map(r => ({ name: r[1], words: (r[0] === 'bark' ? ['BARKELOU'].concat(kwOf('bark').filter(w => w === 'KHASSAIDE')) : kwOf(r[0]).filter(w => w !== 'COTIS')).join(' · ') || r[2].split(' ')[0], example: r[2] }));
    // Données du rapport financier pour l'Assemblée générale
    const reportData = (() => {
      // Période choisie (Du / Au) : sinon, l'exercice en cours.
      const P = s.repFrom || '', Q = s.repTo || '', per = !!(P || Q);
      const yExp = s.expenses.filter(x => !x.cancelled && (per ? inRange(x.date, P, Q) : yearOf(x) === String(Y)));
      const yOps = s.ops.filter(o => !o.cancelled && (per ? inRange(o.date, P, Q) : yearOf(o) === String(Y)));
      const outRows = expKeys.map(k => [EXP[k].label, yExp.filter(x => x.fund === k).reduce((t, x) => t + x.amount, 0) + (k === 'autres' && !per ? (s.outBase || 0) : 0)]);
      const types = {}; yExp.forEach(x => { const t = x.type || 'Autre'; types[t] = (types[t] || 0) + x.amount; });
      if (s.outBase && !per) types['Dépenses antérieures non détaillées'] = (types['Dépenses antérieures non détaillées'] || 0) + s.outBase;
      const typeRows = Object.keys(types).map(t => [t, types[t]]).sort((a, b) => b[1] - a[1]);
      const dIn = yOps.reduce((t, o) => t + o.amount, 0), dOut = yExp.reduce((t, x) => t + x.amount, 0);
      const undIn = Math.max(0, annualIn - dIn), undOut = Math.max(0, annualOut - dOut);
      let run = opening + undIn - undOut;
      const lastM = Number(today.slice(0, 4)) > Y ? 11 : curMEx;
      const months = [];
      for (let i = 0; i <= lastM; i++) {
        const mm = String(Y) + '-' + String(i + 1).padStart(2, '0');
        const a = yOps.filter(o => o.date.slice(0, 7) === mm).reduce((t, o) => t + o.amount, 0);
        const b = yExp.filter(x => x.date.slice(0, 7) === mm).reduce((t, x) => t + x.amount, 0);
        run += a - b; months.push([MOIS[i].charAt(0).toUpperCase() + MOIS[i].slice(1), a, b, run]);
      }
      // Version « période » : solde d'ouverture, recettes, dépenses et mois calculés sur les dates choisies.
      let pv = null;
      if (per) {
        const pOpen = jtStart + mvAll.filter(m => P && m.date < P).reduce((t, m) => t + m.amt, 0);
        const dates = yOps.map(o => o.date).concat(yExp.map(x => x.date)).sort();
        const a0 = (P || dates[0] || today).slice(0, 7), b0 = (Q && Q < today ? Q : today).slice(0, 7);
        const pm = []; let cur = a0, prun = pOpen, guard = 0;
        while (cur <= b0 && guard++ < 240) {
          const ai = yOps.filter(o => o.date.slice(0, 7) === cur).reduce((t, o) => t + o.amount, 0);
          const bi = yExp.filter(x => x.date.slice(0, 7) === cur).reduce((t, x) => t + x.amount, 0);
          prun += ai - bi; const mi = Number(cur.slice(5, 7)) - 1;
          pm.push([MOIS[mi].charAt(0).toUpperCase() + MOIS[mi].slice(1) + ' ' + cur.slice(0, 4), ai, bi, prun]);
          const ny = mi === 11 ? Number(cur.slice(0, 4)) + 1 : Number(cur.slice(0, 4)); cur = ny + '-' + String(mi === 11 ? 1 : mi + 2).padStart(2, '0');
        }
        const oi = {}, oo = {};
        yOps.filter(o => o.fund === 'bark').forEach(o => { const k = occN(o.occ); oi[k] = (oi[k] || 0) + o.amount; });
        yExp.filter(x => x.fund === 'bark').forEach(x => { const k = occN(x.occ); oo[k] = (oo[k] || 0) + x.amount; });
        const pFrom = P || dates[0] || today, pTo = Q && Q < today ? Q : today;
        pv = { pOpen, pm, oi, oo, pFrom, pTo, pEnd: pOpen + dIn - dOut };
      }
      const D = s.members.map(m => DUE(m));
      const dueSum = D.reduce((t, d) => t + d.annual, 0), paidSum = s.members.reduce((t, m, i) => t + Math.min(m.mens, D[i].annual), 0);
      const arr = D.reduce((t, d) => t + d.arrears, 0);
      const memberRows = [
        ['Nombre d’adhérents', String(actM.length) + ' (dont ' + actM.filter(m => m.student).length + ' étudiants)' + (inactiveMembers.length ? ' · ' + inactiveMembers.length + ' inactif(s) depuis plus d’un an' : '')],
        ['À jour / en retard', D.filter(d => !d.late).length + ' / ' + D.filter(d => d.late).length],
        ['Soldés pour l’année / en avance', D.filter(d => d.solde).length + ' / ' + D.filter(d => d.advance || d.credit).length],
        ['Mensualités versées', eur(paidSum) + ' sur ' + eur(dueSum) + ' dus (' + (dueSum ? Math.round(paidSum / dueSum * 100) : 0) + ' %)'],
        ['Arriérés des années précédentes', eur(arr)],
        [SAAS.label, eur(saasPaid) + ' sur ' + eur(saasDue) + ' (' + (saasDue ? Math.round(saasPaid / saasDue * 100) : 0) + ' %)']
      ];
      const evs = upcoming.slice(0, 6).map(ev => { const g = goalOf(ev); return [fdate(ev.date), ev.title, g ? 'Collecté ' + eur(g.collected) + (g.target ? ' sur ' + eur(g.target) + ' (' + Math.round(g.collected / g.target * 100) + ' %)' : '') : '-']; });
      return {
        year: Y, issued: longD(today), issuedShort: fdate(today), opening, annualIn, annualOut, solde, bank: bankBal, cash: cashBal, showSplit: true,
        title: 'RAPPORT FINANCIER ' + Y, sub: 'Assemblée générale · situation au ' + longD(today), resLbl: 'Résultat de l’année', fname: 'rapport-financier-AG-' + Y + '.pdf',
        boxLbl: ['Solde au 1er janvier ' + Y, 'Recettes ' + Y, 'Dépenses ' + Y, 'Solde au ' + fdate(today)],
        inRows: allKeys.filter(k => k !== 'att' || ft[k]).map(k => [F[k].name, ft[k] || 0]), outRows, typeRows,
        occRows: occNames.map(k => [k, occIn[k] || 0, occOut[k] || 0]).filter(x => x[1] || x[2]),
        ...(pv ? {
          opening: pv.pOpen, annualIn: dIn, annualOut: dOut, solde: pv.pEnd, showSplit: pv.pTo >= today,
          title: 'RAPPORT FINANCIER', sub: 'Période du ' + longD(pv.pFrom) + ' au ' + longD(pv.pTo), resLbl: 'Résultat de la période',
          fname: 'rapport-financier-' + pv.pFrom + '-au-' + pv.pTo + '.pdf',
          boxLbl: ['Solde au ' + fdate(pv.pFrom), 'Recettes de la période', 'Dépenses de la période', 'Solde au ' + fdate(pv.pTo)],
          inRows: allKeys.map(k => [F[k].name, yOps.filter(o => o.fund === k).reduce((t, o) => t + o.amount, 0)]).filter((x, i) => allKeys[i] !== 'att' || x[1]),
          occRows: occNames.concat(Object.keys(pv.oi).concat(Object.keys(pv.oo)).filter(k => occNames.indexOf(k) < 0)).map(k => [k, pv.oi[k] || 0, pv.oo[k] || 0]).filter(x => x[1] || x[2])
        } : {}),
        months: pv ? pv.pm : months, undetailed: pv ? '' : (undIn || undOut) ? 'Le solde de départ du tableau inclut ' + eur(undIn) + ' de recettes et ' + eur(undOut) + ' de dépenses enregistrées avant le suivi détaillé (sans date).' : '',
        memberRows, events: evs, fedeTxt: 'Cotisation annuelle à la fédération : ' + (fedePaid ? 'virement ' + Y + ' effectué le ' + fdate(fedeLast.date) + '.' : 'virement ' + Y + ' à effectuer.'),
        treasurer: BUREAU_NAMES.tresorier, president: BUREAU_NAMES.president
      };
    })();
    const guideData = { kw: guideKw, occWords: 'RAMADAN ou NDOGOU · LAYLATOUL QADR · KAZU RAJAB · POROKHANE · KHASSIDA · GAMOU · et AUTRES (ex. GAMOU TIDIANE, PARRAINAGE, SOLIDARITE)' + (occCustom.length ? ' · ' + occCustom.map(o => o.toUpperCase()).join(' · ') : ''), year: String(Y), saas: SAAS, saasDeadline: saasDeadlineTxt, bureau: BUREAU_NAMES, issued: longD(today), occ: OCC_LIST.filter(o => o !== 'Barkelou' && o !== 'Autres').concat(['Autres (contribution Gamou Tidianes, parrainage étudiants, caisse de solidarité…)']) };
    const guideSections = this.guideContent(guideData).map(sec => ({ title: sec.t, items: sec.items.map(it => ({ text: it[1], c2: it[2] || '', c3: it[3] || '', isPara: it[0] === 'p', isBullet: it[0] === 'b' || it[0] === 'bb', isRow: it[0] === 'h' || it[0] === 'r', rowBg: it[0] === 'h' ? '#0a3d2e' : '#ffffff', rowMt: it[0] === 'r' ? '-9px' : '0', rowFg: it[0] === 'h' ? '#ffffff' : '#2f3b35', kwFg: it[0] === 'h' ? '#ffffff' : '#7a5c0f', weight: it[0] === 'bb' || it[0] === 'h' ? '800' : '500' })) }));
    const findAccount = (ph, members) => {
      const n = norm(ph);
      if (BUREAU[n]) return { role: BUREAU[n], memberId: null };
      const m = members.find(x => norm(x.phone) === n);
      return m ? { role: 'membre', memberId: m.id } : null;
    };

    const emptyMe = { saasLeftTxt: '', saasLine: '', recapPdf: () => {}, hasPast: false, past: [], isLate: false, dueTxt: '', monthsTxt: '', first: '', initials: '', mat: '', status: '', sBg: '', sFg: '', totalTxt: '', cards: [], months: [], history: [], noHistory: true, wa: '#' };
    let me = emptyMe;
    let meOps = [];
    let meMember = null;
    if (isMember) {
      const m = s.members.find(x => x.id === user.memberId) || s.members[0];
      meMember = m;
      const mat = matOf(m);
      const MONTHS = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];
      let cur = 10;
      try { cur = new Date(today + 'T12:00:00').getMonth(); } catch (e) {}
      const d = DUE(m);
      const paidMonths = Math.floor(m.mens / 10);
      const look = {
        p: 'background: #14614a; color: #ffffff; border: 2px solid #14614a',
        a: 'background: #2f6f8f; color: #ffffff; border: 2px solid #2f6f8f',
        l: 'background: #ffffff; color: #8f2424; border: 2px solid #b33a3a',
        f: 'background: #efeadb; color: #5b6b63; border: 2px solid #efeadb'
      };
      meOps = s.ops.filter(o => !o.cancelled && o.memberId === m.id);
      me = {
        hasPast: (s.archives || []).some(ar => ar.members.some(mm => mm.id === m.id)),
        past: (s.archives || []).map(ar => { const x = ar.members.find(mm => mm.id === m.id); return x ? { year: String(ar.year), txt: 'Mensualités ' + eur(x.mens) + ' sur ' + eur(x.annual) + ' · Magal ' + eur(x.magal) + ' · KST ' + eur(x.kst) + ' · Jayanté ' + eur(x.jay) + ' · Barkelou ' + eur(x.bark || 0) + (x.reste ? ' · reste ' + eur(x.reste) : ' · soldé') } : null; }).filter(Boolean),
        isLate: d.late, dueTxt: eur(lateInfo(m).due), monthsTxt: lateInfo(m).monthsTxt,
        first: salutOf(m.first, m.sex),
        initials: (m.first[0] || '') + (m.last[0] || ''),
        mat,
        status: d.late ? 'Mensualité à régler' : statusOf(m)[0],
        sBg: statusOf(m)[1], sFg: statusOf(m)[2],
        duesTxt: (d.arrears ? 'Arriéré ' + (Y - 1) + ' : ' + eur(d.arrears) + ' · ' : '') + 'Cotisation ' + Y + ' : ' + eur(d.annual) + (d.join ? ' (adhésion en ' + MOIS[d.join] + ', 10 € par mois jusqu’à décembre)' : ' (10 € × 12 mois)') + ' · Versé : ' + eur(m.mens) + ' · Reste à payer : ' + eur(d.reste) + (d.advance ? ' · Avance : ' + eur(d.advance) : '') + (d.credit ? ' · ' + eur(d.credit) + ' d’avance pour ' + (Y + 1) : '') + (m.carried ? ' (dont ' + eur(m.carried) + ' versés d’avance en ' + (Y - 1) + ')' : ''),
        totalTxt: eur(m.mens + m.magal + m.kst + m.jay + (m.bark || 0)),
        // Mensualités de l'année précédente non soldées : une carte à part, visible jusqu'au paiement complet.
        cards: (d.arrears > 0 ? [(() => {
          const prevAr = (s.archives || []).find(ar => ar.year === Y - 1);
          const prevM = prevAr ? prevAr.members.find(mm => mm.id === m.id) : null;
          const due = Math.max(d.arrears, prevM && prevM.annual ? prevM.annual : 120);
          const paid = Math.max(0, due - d.arrears);
          return { name: 'Mensualités ' + (Y - 1) + ' · à régler', color: '#a8811a', amount: eur(paid), pctTxt: Math.round(paid / due * 100) + ' %', hasBar: true, pct: Math.min(100, Math.round(paid / due * 100)), barColor: '#c59b27',
            sub: 'sur ' + eur(due) + ' · reste ' + eur(d.arrears) + ' à régler (vos versements de mensualité le soldent en priorité)', hasSub: true, lines: [], hasNone: false, hasOld: false, oldTxt: '' };
        })()] : []).concat(keys.map(k => {
          const ops = meOps.filter(o => o.fund === k && yearOf(o) === String(Y)).slice().sort((a, b) => b.date.localeCompare(a.date));
          const sumOps = ops.reduce((t, o) => t + o.amount, 0);
          const total = m[k] || 0;
          const old = Math.max(0, total - sumOps);
          const occs = {};
          if (k === 'bark') ops.forEach(o => { const n = occN(o.occ); occs[n] = (occs[n] || 0) + o.amount; });
          const sub0 = k === 'mens' ? 'sur ' + eur(d.annual) + ' dus en ' + Y + (d.reste ? ' · reste ' + eur(d.reste) : ' · réglé') : (k === 'kst' ? 'Saas : ' + eur(kstPaid(m)) + ' sur ' + eur(kstDue(m)) + (kstLeft(m) ? ' · reste ' + eur(kstLeft(m)) : ' · réglée') : (k === 'bark' && Object.keys(occs).length ? Object.keys(occs).map(n => n + ' ' + eur(occs[n])).join(' · ') : ''));
          const myPt = (k === 'magal' || k === 'jay' || k === 'bark') ? (partOf(m, k) || 0) : 0;
          const sub = myPt ? 'Votre part : ' + eur(myPt) + (total < myPt ? ' · reste ' + eur(myPt - total) : ' · réglée, Barakallahou fik') + (sub0 ? ' · ' + sub0 : '') : sub0;
          return {
            name: F[k].name, color: F[k].color, amount: eur(total), sub, hasSub: !!sub,
            ...(() => { const tgt = k === 'mens' ? d.annual : (partOf(m, k) || 0); const done = k === 'kst' ? kstPaid(m) : total;
              return tgt > 0 ? { hasBar: true, pct: Math.min(100, Math.round(done / tgt * 100)), pctTxt: Math.round(done / tgt * 100) + ' %', barColor: done >= tgt ? '#c59b27' : F[k].color } : { hasBar: false, pct: 0, pctTxt: '', barColor: F[k].color }; })(),
            lines: ops.slice(0, 4).map(o => ({ left: fdate(o.date) + ' · ' + (k === 'bark' ? occN(o.occ) : o.mode) + (o.toArr ? ' · dont ' + eur(o.toArr) + ' pour ' + (Y - 1) : ''), amount: eur(o.amount) })),
            hasNone: total === 0 && !ops.length,
            hasOld: old > 0, oldTxt: (ops.length ? 'dont ' : '') + eur(old) + ' versés avant le suivi détaillé'
          };
        })),
        months: MONTHS.map((lab, i) => {
          if (i < d.join) return { label: lab, val: 'Non adhérent', style: 'background: #ffffff; color: #8a958f; border: 2px dashed #e4dcc4' };
          const st = i - d.join < paidMonths ? (i > curMEx ? 'a' : 'p') : (i <= curMEx ? 'l' : 'f');
          return { label: lab, val: st === 'p' ? 'Payé 10 €' : (st === 'a' ? 'D’avance' : (st === 'l' ? 'À régler' : '10 €')), style: look[st] };
        }),
        history: meOps.map(opView),
        noHistory: meOps.length === 0,
        saasLeftTxt: kstLeft(m) ? eur(kstLeft(m)) + ' restent à verser' : 'Votre Saas est réglée, Barakallahou fik !',
        saasLine: 'Tarif ' + (m.student ? 'étudiant' : 'salarié') + ' : ' + eur(kstDue(m)) + ' · déjà versé : ' + eur(kstPaid(m)),
        recapPdf: () => {},
        wa: 'https://wa.me/?text=' + encodeURIComponent('Assalamou alaykoum, ici ' + m.first + ' ' + m.last + ' (' + mat + '). J’ai une question sur mes cotisations au Dahira.')
      };
    }

    const auth = {
      loginEnabled: LOGIN_ENABLED || !!s.smsUser, noLogin: !LOGIN_ENABLED && !s.smsUser,
      isLogin: LOGIN_ENABLED && !user, isLogged: !LOGIN_ENABLED || !!user, isStaff, isMember, isMine: isMember && (s.tab === 'moi' || (isSec ? ['doc', 'fiche', 'accueil', 'cot', 'dep'] : ['biblio', 'fiche']).indexOf(s.tab) < 0),
      isPhoneStep: s.loginStep !== 'code', isCodeStep: s.loginStep === 'code',
      loginPhone: s.loginPhone, onLoginPhone: e => this.setState({ loginPhone: e.target.value, loginError: '' }),
      loginCode: s.loginCode, onLoginCode: e => this.setState({ loginCode: e.target.value, loginError: '' }),
      loginPhoneTxt: norm(s.loginPhone).replace(/(\d{2})(?=\d)/g, '$1 '),
      loginBtn: s.loginStep === 'code' ? 'Entrer dans l’espace' : 'Recevoir mon code par SMS',
      hasLoginError: !!s.loginError, loginError: s.loginError,
      loginBack: () => this.setState({ loginStep: 'phone', loginCode: '', loginError: '' }),
      login: e => {
        e.preventDefault();
        const st = this.state;
        if (st.loginStep !== 'code') {
          if (norm(st.loginPhone).length < 10) { this.setState({ loginError: 'Saisissez votre numéro à 10 chiffres.' }); return; }
          if (!findAccount(st.loginPhone, st.members)) { this.setState({ loginError: 'Ce numéro n’est pas enregistré au Dahira. Contactez le trésorier pour être ajouté.' }); return; }
          this.setState({ loginStep: 'code', loginCode: '', loginError: '' });
          return;
        }
        if (String(st.loginCode).replace(/\D/g, '') !== '1234') { this.setState({ loginError: 'Code incorrect. Vérifiez le SMS reçu.' }); return; }
        const acc = findAccount(st.loginPhone, st.members);
        if (!acc) { this.setState({ loginStep: 'phone', loginError: 'Ce numéro n’est plus enregistré.' }); return; }
        this.setState({ user: acc, tab: acc.role === 'membre' ? 'moi' : 'accueil', modal: null, search: '', status: 'all', page: 0, loginStep: 'phone', loginCode: '', loginPhone: '', loginError: '' });
      },
      actAsMembers: s.members.filter(m => /^thiam$/i.test(m.last || '') && /^moustapha$/i.test(m.first || '')).map(m => ({ v: 'm:' + m.id, label: m.first + ' ' + m.last + ' · Adhérent' })),
      actingRole: s.actingRole || 'admin', onActingRole: e => { const v = e.target.value; if (/^m:\d+$/.test(v)) { const mm = this.state.members.find(x => 'm:' + x.id === v); this.setState({ actingRole: v, tab: 'moi', modal: null }); this.notify('Aperçu : la plateforme telle que la voit ' + (mm ? mm.first + ' ' + mm.last : 'cet adhérent') + ' (adhérent simple).'); return; } this.setState(v === 'secretaire' ? { actingRole: v, tab: 'doc', modal: null } : ((this.state.actingRole === 'secretaire' || /^m:/.test(this.state.actingRole || '')) ? { actingRole: v, tab: 'accueil', modal: null } : { actingRole: v })); this.notify('Vous utilisez la plateforme en tant que ' + ({ admin: 'Mor Talla DIENG', tresorier: 'Alioune SENE', president: 'Bamba NDIAYE', secretaire: 'Adji Fatou MBAYE (secrétaire générale)' })[v] + '.'); },
      logout: () => { if (this.state.smsUser) { try { if (window.dfidtaSync && window.dfidtaSync.logout) window.dfidtaSync.logout(); } catch (e) {} this.setState({ smsUser: null, smsStep: 'id', smsCode: '', smsErr: '', smsInfo: '', tab: 'accueil', modal: null }); return; } this.setState({ user: null, tab: 'accueil', modal: null, loginStep: 'phone', loginCode: '', loginPhone: '', loginError: '' }); },
      userName: isMember && meMember ? meMember.first + ' ' + meMember.last : (user ? BUREAU_NAMES[user.role] || ROLES[user.role] : ''),
      userRoleTxt: isSecretary ? 'Secrétaire générale · documents administratifs' : isMember ? 'Adhérent · mon espace' : (user ? ROLES[user.role] + ' · accès complet' : ''),
      me,
      downloadReleve: () => { if (!isStaff) return;
        if (!meMember) return;
        try {
          const rows = [['N° reçu', 'Date', 'Caisse', 'Mode', 'Montant (€)']];
          meOps.forEach(o => rows.push([rec(o.n, o.date, o.year), o.date, F[o.fund].short, o.mode, o.amount]));
          rows.push([]);
          keys.forEach(k => rows.push(['Total ' + F[k].name, '', '', '', meMember[k]]));
          const csv = '﻿' + rows.map(r => r.map(c => '"' + String(c).replace(/"/g, '""') + '"').join(';')).join('\n');
          saveFile('releve-' + me.mat + '.csv', new Blob([csv], { type: 'text/csv;charset=utf-8' }));
          this.notify('Relevé téléchargé : releve-' + me.mat + '.csv');
        } catch (err) {
          this.notify('Le téléchargement est bloqué dans cet aperçu ; il fonctionnera sur le vrai site.');
        }
      }
    };

    const V = {
      tabs, funds, recentOps, hasRecentOps: recentOps.length > 0, noRecentOps: recentOps.length === 0, lateList, waHref,
      isAccueil: canSeeOps && s.tab === 'accueil', isAdh: isStaff && s.tab === 'adh', isCot: canSeeOps && s.tab === 'cot', isDep: canSeeOps && s.tab === 'dep', roClass: isSec ? 'ro' : '', isDoc: !!user && s.tab === 'doc' && (isStaff || isSec), showSolde: isStaff || isSec, isFiche: !!user && s.tab === 'fiche', isBiblio: !!user && s.tab === 'biblio', ficheTitle: isStaff ? 'Fiche pratique du trésorier' : 'Fiche pratique',
      goAdh: () => this.setState({ tab: 'adh' }),
      goCot: () => this.setState({ tab: 'cot', opFund: 'all', opSearch: '', opMode: 'all' }),
      goDocs: () => { this.setState({ tab: 'doc', docSub: 'fin', jtFrom: '', jtTo: '' }); setTimeout(() => { try { const el = document.getElementById('releves'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {} }, 120); },
      progYear: String(Y),
      showGoalPrompt: isStaff && ['magal', 'kst', 'jay', 'bark'].some(k => !goalOfFund[k]),
      goalMissingTxt: ['magal', 'kst', 'jay', 'bark'].filter(k => !goalOfFund[k]).map(k => F[k].name).join(', '),
      goGoals: () => { this.setState({ tab: 'doc', docSub: 'set' }); setTimeout(() => { try { const el = document.getElementById('objectifs'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {} }, 120); },
      goalMensTxt: eur(goalOfFund.mens), goalKstTxt: eur(saasDue),
      goalMagal: FG.magal ? String(FG.magal) : '', goalJay: FG.jay ? String(FG.jay) : '', goalBark: FG.bark ? String(FG.bark) : '', goalKst: FG.kst ? String(FG.kst) : '',
      onGoalKst: e => this.setGoal('kst', e.target.value), onGoalMagal: e => this.setGoal('magal', e.target.value), onGoalJay: e => this.setGoal('jay', e.target.value), onGoalBark: e => this.setGoal('bark', e.target.value),
      progFunds: funds.map(f => ({ name: f.name, amount: f.amount, icon: f.icon, soft: f.soft, barColor: f.barColor, pctTxt: f.hasGoal ? f.pctTxt : '', pct: f.hasGoal ? f.pct : 0, color: f.color, goalLine: f.hasGoal ? 'Objectif de l’année : ' + f.goalTxt : 'Objectif à définir' })),
      progEvents: upcoming.map(ev => ({ ev, g: goalOf(ev) })).filter(x => x.g && x.g.target > 0).slice(0, 3).map(({ ev, g }) => { const pct = Math.min(100, Math.round(g.collected / g.target * 100)); return { title: ev.title + ' · ' + fdate(ev.date), pct, pctTxt: pct + ' %', txt: 'Collecté ' + eur(g.collected) + ' sur ' + eur(g.target) + (g.target > g.collected ? ' · reste ' + eur(g.target - g.collected) : ' · objectif atteint, Alhamdoulillah') }; }),
      memberCount: actM.length, okCount,
      hasInactive: inactiveMembers.length > 0, inactiveCountTxt: inactiveMembers.length ? ' · ' + inactiveMembers.length + ' inactif' + (inactiveMembers.length > 1 ? 's' : '') : '',
      inactiveRows: inactiveMembers.map(m => ({ name: m.first + ' ' + m.last, mat: matOf(m), last: lastPay[m.id] ? 'Dernière participation : ' + fdate(lastPay[m.id]) : 'Aucune participation enregistrée depuis plus d’un an',
        back: () => { this.setState({ members: this.state.members.map(x => (x.id === m.id ? Object.assign({}, x, { reinstated: today }) : x)) }); this.audit('Adhérent', m.first + ' ' + m.last + ' réintégré dans la liste des adhérents.'); } })), lateCount: lateMembers.length, noLate: lateMembers.length === 0,
      magalAmount: eur(ft.magal),
      search: s.search, onSearch: e => this.setState({ search: e.target.value, page: 0 }), statusChips, memberRows, noMembers: memberRows.length === 0,
      hasPager: filteredMembers.length > 0,
      pagerTxt: filteredMembers.length ? 'Affichage de ' + (pageStart + 1) + ' à ' + Math.min(pageStart + PAGE, filteredMembers.length) + ' sur ' + filteredMembers.length + ' adhérents' : '',
      pages: Array.from({ length: pageCount }, (_, i) => ({ label: String(i + 1), pressed: String(i === page), style: chip(i === page), go: () => this.setState({ page: i }) })),
      prevPage: () => this.setState({ page: Math.max(0, page - 1) }),
      nextPage: () => this.setState({ page: Math.min(pageCount - 1, page + 1) }),
      onImport: e => { const f = e.target.files && e.target.files[0]; try { e.target.value = ''; } catch (er) {} if (f) this.importMembersFile(f); },
      opSearch: s.opSearch, opFund: s.opFund, opMode: s.opMode,
      onOpSearch: bind('opSearch'), onOpFund: bind('opFund'), onOpMode: bind('opMode'),
      clearOpFund: () => this.setState({ opFund: 'all' }), allBorder: s.opFund === 'all' ? '2px solid #c59b27' : '1px solid #c59b27', allTxt: s.opFund === 'all' ? '✓ Toutes les caisses' : 'Voir toutes les caisses',
      resetOpFilters: () => this.setState({ opSearch: '', opFund: 'all', opMode: 'all', opFrom: '', opTo: '' }),
      opRows, noOps: opRows.length === 0,
      opCountTxt: filteredOps.length + ' opération(s) · ' + eur(filteredSum),
      fedeUnpaid: !fedePaid,
      fedeBtnTxt: 'Virement annuel fédération ' + Y,
      openFede: () => this.setState({ eFile: null, eFileErr: '', modal: 'exp', eEdit: null, eConfirm: false, eType: 'Cotisation fédération', eCat: 'fede', eFedeMonth: null, eAmount: fedeAll ? String(fedeAll.amount) : '', eWho: fedeAll ? fedeAll.who : 'Fédération Miftahoul Khayri', eMode: 'Virement', eDate: today, eNote: 'Virement annuel fédération ' + Y, eError: '' }),
      eNoFile: !s.eFile, eHasFile: !!s.eFile, eFileIsImg: !!(s.eFile && /^image\//.test(s.eFile.type)), eFileIsPdf: !!(s.eFile && !/^image\//.test(s.eFile.type)),
      eFileData: s.eFile ? s.eFile.data : '', eFileName: s.eFile ? s.eFile.name + ' · ' + Math.max(1, Math.round((s.eFile.size || 0) / 1024)) + ' Ko' : '',
      eFileBtnLbl: s.eFileBusy ? 'Préparation de la facture…' : 'Joindre la facture (photo ou PDF)', hasEFileErr: !!s.eFileErr, eFileErr: s.eFileErr || '',
      onEFile: e => { const f = e.target.files && e.target.files[0]; try { e.target.value = ''; } catch (er) {} if (f) this.attachFacture(f); },
      clearEFile: () => this.setState({ eFile: null, eFileErr: '' }),
      showFact: s.modal === 'fact' && !!factX, factTitle: factX ? 'Facture · ' + dep(factX.n, factX.date, factX.year) : '', factSub: factX ? expLbl(factX) + (factX.who ? ' · ' + factX.who : '') + ' · ' + eur(factX.amount) + ' · ' + fdate(factX.date) : '',
      factIsImg: !!(factX && factX.facture && /^image\//.test(factX.facture.type)), factIsPdf: !!(factX && factX.facture && !/^image\//.test(factX.facture.type)),
      factData: factX && factX.facture ? factX.facture.data : '', factName: factX && factX.facture ? factX.facture.name : '',
      downloadFact: () => { if (!factX || !factX.facture) return; try { const d = factX.facture.data; const bin = atob(d.split(',')[1]); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); const ext = /pdf/.test(factX.facture.type) ? 'pdf' : 'jpg'; saveFile('Facture-' + dep(factX.n, factX.date, factX.year) + '.' + ext, new Blob([u], { type: factX.facture.type })); } catch (er) {} },
      expRows, expTotalTxt: eur(filteredExpSum), expCards, noExp: expRows.length === 0,
      expCountTxt: filteredExp.length + ' dépense(s) · ' + eur(filteredExpSum),
      depFund: s.depFund, depFrom: s.depFrom, depTo: s.depTo, depSearch: s.depSearch,
      onDepFund: bind('depFund'), onDepFrom: bind('depFrom'), onDepTo: bind('depTo'), onDepSearch: bind('depSearch'),
      resetDepFilters: () => this.setState({ depFund: 'all', depType: 'all', depFrom: '', depTo: '', depSearch: '' }),
      depType: s.depType, onDepType: bind('depType'), eEvent: s.eEvent, onEEvent: bind('eEvent'),
      eventOptions: s.events.slice().sort((a, b) => a.date.localeCompare(b.date)).map(ev => ({ v: ev.title, label: ev.title + ' (' + fdate(ev.date) + ')' })), eType: s.eType, onEType: e => this.setState({ eType: e.target.value, eTypeTouched: true }),
      typeOptions: ['Location de salle', 'Denrées / repas', 'Transport', 'Matériel & achats', 'Travaux', 'Aide sociale', 'Énergie & charges', 'Cotisation fédération', 'Frais bancaires', 'Autre'].map(t => ({ v: t, label: t })),
      opFrom: s.opFrom, opTo: s.opTo, onOpFrom: bind('opFrom'), onOpTo: bind('opTo'),
      bankTxt: eur(bankBal), cashTxt: eur(cashBal), cashNeg: cashBal < 0, cashOpeningTxt: eur(Number(s.cashOpening) || 0),
      tfRows: tfList.slice(0, 6).map((t, i) => ({ date: fdate(t.date), kind: t.kind === 'depot' ? 'Dépôt à la banque' : 'Retrait pour les espèces', amount: eur(t.amount), note: t.note || '—', bg: i % 2 ? '#fcfaf4' : '#ffffff',
        remove: () => { this.setState({ transfers: (this.state.transfers || []).filter(x => x.id !== t.id) }); this.audit('Banque & espèces', 'Mouvement supprimé : ' + (t.kind === 'depot' ? 'dépôt' : 'retrait') + ' de ' + eur(t.amount) + ' du ' + fdate(t.date) + '.'); } })),
      hasTf: tfList.length > 0,
      openDepot: () => this.setState({ modal: 'transfer', tfKind: 'depot', tfAmount: cashBal > 0 ? String(cashBal) : '', tfDate: today, tfNote: '', tfError: '' }),
      openRetrait: () => this.setState({ modal: 'transfer', tfKind: 'retrait', tfAmount: '', tfDate: today, tfNote: '', tfError: '' }),
      showTransfer: s.modal === 'transfer', tfTitle: s.tfKind === 'depot' ? 'Dépôt à la banque' : 'Retrait pour la caisse du trésorier',
      tfHelp: s.tfKind === 'depot' ? 'Les espèces détenues par le trésorier sont déposées sur le compte LCL. Le solde total ne change pas.' : 'De l’argent est retiré du compte pour la caisse espèces. Le solde total ne change pas.',
      tfAvail: s.tfKind === 'depot' ? 'Détenu par le trésorier (espèces + Wero) : ' + eur(cashBal) : 'En banque : ' + eur(bankBal),
      tfAmount: s.tfAmount, tfDate: s.tfDate || today, tfNote: s.tfNote, tfError: s.tfError, hasTfError: !!s.tfError,
      onTfAmount: bind('tfAmount'), onTfDate: bind('tfDate'), onTfNote: bind('tfNote'),
      submitTransfer: e => {
        e.preventDefault(); const st = this.state;
        const amt = Number(String(st.tfAmount || '').replace(',', '.'));
        if (!(amt > 0)) { this.setState({ tfError: 'Indiquez un montant.' }); return; }
        if (st.tfKind === 'depot' && amt > cashBal + 0.001) { this.setState({ tfError: 'Montant supérieur à ce que détient le trésorier (' + eur(cashBal) + ').' }); return; }
        const id = Date.now();
        this.setState({ transfers: (st.transfers || []).concat([{ id, kind: st.tfKind, date: st.tfDate || today, amount: amt, note: String(st.tfNote || '').trim(), by: user ? user.name : '' }]), modal: null });
        this.audit('Banque & espèces', (st.tfKind === 'depot' ? 'Dépôt de ' : 'Retrait de ') + eur(amt) + ' enregistré.');
      },
      cashOpenDraft: s.cashOpenDraft, onCashOpenDraft: bind('cashOpenDraft'),
      saveCashOpening: e => { e.preventDefault(); const v = Number(String(this.state.cashOpenDraft || '').replace(',', '.')); if (isNaN(v) || this.state.cashOpenDraft === '') return; this.setState({ cashOpening: v, cashOpenDraft: '' }); this.audit('Banque & espèces', 'Espèces de départ : ' + eur(v)); },
      todayLongTxt: (() => { try { const d = new Date(today + 'T12:00:00'); const g = d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); let h = ''; try { const hp = new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura', { day: 'numeric', month: 'numeric', year: 'numeric' }).formatToParts(d); const hv = k => Number((hp.find(x => x.type === k) || {}).value); const HM = ['Mouharram', 'Safar', 'Rabi al-awwal', 'Rabi al-akhir', 'Joumada al-oula', 'Jumada al-Thani', 'Rajab', 'Chaabane', 'Ramadan', 'Chawwal', 'Dhou al-qi’da', 'Dhou al-hijja']; if (hv('month') >= 1 && hv('month') <= 12) { h = (hv('day') + ' ' + HM[hv('month') - 1] + ' ' + parseInt(hp.find(x => x.type === 'year').value, 10) + ' H').replace(/ /g, ' ').replace(/-/g, '‑'); } } catch (e) {} return g.charAt(0).toUpperCase() + g.slice(1) + (h ? ' · ' + h : ''); } catch (e) { return ''; } })(),
      soldeTxt: eur(solde), openingTxt: eur(opening), annualInTxt: eur(annualIn), annualOutTxt: eur(annualOut),
      monthName, monthInTxt: eur(monthIn), monthOutTxt: eur(monthOut), monthNetTxt: eur(monthIn - monthOut),
      exportBilan,
      ...(() => {
        const log = s.auditLog || [];
        const q = String(s.auSearch || '').toLowerCase();
        const list = log.filter(e => (s.auFilterWho === 'all' || e.who === s.auFilterWho) && (s.auFilterType === 'all' || e.type === s.auFilterType) && (!q || (e.text + ' ' + e.who).toLowerCase().includes(q)));
        const fmt = at => { try { const [d, h] = at.split(' '); return fdate(d) + ' à ' + h; } catch (e) { return at; } };
        const TYPE_COL = { 'Cotisation': '#14614a', 'Dépense': '#8f2424', 'Adhérent': '#0f4a38', 'Rendez-vous': '#7a5c0f', 'Banque & espèces': '#2f6f8f', 'Banque LCL': '#2f6f8f', 'Réglages': '#5b6b63', 'Export': '#5b6b63', 'Document': '#5b6b63', 'Sauvegarde': '#5c450b', 'Relances': '#8b4a7a', 'Année': '#0a3d2e' };
        return {
          auRows: (s.auAll ? list : list.slice(0, 5)).map((e, i) => ({ when: fmt(e.at), who: e.who, type: e.type, text: e.text, col: TYPE_COL[e.type] || '#5b6b63', bg: i % 2 ? '#fcfaf4' : '#ffffff' })),
          auEmpty: !list.length, auCount: list.length + ' action(s)' + (list.length !== log.length ? ' sur ' + log.length : ''),
          auHasMore: list.length > 5, auMoreTxt: s.auAll ? 'Afficher seulement les 5 dernières' : 'Voir les ' + list.length + ' actions', auToggle: () => this.setState({ auAll: !this.state.auAll }),
          auWhoOptions: [{ v: 'all', label: 'Toutes les personnes' }].concat([...new Set(log.map(e => e.who))].map(w => ({ v: w, label: w }))),
          auTypeOptions: [{ v: 'all', label: 'Tous les types' }].concat([...new Set(log.map(e => e.type))].sort().map(t => ({ v: t, label: t }))),
          auFilterWho: s.auFilterWho, auFilterType: s.auFilterType, auSearch: s.auSearch,
          onAuWho: bind('auFilterWho'), onAuType: bind('auFilterType'), onAuSearch: bind('auSearch'),
          exportAudit: () => {
            if (!isStaff) return;
            try {
              const rows = [['Date et heure', 'Par', 'Type', 'Action']].concat(list.map(e => [e.at, e.who, e.type, e.text]));
              const csv = '\ufeff' + rows.map(r => r.map(c => '"' + String(c).replace(/"/g, '""') + '"').join(';')).join('\n');
              saveFile('historique-dahira-' + today + '.csv', new Blob([csv], { type: 'text/csv;charset=utf-8' }));
              this.notify('Historique téléchargé.');
            } catch (err) { this.notify('Le téléchargement est bloqué dans cet aperçu ; il fonctionnera sur le vrai site.'); }
          }
        };
      })(),
      makeReportAG: () => { if (!isStaff) return; this.makeReport(reportData); },
      makeReleve: () => { if (!isStaff) return; this.makeReleve(releveData()); },
      openLib: () => this.setState({ libOnly: true, tab: 'biblio', modal: null }), leaveLib: () => this.setState({ libOnly: false }), libOnly: false,
      // Connexion des adhérents simples par code SMS (le bureau entre avec sa clé).
      showSms: (!!s.smsLogin || !!s.smsDemo) && !s.smsUser && !s.bureauOk && !s.libOnly, smsLive: !!s.smsLogin, smsDemoOn: !!s.smsDemo,
      smsIdStep: s.smsStep !== 'code' && !s.bureauOpen, smsCodeStep: s.smsStep === 'code' && !s.bureauOpen, bureauOpen: !!s.bureauOpen,
      smsFirst: s.smsFirst || '', smsLast: s.smsLast || '', smsPhone: s.smsPhone || '', smsCode: s.smsCode || '', bureauKey: s.bureauKey || '', bureauWho: s.bureauWho || 'admin',
      onSmsFirst: e => this.setState({ smsFirst: e.target.value, smsErr: '' }), onSmsLast: e => this.setState({ smsLast: e.target.value, smsErr: '' }),
      onSmsPhone: e => this.setState({ smsPhone: e.target.value, smsErr: '' }), onSmsCode: e => this.setState({ smsCode: e.target.value.replace(/\D/g, '').slice(0, 5), smsErr: '' }),
      onBureauKey: e => this.setState({ bureauKey: e.target.value, smsErr: '' }), onBureauWho: e => this.setState({ bureauWho: e.target.value }),
      hasSmsErr: !!s.smsErr, smsErr: s.smsErr || '', hasSmsInfo: !!s.smsInfo, smsInfo: s.smsInfo || '', smsBusy: !!s.smsBusy,
      smsPhoneTxt: String(s.smsPhone || '').replace(/\D/g, '').replace(/(\d{2})(?=\d)/g, '$1 '),
      smsSend: e => { if (e && e.preventDefault) e.preventDefault(); this.smsSend(); },
      smsVerify: e => { if (e && e.preventDefault) e.preventDefault(); this.smsVerify(); },
      smsBack: () => this.setState({ smsStep: 'id', smsCode: '', smsErr: '', smsInfo: '' }),
      smsResend: () => this.smsSend(true),
      openBureau: () => this.setState({ bureauOpen: true, smsErr: '', smsInfo: '' }), closeBureau: () => this.setState({ bureauOpen: false, smsErr: '' }),
      bureauEnter: e => { if (e && e.preventDefault) e.preventDefault(); this.bureauEnter(); },
      toggleSmsDemo: () => { const on = !this.state.smsDemo; this.setState({ smsDemo: on, bureauOk: on ? true : this.state.bureauOk }); this.notify(on ? 'Aperçu activé : sur cet appareil, les adhérents simples passent par l’écran de connexion par SMS. Vous restez connecté comme membre du bureau.' : 'Aperçu de la connexion par SMS désactivé.'); },
      canLeaveBureau: !!s.bureauOk && (!!s.smsDemo || !!s.smsLogin),      noSmsLive: !s.smsLogin, smsDemoBtn: s.smsDemo ? 'Désactiver l’aperçu' : 'Essayer l’écran de connexion (aperçu)',
      smsStatusTxt: s.smsLogin ? 'Activée sur le site en ligne : les adhérents simples se connectent avec un code SMS.' : (s.smsDemo ? 'Aperçu en démonstration sur cet appareil (aucun SMS envoyé).' : 'Désactivée pour le moment. Les adhérents entrent avec le code du Dahira.'),
      sessionName: s.smsUser ? ((s.smsUser.first || '') + ' ' + (s.smsUser.last || '')).trim() : '',
      leaveBureau: () => { this.setState({ bureauOk: false }); this.notify('Accès bureau fermé sur cet appareil.'); },
      syncOn: !!s.syncOn, syncNeedCode: !!s.syncNeedCode && !s.libOnly, codeDraft: s.codeDraft || '', onCodeDraft: e => this.setState({ codeDraft: e.target.value, codeErr: '' }),
      hasCodeErr: !!s.codeErr, codeErr: s.codeErr || '',
      submitCode: e => { if (e && e.preventDefault) e.preventDefault(); const c = String(this.state.codeDraft || '').trim(); if (!c) { this.setState({ codeErr: 'Saisissez le code.' }); return; } try { if (window.dfidtaSync) window.dfidtaSync.setCode(c); } catch (er) {} },
      adminKeyDraft: s.adminKeyDraft || '', onAdminKeyDraft: e => this.setState({ adminKeyDraft: e.target.value }), adminKeyPh: s.syncHasAdmin ? 'Clé enregistrée sur cet appareil' : 'Choisie lors de l’installation',
      saveAdminKey: () => { const k = String(this.state.adminKeyDraft || '').trim(); if (!k) { this.notify('Saisissez la clé administrateur.'); return; } try { if (window.dfidtaSync) window.dfidtaSync.setAdminKey(k); } catch (er) {} this.setState({ adminKeyDraft: '' }); },
      syncNow: () => { try { if (window.dfidtaSync) window.dfidtaSync.pull(true); } catch (er) {} },
      syncStatusTxt: s.syncOn ? (s.syncStatus || 'Connecté') : 'Disponible sur le site en ligne (Netlify) : dans cet aperçu, les données restent sur cet appareil.',
      syncBg: s.syncOn ? (s.syncHasAdmin ? '#e3f0e8' : '#fbf3dc') : '#f4f1e8',
      repFrom: s.repFrom || '', repTo: s.repTo || '', onRepFrom: bind('repFrom'), onRepTo: bind('repTo'), repReset: () => this.setState({ repFrom: '', repTo: '' }),
      repPeriodTxt: (s.repFrom || s.repTo) ? 'Période : du ' + (s.repFrom ? fdate(s.repFrom) : 'début du suivi') + ' au ' + fdate(s.repTo && s.repTo < today ? s.repTo : today) : 'Période : exercice ' + Y + ' complet (choisissez des dates pour une autre période)',
      siegeDraft: s.siegeDraft == null ? (s.siege || '') : s.siegeDraft, onSiegeDraft: bind('siegeDraft'),
      siegeChanged: s.siegeDraft != null && s.siegeDraft.trim() !== (s.siege || ''),
      saveSiege: e => { e.preventDefault(); const v = String(this.state.siegeDraft == null ? this.state.siege : this.state.siegeDraft).trim(); this.setState({ siege: v, siegeDraft: null }); this.audit('Réglages', v ? 'Adresse du siège enregistrée pour le rapport AG.' : 'Adresse du siège retirée du rapport AG.'); },
      jtRows: s.jtAll ? jtRowsAll : jtRowsAll.slice(0, 12), jtHasMore: jtRowsAll.length > 12, jtMoreTxt: s.jtAll ? 'Afficher seulement les 12 dernières' : 'Voir les ' + jtRowsAll.length + ' opérations', jtToggle: () => this.setState({ jtAll: !this.state.jtAll }),
      jtNow: eur(solde), jtBeforeTxt: eur(jtBefore), jtFrom: s.jtFrom || '', jtTo: s.jtTo || '', onJtFrom: bind('jtFrom'), onJtTo: bind('jtTo'), jtReset: () => this.setState({ jtFrom: '', jtTo: '' }), jtEmpty: jtRowsAll.length === 0, exportJournal,
      jtPeriodTxt: (s.jtFrom || s.jtTo) ? 'Solde avant le ' + (s.jtFrom ? fdate(s.jtFrom) : 'début') + ' : ' + eur(jtBefore) + (s.jtTo ? ' · solde au ' + fdate(s.jtTo) + ' : ' + eur(jtFiltered.length ? jtFiltered[jtFiltered.length - 1].bal : jtBefore) : '') : 'Toutes les opérations datées, toutes années confondues.',
      guidePdf: () => this.makeGuide(guideData, 'download'),
      assocDocs: ASSOC_DOCS.map((d, i) => Object.assign({}, d, { read: () => this.setState({ modal: 'doc', docIdx: i }) })),
      docFiles: true,
      ribHref: 'documents/rib-dahira.pdf', ribIban: 'FR98 3000 2051 3700 0011 7168 B41', showRib: s.modal === 'rib', openRib: () => this.setState({ modal: 'rib', ibanCopied: false }),
      ribHint: isMember && meMember ? 'Pour vos cotisations par virement, indiquez votre matricule ' + matOf(meMember) + ' et la caisse (ex. MENSUALITE NOVEMBRE, MAGAL, KST) dans le libellé.' : 'Dans le libellé du virement : le matricule FID de l’adhérent et la caisse (ex. MENSUALITE NOVEMBRE, MAGAL, KST).',
      copyIbanLbl: s.ibanCopied ? 'IBAN copié ✓' : 'Copier l’IBAN',
      copyIban: () => { const v = 'FR9830002051370000117168B41'; const done = () => this.setState({ ibanCopied: true }); try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(v).then(done, () => { this.fallbackCopy(v); done(); }); return; } } catch (e) {} this.fallbackCopy(v); done(); },
      ribWa: 'https://wa.me/?text=' + encodeURIComponent('Assalamou alaykoum. Coordonnées bancaires du Dahira Fawaa Idou Darayni (Touba Angers) :\nTitulaire : FAWAA IDOU DARAYNI (LCL)\nIBAN : FR98 3000 2051 3700 0011 7168 B41\nBIC : CRLYFRPP\nDans le libellé : votre matricule FID et la caisse (ex. MENSUALITE NOVEMBRE). Jërëjëf !'),
      docSubs: [
        { k: 'off', short: 'Officiels', label: 'Documents officiels', icon: 'M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M8 13h8M8 17h5' },
        { k: 'fin', short: 'Finances', label: 'Finances & bilans', icon: 'M4 20V10M10 20V4M16 20v-7M22 20H2' },
        { k: 'set', short: 'Réglages', label: 'Réglages du bureau', icon: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z' }
      ].filter(d => d.k !== 'set' || isStaff).map(d => { const on = docSub === d.k; return Object.assign({}, d, { pressed: on ? 'true' : 'false', go: () => this.setState({ docSub: d.k }), style: on ? 'border: none; background: #0a3d2e; color: #ffffff; box-shadow: inset 0 -3px 0 #c59b27' : 'border: none; background: transparent; color: #4a5a52' }); }),
      showDemoCard: false, resetAsk: !s.resetStep, resetConfirm: !!s.resetStep,
      resetBank: s.resetBank || '', resetCash: s.resetCash || '', onResetBank: e => this.setState({ resetBank: e.target.value, resetErr: '' }), onResetCash: e => this.setState({ resetCash: e.target.value, resetErr: '' }),
      hasResetErr: !!s.resetErr, resetErr: s.resetErr || '',
      resetStart: () => this.setState({ resetStep: 1, resetErr: '' }), resetCancel: () => this.setState({ resetStep: 0, resetErr: '' }),
      resetDo: () => this.goLive(),
      docSubOff: docSub === 'off', docSubFin: docSub === 'fin', docSubSet: docSub === 'set' && isStaff,
      docSubIntro: docSub === 'off' ? 'Statuts, récépissé, RIB, procès-verbaux et courriers officiels du Dahira.' : (docSub === 'fin' ? 'Les chiffres se recalculent à chaque encaissement et chaque dépense.' : 'Sauvegarde, mots-clés de classement et historique des actions (réservé au bureau).'),
      chartMonths,
      showDoc: s.modal === 'doc' && !!ASSOC_DOCS[s.docIdx || 0],
      // Bibliothèque : seuls Mor Talla (admin) et Bamba (président) ajoutent ou retirent une ressource.
      canBiblio: ['admin', 'president'].indexOf(s.actingRole || 'admin') >= 0 && isStaff,
      biblioItems: BIBLIO.filter(b => (s.biblioHidden || []).indexOf(b.id) < 0).map(b => ({ id: b.id, kind: b.kind, title: b.title, meta: b.meta }))
        .concat((s.biblioAdd || []).map(b => ({ id: b.id, kind: b.kind, title: b.title, meta: b.meta || '', url: b.url || '', added: true, file: b.file || '' })))
        .map(b => { const base = BIBLIO.find(x => x.id === b.id) || {}; const href = base.href || (b.added ? b.url : ''); const isFile = !!href && (/^data:|^\/_blob\/|^\/api\/fichiers\//.test(href) || !!base.href || !!b.file);
          return { kind: b.kind, title: b.title, meta: b.meta, isCours: !!base.page, isPdf: isFile, isLink: !!href && !isFile, href, file: base.file || b.file || 'document', page: base.page || '', hasPage: !!base.page && typeof window !== 'undefined' && !!window.Vue,
            open: () => { this.coursStop(); this.setState({ modal: 'cours', coursCh: Number(this.state.coursCh) || 0 }); },
            read: () => this.openPdf(href, b.title, base.file || b.file || 'document.pdf'),
            dlHref: base.page ? (typeof window !== 'undefined' && window.Vue ? base.page : '/_blob/2ff1d598cb28d4851d656ff47cd731a4') : '',
            readLabel: /cours|synth|livre/i.test(b.kind || '') ? 'Ouvrir le cours' : 'Ouvrir le document',
            confirming: s.bConfirm === b.id, notConfirming: s.bConfirm !== b.id, askRemove: () => this.setState({ bConfirm: b.id }), cancelRemove: () => this.setState({ bConfirm: null }),
            doRemove: () => { const st = this.state; if (BIBLIO.find(x => x.id === b.id)) this.setState({ biblioHidden: (st.biblioHidden || []).concat([b.id]), bConfirm: null }); else { this.setState({ biblioAdd: (st.biblioAdd || []).filter(x => x.id !== b.id), bConfirm: null }); if (/^\/api\/fichiers\//.test(b.url || '')) { try { fetch(b.url, { method: 'DELETE', headers: { 'X-Dahira-Admin': localStorage.getItem('dfidta-cle-admin') || '' } }).catch(() => {}); } catch (er) {} } } this.audit('Bibliothèque', 'Ressource retirée : ' + b.title + '.'); } }; }),
      biblioEmpty: BIBLIO.filter(b => (s.biblioHidden || []).indexOf(b.id) < 0).length + (s.biblioAdd || []).length === 0,
      hasHidden: (s.biblioHidden || []).length > 0, restoreBiblio: () => { this.setState({ biblioHidden: [] }); this.audit('Bibliothèque', 'Ressources d’origine rétablies.'); },
      bOpen: !!s.bForm, bForm: s.bForm || { kind: 'Cours', title: '', meta: '', url: '', fileName: '', err: '' },
      bNew: () => this.setState({ bForm: { kind: 'Cours', title: '', meta: '', url: '', fileName: '', data: '', err: '' } }),
      bCancel: () => this.setState({ bForm: null }),
      bKind: e => this.setState({ bForm: Object.assign({}, this.state.bForm, { kind: e.target.value }) }),
      bTitle: e => this.setState({ bForm: Object.assign({}, this.state.bForm, { title: e.target.value, err: '' }) }),
      bMeta: e => this.setState({ bForm: Object.assign({}, this.state.bForm, { meta: e.target.value }) }),
      bUrl: e => this.setState({ bForm: Object.assign({}, this.state.bForm, { url: e.target.value.trim(), err: '' }) }),
      bFile: e => this.biblioFile(e),
      bHasErr: !!(s.bForm && s.bForm.err), bFileTxt: s.bForm && s.bForm.fileName ? 'Fichier : ' + s.bForm.fileName : 'Aucun fichier choisi', bBusy: !!s.bBusy,
      bSave: () => this.biblioSave(),
      showPdf: s.modal === 'pdf', pdfTitle: s.pdfTitle || '', pdfHref: s.pdfHref || '', pdfFile: s.pdfFile || 'document.pdf', pdfMsg: s.pdfMsg || '', hasPdfMsg: !!s.pdfMsg,
      pdfPages: (s.pdfPages || []).map((src, i) => ({ src, alt: 'Page ' + (i + 1) })), pdfClose: () => { this._pdfTok = (this._pdfTok || 0) + 1; this.setState({ modal: null, pdfPages: [] }); },
      showCours: s.modal === 'cours',
      coursTabs: TAZ_COURS.map((c, i) => { const m = c.n.match(/^Chapitre\s+([IVX]+)\s*[–-]\s*(.*?)\s*\(([^)]+)\)\s*$/) || [0, '', c.n, '']; const on = (Number(s.coursCh) || 0) === i;
        return { roman: m[1], label: m[3], title: m[2], pressed: String(on), style: on ? 'background: #c59b27; border-color: #c59b27; color: #ffffff' : 'background: rgba(255,255,255,0.06); border-color: rgba(233,199,102,0.35); color: #ffffff', pick: () => { this.coursStop(); this.setState({ coursCh: i }); } }; }),
      coursHead: (() => { const c = TAZ_COURS[Number(s.coursCh) || 0]; const m = c.n.match(/^Chapitre\s+([IVX]+)\s*[–-]\s*(.*?)\s*\(([^)]+)\)\s*$/) || [0, '', c.n, '']; return { roman: m[1], title: m[2], sub: m[3] + ' · ' + c.f.length + ' fiches' }; })(),
      coursFiches: TAZ_COURS[Number(s.coursCh) || 0].f.map((f, j) => { const on = s.coursOn === j; return { num: String(j + 1), t: f.t, pts: f.p.map(x => ({ x })), n: f.n || '', hasN: !!f.n,
        card: on ? 'background: #fff4d6; border-color: #c59b27; box-shadow: 0 0 0 3px rgba(197,155,39,0.25)' : 'background: #ffffff; border-color: #e4dcc4',
        listen: () => this.coursSay([j]) }; }),
      coursPlaying: s.coursOn != null, coursNow: s.coursOn != null ? ((TAZ_COURS[Number(s.coursCh) || 0].f[s.coursOn] || {}).t || '') : 'Tout le chapitre, à voix haute',
      coursAll: () => this.coursSay(TAZ_COURS[Number(this.state.coursCh) || 0].f.map((f, j) => j)),
      coursStopBtn: () => this.coursStop(),
      coursClose: () => { this.coursStop(); this.setState({ modal: null }); },
      docView: (() => { const d = ASSOC_DOCS[s.docIdx || 0] || ASSOC_DOCS[0]; return Object.assign({}, d, { body: d.body.map(sec => ({ title: sec.title, items: sec.items.map(it => Object.assign({ isP: it.t === 'p', isLi: it.t === 'li', isH: it.t === 'h', isKv: it.t === 'kv', x: '', k: '', v: '' }, it)) })) }); })(),
      guideSections, guideYear: String(Y), showGuide: s.modal === 'guide', openGuide: () => this.setState({ modal: 'guide' }),
      guideShare: () => this.makeGuide(guideData, 'share'),
      txTitle: s.txEdit ? 'Corriger le versement' : 'Encaisser une cotisation',
      txSubmitLabel: s.txEdit ? 'Enregistrer la correction' : 'Encaisser et créer le reçu',
      txEditing: !!s.txEdit,
      txCancelHint: s.txConfirm ? 'Confirmer ? Le montant sera retiré de la caisse et de la fiche de l’adhérent. Le reçu restera visible, marqué « annulé ».' : 'Versement saisi par erreur ?',
      txCancelLabel: s.txConfirm ? 'Oui, annuler ce versement' : 'Annuler ce versement',
      txCancelBg: s.txConfirm ? '#b33a3a' : '#ffffff', txCancelFg: s.txConfirm ? '#ffffff' : '#8f2424',
      cancelTx: () => {
        const st = this.state;
        if (!st.txConfirm) { this.setState({ txConfirm: true }); return; }
        const old = st.ops.find(o => keyOf(o) === st.txEdit);
        if (!old) { this.setState({ modal: null, txEdit: null, txConfirm: false }); return; }
        const ftN = Object.assign({}, st.fundTotals);
        ftN[old.fund] = (ftN[old.fund] || 0) - old.amount;
        this.setState({ ops: st.ops.map(o => (o === old ? Object.assign({}, o, { cancelled: today }) : o)), members: st.members.map(x => (x.id === old.memberId ? unPay(x, old) : x)), fundTotals: ftN, modal: null, txEdit: null, txConfirm: false });
        this.audit('Cotisation', 'Reçu ' + rec(old.n, old.date, old.year) + ' annulé : ' + eur(old.amount) + ' retirés de la caisse ' + F[old.fund].short + ' et de la fiche de ' + old.name + '.');
      },
      expTitle: s.eEdit ? 'Corriger la dépense' : 'Enregistrer une dépense',
      expSubmitLabel: s.eEdit ? 'Enregistrer la correction' : 'Enregistrer la dépense',
      expEditing: !!s.eEdit,
      expCancelHint: s.eConfirm ? 'Confirmer ? La dépense ne comptera plus dans les totaux. Elle restera visible, marquée « annulée ».' : 'Dépense saisie par erreur ?',
      expCancelLabel: s.eConfirm ? 'Oui, annuler cette dépense' : 'Annuler cette dépense',
      expCancelBg: s.eConfirm ? '#b33a3a' : '#ffffff', expCancelFg: s.eConfirm ? '#ffffff' : '#8f2424',
      cancelExp: () => {
        const st = this.state;
        if (!st.eConfirm) { this.setState({ eConfirm: true }); return; }
        const old = st.expenses.find(o => keyOf(o) === st.eEdit);
        if (!old) { this.setState({ modal: null, eEdit: null, eConfirm: false }); return; }
        this.setState({ expenses: st.expenses.map(o => (o === old ? Object.assign({}, o, { cancelled: today }) : o)), modal: null, eEdit: null, eConfirm: false });
        this.audit('Dépense', 'Dépense ' + dep(old.n, old.date, old.year) + ' annulée (' + eur(old.amount) + ').');
      },
      kwFunds: ['mens', 'magal', 'kst', 'jay', 'bark', 'fede', 'autres'].map(k => {
        const def = (KW_DEF.find(x => x.fund === k) || { words: [] }).words;
        const custom = kwc.fund[k] || [];
        const lab = F[k] ? F[k].name : EXP[k].label;
        const col = F[k] ? F[k].color : EXP[k].color;
        const dk = 'f-' + k;
        return { label: lab + (k === 'mens' ? ' (entrées)' : (k === 'fede' || k === 'autres' ? ' (dépenses)' : '')), color: col, defTxt: def.length ? def.join(' · ') : 'aucun mot par défaut',
          customs: custom.map(w => ({ w, remove: () => removeKw('fund', k, w) })), hasCustoms: custom.length > 0,
          draft: (s.kwDraft || {})[dk] || '', onDraft: e => this.setState({ kwDraft: Object.assign({}, this.state.kwDraft, { [dk]: e.target.value }) }),
          add: () => { const raw = ((this.state.kwDraft || {})[dk] || ''); let n = 0; raw.split(',').map(x => x.trim()).filter(Boolean).forEach(w => { if (addKw('fund', k, w)) n++; }); this.setState({ kwDraft: Object.assign({}, this.state.kwDraft, { [dk]: '' }) }); if (n) this.audit('Réglages', n + ' mot(s)-clé(s) ajouté(s) pour ' + lab + '.'); } };
      }),
      kwTypes: TYPE_DEF.map(k => {
        const custom = kwc.type[k.type] || [];
        const dk = 't-' + k.type;
        return { label: k.type, color: '#9a8f78', defTxt: k.words.join(' · '), customs: custom.map(w => ({ w, remove: () => removeKw('type', k.type, w) })), hasCustoms: custom.length > 0,
          draft: (s.kwDraft || {})[dk] || '', onDraft: e => this.setState({ kwDraft: Object.assign({}, this.state.kwDraft, { [dk]: e.target.value }) }),
          add: () => { const raw = ((this.state.kwDraft || {})[dk] || ''); let n = 0; raw.split(',').map(x => x.trim()).filter(Boolean).forEach(w => { if (addKw('type', k.type, w)) n++; }); this.setState({ kwDraft: Object.assign({}, this.state.kwDraft, { [dk]: '' }) }); if (n) this.audit('Réglages', n + ' mot(s)-clé(s) ajouté(s) pour ' + k.type + '.'); } };
      }),
      backupTxt: s.lastBackup ? 'Dernière sauvegarde : ' + fdate(s.lastBackup) + (dayDiff(s.lastBackup) < -30 ? ' · plus d’un mois, pensez à en refaire une' : '') : 'Aucune sauvegarde téléchargée pour l’instant',
      backupColor: !s.lastBackup || dayDiff(s.lastBackup) < -30 ? '#8f2424' : '#0f4a38',
      downloadBackup: () => {
        const st = this.state;
        try {
          const KEYS = ['members', 'ops', 'expenses', 'events', 'fundTotals', 'nextRec', 'nextDep', 'nextEventId', 'relSent', 'relTemplate', 'autoRemind', 'remindDay', 'remindChannel', 'bankLinked', 'bankSync', 'bankImported', 'biblioAdd', 'biblioHidden', 'fundParts', 'bankSid', 'fundGoals', 'bankApi', 'bankKey', 'bankLastSync', 'bankApiBalance', 'bankApiBalanceDate', 'bankLines', 'bankSeen', 'bankLastImport', 'demo', 'bankAssign', 'bankFund', 'bankInclude', 'year', 'opening', 'outBase', 'archives', 'evSent', 'evTpl', 'lastBackup', 'kw', 'barkOccs', 'transfers', 'cashOpening', 'siege', 'auditLog', 'actingRole'];
          const data = {};
          KEYS.forEach(k => { data[k] = st[k]; });
          data.lastBackup = today;
          const blob = new Blob([JSON.stringify({ app: 'dahira-fawaa-idou-darayni', version: 1, savedAt: new Date().toISOString(), data }, null, 1)], { type: 'application/json' });
          saveFile('sauvegarde-dahira-' + today + '.json', blob);
          this.setState({ lastBackup: today });
          this.audit('Sauvegarde', 'Sauvegarde téléchargée : sauvegarde-dahira-' + today + '.json. Gardez-la en lieu sûr.');
        } catch (err) { this.notify('Le téléchargement est bloqué dans cet aperçu ; il fonctionnera sur le vrai site.'); }
      },
      restoreBackup: e => {
        const file = e.target.files && e.target.files[0];
        e.target.value = '';
        if (!file) return;
        try {
          const fr = new FileReader();
          fr.onload = () => {
            try {
              const d = JSON.parse(fr.result);
              if (!d || d.app !== 'dahira-fawaa-idou-darayni' || !d.data || !Array.isArray(d.data.members)) { this.notify('Ce fichier n’est pas une sauvegarde de la plateforme du Dahira.'); return; }
              const KEYS = ['members', 'ops', 'expenses', 'events', 'fundTotals', 'nextRec', 'nextDep', 'nextEventId', 'relSent', 'relTemplate', 'autoRemind', 'remindDay', 'remindChannel', 'bankLinked', 'bankSync', 'bankImported', 'biblioAdd', 'biblioHidden', 'fundParts', 'bankSid', 'fundGoals', 'bankApi', 'bankKey', 'bankLastSync', 'bankApiBalance', 'bankApiBalanceDate', 'bankLines', 'bankSeen', 'bankLastImport', 'demo', 'bankAssign', 'bankFund', 'bankInclude', 'year', 'opening', 'outBase', 'archives', 'evSent', 'evTpl', 'lastBackup', 'kw', 'barkOccs', 'transfers', 'cashOpening', 'siege', 'auditLog', 'actingRole'];
              const patch = {};
              KEYS.forEach(k => { if (k in d.data) patch[k] = d.data[k]; });
              this.setState(Object.assign(patch, { modal: null, tab: 'doc', page: 0 }));
              this.audit('Sauvegarde', 'Sauvegarde du ' + fdate(String(d.savedAt || '').slice(0, 10)) + ' restaurée : ' + d.data.members.length + ' adhérents, ' + (d.data.ops || []).length + ' versements.');
            } catch (err) { this.notify('Fichier illisible : la sauvegarde n’a pas été restaurée.'); }
          };
          fr.readAsText(file);
        } catch (err) { this.notify('Lecture du fichier impossible dans cet aperçu.'); }
      },
      showTx: s.modal === 'tx', showAdh: s.modal === 'adh', showExp: s.modal === 'exp',
      closeModal: () => this.setState({ modal: null }),
      openTxBlank: () => openTx(),
      exportMembers: () => {
        if (!isStaff) return;
        try {
          const rows = [['Matricule', 'Prénom', 'Nom', 'Surnom', 'Téléphone', 'Statut', 'Adhésion', 'Mensualités ' + Y, 'Situation']];
          s.members.slice().sort((a, b) => a.id - b.id).forEach(m => {
            const d = DUE(m);
            rows.push([matOf(m), m.first, m.last, m.alias || '', m.phone || '', m.student ? 'Étudiant' : 'Salarié', (m.joinYear || 0) < Y ? 'Avant ' + Y : MOIS[m.joinMonth || 0] + ' ' + Y, eur(m.mens) + ' / ' + eur(d.annual), d.late ? 'En retard' : 'À jour']);
          });
          const csv = '\ufeff' + rows.map(r => r.map(c => '"' + String(c).replace(/"/g, '""') + '"').join(';')).join('\n');
          saveFile('adherents-dahira-' + today + '.csv', new Blob([csv], { type: 'text/csv;charset=utf-8' }));
          this.audit('Export', 'Liste des ' + s.members.length + ' adhérents téléchargée (avec les téléphones).');
        } catch (err) { this.notify('Le téléchargement est bloqué dans cet aperçu ; il fonctionnera sur le vrai site.'); }
      },
      occRows, occOptions: OCC_LIST.map(v => ({ v })),
      hasOccNote: occUndetailed > 0, occNote: 'La ligne Barkelou comprend ' + eur(occUndetailed) + ' encaissés avant le suivi par occasion.',
      occDraft: s.occDraft || '', onOccDraft: bind('occDraft'),
      addOcc: e => { e.preventDefault(); const st = this.state; const v = String(st.occDraft || '').trim().replace(/\s+/g, ' '); if (!v) return; const list = st.barkOccs || []; if (OCC_LIST.concat(list).some(o => occNorm(o) === occNorm(v))) { this.notify('« ' + v + ' » est déjà dans la liste.'); return; } this.setState({ barkOccs: list.concat([v]), occDraft: '' }); this.audit('Réglages', 'Occasion « ' + v + ' » ajoutée à Barkelou.'); },
      txIsBark: s.txFund === 'bark', txOcc: s.txOcc || 'Barkelou', onTxOcc: e => this.setState({ txOcc: e.target.value, txOccTouched: true }),
      eIsBark: s.eCat === 'bark', eOcc: s.eOcc || 'Barkelou', onEOcc: e => this.setState({ eOcc: e.target.value, eOccTouched: true }),
      openAdh: () => this.setState({ aGoalMagal: '', aGoalKst: '', aGoalJay: '', aGoalBark: '', modal: 'adh', aEditId: null, aAlias: '', aStudent: 'non', aSex: 'M', aFirst: '', aLast: '', aPhone: '', aIban: '', aJoin: String(curM), aError: '' }),
      aJoin: s.aJoin, onAJoin: bind('aJoin'),
      joinOptions: (s.aEditId != null ? [{ v: 'old', label: 'Avant ' + Y + ' (ancien adhérent)' }] : []).concat(MOIS.map((mo, i) => ({ v: String(i), label: mo.charAt(0).toUpperCase() + mo.slice(1) + ' ' + Y + (i === 0 ? ' (année complète)' : '') }))),
      aDueTxt: s.aJoin === 'old' ? eur(120) + ' (12 mois × 10 €)' : eur(10 * (12 - (Number(s.aJoin) || 0))) + ' (' + (12 - (Number(s.aJoin) || 0)) + ' mois × 10 €)',
      adhTitle: s.aEditId != null ? 'Modifier l’adhérent' : 'Ajouter un adhérent',
      adhSubmit: s.aEditId != null ? 'Enregistrer les modifications' : 'Enregistrer l’adhérent',
      adhMatLabel: s.aEditId != null ? 'Matricule (inchangé) :' : 'Matricule attribué :',
      adhMat: s.aEditId != null ? (() => { const em = s.members.find(x => x.id === s.aEditId); return em ? matOf(em) : ''; })() : 'FID-' + pad(nextId, 3),
      aAlias: s.aAlias, onAAlias: bind('aAlias'),
      aGoalMagal: s.aGoalMagal || '', aGoalKst: s.aGoalKst || '', aGoalJay: s.aGoalJay || '', aGoalBark: s.aGoalBark || '',
      onAGoalMagal: bind('aGoalMagal'), onAGoalKst: bind('aGoalKst'), onAGoalJay: bind('aGoalJay'), onAGoalBark: bind('aGoalBark'),
      aGoalPhMagal: (() => { const p = (s.fundParts || {}).magal; return p ? 'Commun : ' + (s.aStudent === 'oui' ? p.etu : p.sal) + ' €' : 'Aucun'; })(),
      aGoalPhJay: (() => { const p = (s.fundParts || {}).jay; return p ? 'Commun : ' + (s.aStudent === 'oui' ? p.etu : p.sal) + ' €' : 'Aucun'; })(),
      aGoalPhBark: (() => { const p = (s.fundParts || {}).bark; return p ? 'Commun : ' + (s.aStudent === 'oui' ? p.etu : p.sal) + ' €' : 'Aucun'; })(),
      aGoalPhKst: 'Saas : ' + (s.aStudent === 'oui' ? SAAS.etudiant : SAAS.salarie) + ' €', aStudent: s.aStudent, onAStudent: bind('aStudent'), aSex: s.aSex || 'M', onASex: bind('aSex'), aSalutTxt: 'Formule : Assalamou alaykoum, ' + (salutOf(s.aFirst || 'Prénom', s.aSex || 'M')),
      saasSalTxt: eur(SAAS.salarie), saasEtuTxt: eur(SAAS.etudiant),
      openExp: () => this.setState({ eFile: null, eFileErr: '', modal: 'exp', eOcc: 'Barkelou', eOccTouched: false, eCatTouched: false, eTypeTouched: false, eKwHint: '', eEdit: null, eConfirm: false, eFedeMonth: null, eEvent: '', eType: 'Autre', eCat: 'autres', eAmount: '', eWho: '', eMode: 'Virement', eDate: today, eNote: '', eError: '' }),
      memberOptions, quickAmounts, txFundChoices, txModeChoices,
      txMember: s.txMember, txAmount: s.txAmount, txDate: s.txDate, txNote: s.txNote, txError: s.txError, hasTxError: !!s.txError,
      onTxMember: e => { const v = e.target.value; const st = this.state; this.setState(Object.assign({ txMember: v, txError: '' }, v === 'fede' ? { txExtName: st.txExtName || 'Fédération Miftahoul Khayri', txFund: st.txFundTouched ? st.txFund : 'magal' } : {}, v !== 'ext' && v !== 'fede' ? { txExtName: '' } : {})); }, onTxAmount: e => this.setState({ txAmount: e.target.value, txError: '' }), onTxDate: bind('txDate'), onTxNote: e => {
        const v = e.target.value; const st = this.state; const patch = { txNote: v };
        if (!st.txFundTouched && !st.txEdit) { const h = fundFromText(v, true); if (h) { patch.txFund = h.fund; patch.txKwHint = 'Caisse reconnue grâce au mot « ' + h.word + ' » : ' + F[h.fund].short; } else patch.txKwHint = ''; }
        if (!st.txOccTouched && !st.txEdit) { const oc = occFromText(v); if (oc) { patch.txOcc = oc; if ((patch.txFund || st.txFund) === 'bark') patch.txKwHint = (patch.txKwHint ? patch.txKwHint + ' · ' : '') + 'occasion : ' + oc; } }
        this.setState(patch);
      },
      hasTxKw: !!s.txKwHint, txKwHint: s.txKwHint,
      submitTx,
      hasAtt: isStaff && attOps.length > 0, attRows, attTitle: attOps.length + ' versement' + (attOps.length > 1 ? 's' : '') + ' à répartir · ' + eur(attOps.reduce((t, o) => t + o.amount, 0)),
      txIsExt: s.txMember === 'ext' || s.txMember === 'fede', txExtName: s.txExtName || '', onTxExtName: e => this.setState({ txExtName: e.target.value, txError: '' }),
      txExtLbl: s.txMember === 'fede' ? 'Nom de la fédération' : 'Nom de la personne (non-adhérent)', txExtPh: s.txMember === 'fede' ? 'Fédération Miftahoul Khayri' : 'Ex : Ousmane FALL (sympathisant)',
      nextMat: 'FID-' + pad(nextId, 3),
      aFirst: s.aFirst, aLast: s.aLast, aPhone: s.aPhone, aIban: s.aIban, aError: s.aError, hasAError: !!s.aError,
      onAFirst: e => this.setState({ aFirst: e.target.value, aSex: this.state.aEditId ? this.state.aSex : sexOf(e.target.value), aError: '' }), onALast: e => this.setState({ aLast: e.target.value, aError: '' }), onAPhone: bind('aPhone'), onAIban: bind('aIban'),
      submitAdh,
      eCat: s.eCat, eAmount: s.eAmount, eWho: s.eWho, eMode: s.eMode, eDate: s.eDate, eNote: s.eNote, eError: s.eError, hasEError: !!s.eError,
      onECat: e => this.setState({ eCat: e.target.value, eCatTouched: true }), onEAmount: e => this.setState({ eAmount: e.target.value, eError: '' }), onEWho: e => { const key = 'eWho'; const v = e.target.value; (() => {
        const st = this.state; const txt = (key === 'eWho' ? v : st.eWho) + ' ' + (key === 'eNote' ? v : st.eNote);
        const patch = { [key]: v, eError: '' }; const hints = [];
        if (!st.eEdit) {
          if (!st.eCatTouched) { const h = fundFromText(txt, false); if (h) { patch.eCat = h.fund; hints.push('caisse ' + EXP[h.fund].label + ' (« ' + h.word + ' »)'); } }
          if (!st.eTypeTouched) { const t = typeFromText(txt); if (t) { patch.eType = t.type; hints.push('type ' + t.type + ' (« ' + t.word + ' »)'); } }
          if (!st.eOccTouched) { const oc = occFromText(txt); if (oc) { patch.eOcc = oc; if ((patch.eCat || st.eCat) === 'bark') hints.push('occasion ' + oc); } }
          patch.eKwHint = hints.length ? 'Reconnu : ' + hints.join(' · ') : '';
        }
        this.setState(patch);
      })(); }, onEMode: bind('eMode'), onEDate: bind('eDate'), onENote: e => { const key = 'eNote'; const v = e.target.value; (() => {
        const st = this.state; const txt = (key === 'eWho' ? v : st.eWho) + ' ' + (key === 'eNote' ? v : st.eNote);
        const patch = { [key]: v, eError: '' }; const hints = [];
        if (!st.eEdit) {
          if (!st.eCatTouched) { const h = fundFromText(txt, false); if (h) { patch.eCat = h.fund; hints.push('caisse ' + EXP[h.fund].label + ' (« ' + h.word + ' »)'); } }
          if (!st.eTypeTouched) { const t = typeFromText(txt); if (t) { patch.eType = t.type; hints.push('type ' + t.type + ' (« ' + t.word + ' »)'); } }
          if (!st.eOccTouched) { const oc = occFromText(txt); if (oc) { patch.eOcc = oc; if ((patch.eCat || st.eCat) === 'bark') hints.push('occasion ' + oc); } }
          patch.eKwHint = hints.length ? 'Reconnu : ' + hints.join(' · ') : '';
        }
        this.setState(patch);
      })(); }, hasEKw: !!s.eKwHint, eKwHint: s.eKwHint,
      submitExp,
      hasToast: !!s.toast, toast: s.toast,
      ...bank,
      ...auth,
      ...rel,
      ...evt,
      ...yr
    };
    // Accès libre à la Bibliothèque (sans code du Dahira) : seuls les cours et documents d'apprentissage sont montrés.
    if (s.libOnly) {
      const off = {}; Object.keys(V).forEach(k => { if (/^is[A-Z]/.test(k) && typeof V[k] === 'boolean') off[k] = false; });
      return Object.assign(V, off, { isLogged: true, isLogin: false, isBiblio: true, hasToast: false, tabs: [], noLogin: false, loginEnabled: false, isMember: false, showSolde: false, isStaff: false, canBiblio: false, roClass: '', libOnly: true, showCours: s.modal === 'cours' });
    }
    return V;
  }
}

/* ---------- Démarrage et sauvegarde ---------- */
const STORE_KEY = 'dahira-fawaa-idou-darayni-v1';
const PERSIST = ['smsUser', 'bureauOk', 'smsDemo', 'migDone', 'members', 'ops', 'expenses', 'events', 'fundTotals', 'nextRec', 'nextDep', 'nextEventId',
  'relSent', 'relTemplate', 'autoRemind', 'remindDay', 'remindChannel',
  'bankLinked', 'bankSync', 'bankImported', 'biblioAdd', 'biblioHidden', 'fundParts', 'bankSid', 'fundGoals', 'bankApi', 'bankKey', 'bankLastSync', 'bankApiBalance', 'bankApiBalanceDate', 'bankLines', 'bankSeen', 'bankLastImport', 'demo', 'bankAssign', 'bankFund', 'bankInclude',
  'year', 'opening', 'outBase', 'archives', 'evSent', 'evTpl', 'lastBackup', 'kw', 'barkOccs', 'transfers', 'cashOpening', 'siege', 'auditLog', 'actingRole'];

const app = new Component({});
try {
  const saved = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
  if (saved) PERSIST.forEach(k => { if (k in saved) app.state[k] = saved[k]; });
} catch (e) { /* stockage indisponible : on garde les données par défaut */ }
app.state = Vue.reactive(app.state);

Vue.watch(() => PERSIST.map(k => app.state[k]), () => {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(Object.fromEntries(PERSIST.map(k => [k, app.state[k]])))); } catch (e) {}
}, { deep: true });

/* ---------- Partage en ligne (Netlify : /api/donnees) ----------
 * Les administrateurs (clé administrateur) enregistrent leurs modifications en ligne ;
 * tout le monde (avec le code du Dahira) lit la même version. Sans serveur (fichier ouvert en local), rien ne change.
 */
const SHARED = PERSIST.filter(k => ['actingRole', 'bankKey', 'bankSid', 'lastBackup', 'smsUser', 'bureauOk', 'smsDemo'].indexOf(k) < 0);
const SK = { code: 'dfidta-code', admin: 'dfidta-cle-admin', rev: 'dfidta-rev', session: 'dfidta-session', sec: 'dfidta-cle-sec' };
const ls = { get: k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }, set: (k, v) => { try { if (v) localStorage.setItem(k, v); else localStorage.removeItem(k); } catch (e) {} } };
const SYNC = { rev: Number(ls.get(SK.rev)) || 0, applying: false, timer: null, pushing: false, again: false };
const isAdminRole = () => ['admin', 'tresorier', 'president'].indexOf(app.state.actingRole || 'admin') >= 0;
const WHO = { admin: 'Mor Talla DIENG', tresorier: 'Alioune SENE', president: 'Bamba NDIAYE' };
const hhmm = iso => { try { return new Date(iso).toLocaleString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; } };
const headers = () => { const h = { 'Content-Type': 'application/json' }; if (ls.get(SK.code)) h['X-Dahira-Code'] = ls.get(SK.code); if (ls.get(SK.admin)) h['X-Dahira-Admin'] = ls.get(SK.admin); if (ls.get(SK.session)) h['X-Dahira-Session'] = ls.get(SK.session); if (ls.get(SK.sec)) h['X-Dahira-Secretaire'] = ls.get(SK.sec); return h; };
const status = (t, extra) => Object.assign(app.state, { syncStatus: t }, extra || {});
const snapshot = () => JSON.parse(JSON.stringify(Object.fromEntries(SHARED.map(k => [k, app.state[k]]))));
function applyRemote(r) {
  if (!r || !r.data) return;
  SYNC.applying = true;
  SHARED.forEach(k => { if (k in r.data) app.state[k] = r.data[k]; });
  SYNC.rev = r.rev; ls.set(SK.rev, String(r.rev));
  Vue.nextTick(() => { SYNC.applying = false; });
}
async function pull(manual) {
  if (SYNC.timer || SYNC.pushing) return;
  let res;
  try { res = await fetch('/api/donnees', { headers: headers(), cache: 'no-store' }); } catch (e) { if (manual) app.notify('Pas de connexion : les données affichées sont celles de cet appareil.'); return; }
  if (res.status === 404 || !/json/.test(res.headers.get('content-type') || '')) { app.state.syncOn = false; return; }
  if (res.status === 401) {
    let er = {}; try { er = await res.clone().json(); } catch (e) {}
    if (er.error === 'connexion') { Object.assign(app.state, { syncOn: true, smsLogin: true, syncNeedCode: false }); if (app.state.smsUser && ls.get(SK.session)) { ls.set(SK.session, ''); app.state.smsUser = null; } }
    else Object.assign(app.state, { syncOn: true, syncNeedCode: true, codeErr: ls.get(SK.code) ? 'Code incorrect.' : '' });
    // Sans code : on charge quand même la liste publique de la Bibliothèque.
    try { const rb = await fetch('/api/donnees?public=bibliotheque', { cache: 'no-store' }); if (rb.ok) { const jb = await rb.json(); SYNC.applying = true; app.state.biblioAdd = jb.biblioAdd || []; app.state.biblioHidden = jb.biblioHidden || []; Vue.nextTick(() => { SYNC.applying = false; }); } } catch (e) {}
    return;
  }
  if (!res.ok) { status('Serveur indisponible pour le moment (' + res.status + ').', { syncOn: true }); return; }
  const r = await res.json();
  Object.assign(app.state, { syncOn: true, syncNeedCode: false, syncHasAdmin: !!r.admin, codeDraft: '', codeErr: '' });
  if ((r.admin || r.secretary) && app.state.smsLogin) app.state.bureauOk = true;
  if (!r.data) {
    // Première mise en service : un administrateur envoie les données de son appareil.
    if (r.admin && isAdminRole()) { SYNC.rev = 0; schedule(0); }
    status(r.admin ? 'Mise en service : envoi des données de cet appareil…' : 'Aucune donnée en ligne pour l’instant.');
    return;
  }
  if (r.rev !== SYNC.rev) applyRemote(r); else { SYNC.applying = false; }
  status((r.admin ? 'Partagé · clé administrateur active' : 'Lecture seule sur cet appareil (clé administrateur non saisie)') + ' · dernière modification ' + hhmm(r.at) + (r.by ? ' par ' + r.by : ''));
  if (manual) app.notify('Données à jour.');
}
async function push() {
  SYNC.timer = null;
  if (!ls.get(SK.admin) || !isAdminRole()) return;
  if (SYNC.pushing) { SYNC.again = true; return; }
  SYNC.pushing = true;
  try {
    const body = JSON.stringify({ baseRev: SYNC.rev, by: WHO[app.state.actingRole] || 'Administrateur', data: snapshot() });
    const res = await fetch('/api/donnees', { method: 'POST', headers: headers(), body });
    if (res.status === 409) {
      const r = await res.json(); applyRemote(r);
      app.notify((r.by || 'Un autre administrateur') + ' a enregistré une modification juste avant vous : la plateforme a été mise à jour. Refaites votre dernière modification.');
    } else if (res.status === 401) { status('Clé administrateur refusée : vos modifications restent sur cet appareil.', { syncHasAdmin: false }); app.notify('Clé administrateur incorrecte.'); }
    else if (res.status === 413) { app.notify('Enregistrement trop volumineux (factures jointes trop lourdes ?).'); }
    else if (res.ok) { const r = await res.json(); SYNC.rev = r.rev; ls.set(SK.rev, String(r.rev)); status('Partagé · clé administrateur active · enregistré ' + hhmm(r.at), { syncHasAdmin: true }); }
    else status('Enregistrement en ligne impossible (' + res.status + ') : nouvel essai à la prochaine modification.');
  } catch (e) { status('Hors connexion : vos modifications seront envoyées à la prochaine modification en ligne.'); }
  SYNC.pushing = false;
  if (SYNC.again) { SYNC.again = false; schedule(300); }
}
function schedule(ms) { if (SYNC.timer) clearTimeout(SYNC.timer); SYNC.timer = setTimeout(push, ms == null ? 1200 : ms); }
Vue.watch(() => SHARED.map(k => app.state[k]), () => {
  if (SYNC.applying || !app.state.syncOn || !ls.get(SK.admin) || !isAdminRole()) return;
  schedule();
}, { deep: true });
const post = (u, b) => fetch(u, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) }).then(r => r.json().catch(() => ({ error: 'http' })));
window.dfidtaSync = {
  sendCode: (first, last, phone) => post('/api/connexion/code', { first, last, phone }),
  verify: (phone, code) => post('/api/connexion/verifier', { phone, code }).then(async r => { if (r && r.token) { ls.set(SK.session, r.token); SYNC.rev = -1; try { await pull(); } catch (e) {} } return r; }),
  bureau: key => post('/api/connexion/bureau', { key }).then(r => { if (r && r.role === 'admin') { ls.set(SK.admin, key); } else if (r && r.role === 'secretaire') { ls.set(SK.sec, key); } if (r && r.role) setTimeout(() => pull(), 50); return r; }),
  logout: () => { ls.set(SK.session, ''); },
  setCode: c => { ls.set(SK.code, c); pull(); },
  setAdminKey: k => { ls.set(SK.admin, k); pull(true); },
  pull: m => pull(m)
};
if (location.protocol.indexOf('http') === 0) {
  fetch('/api/connexion/etat', { cache: 'no-store' }).then(r => (r.ok && /json/.test(r.headers.get('content-type') || '') ? r.json() : null)).then(j => { if (j) app.state.smsLogin = !!j.active; }).catch(() => {});
  pull();
  setInterval(() => { if (document.visibilityState === 'visible') pull(); }, 60000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') pull(); });
}

/* Pour repartir de zéro (données d'exemple) : dans la console du navigateur, taper resetDahira() */
window.resetDahira = () => { try { localStorage.removeItem(STORE_KEY); } catch (e) {} location.reload(); };

Vue.createApp({
  setup() { return { V: Vue.computed(() => app.renderVals()) }; },
  template: '#app-template'
}).mount('#app');

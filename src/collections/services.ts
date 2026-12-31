// Les quatre piliers de l'offre. Chaque service génère sa landing page
// /services/<slug> et alimente la home, le menu, le footer et le sitemap,
// dans l'ordre de ce tableau.
//
// `aliases` liste les anciens slugs d'un service (fusions successives) :
// ils servent à la fois aux redirections (astro.config.mjs et nginx) et au
// rattachement des projets et des articles déjà taggés avec l'ancien slug.

import { cii, seoGeoPromo } from "../config";

export interface Item {
	title: string;
	text: string;
}

export interface Offer {
	name: string;
	duration: string;
	price: string;
	launchPrice?: string;
	priceDetail?: string;
	includes: string[];
	note?: string;
	// Offre proposée en complément, pas dans la grille d'entrée
	// (ex. formation IA à côté du diagnostic et du chantier).
	optional?: boolean;
}

export interface ComparisonRow {
	label: string;
	agency: string;
	me: string;
}

export interface Service {
	slug: string;
	aliases?: string[];
	menuLabel: string;
	// Phrase courte sous le titre, sur les cartes de la home et de /services.
	cardText: string;
	// Trois points concrets affichés sur la carte du pilier.
	highlights: string[];
	// Point d'entrée affiché en bas de la carte (ex. « Dès 450 € HT »).
	entry: string;
	icon: string;
	seoTitle: string;
	metaDescription: string;
	headline: string;
	subheadline: string;
	audience: string;
	pains: Item[];
	deliverables: Item[];
	process: Item[];
	// Paragraphes libres insérés après les livrables.
	prose?: Item[];
	// Cas type, clairement présenté comme un schéma récurrent, pas un client nommé.
	typicalCase?: Item;
	// Une offre de démarrage unique, ou plusieurs offres à prix fixe
	// présentées en grille (`offer-grid.astro`) sous `offersTitle`.
	offer?: Offer;
	offers?: Offer[];
	offersTitle?: string;
	offersDescription?: string;
	availability?: string[];
	comparison?: { rows: ComparisonRow[]; method: string };
	showMaintenance?: boolean;
	// Affiche le bloc « agréé CII » (conception de prototypes de produits nouveaux).
	showCii?: boolean;
	why: string[];
	// Zone desservie annoncée dans le JSON-LD de la landing (défaut : FR).
	areaServed?: string;
	faq: { q: string; a: string }[];
	calEvent: string;
	ctaTitle: string;
}

// Chemins d'icônes Heroicons (outline, 24px).
const icons = {
	sparkles:
		"M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z",
	bolt: "m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z",
	shield:
		"M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z",
	server:
		"M5.25 14.25h13.5m-13.5 0a3 3 0 0 1-3-3m3 3a3 3 0 1 0 0 6h13.5a3 3 0 1 0 0-6m-16.5-3a3 3 0 0 1 3-3h13.5a3 3 0 0 1 3 3m-19.5 0a4.5 4.5 0 0 1 .9-2.7L5.737 5.1a3.375 3.375 0 0 1 2.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 0 1 .9 2.7m0 0a3 3 0 0 1-3 3m0 3h.008v.008h-.008v-.008Zm0-6h.008v.008h-.008v-.008Zm-3 6h.008v.008h-.008v-.008Zm0-6h.008v.008h-.008v-.008Z",
};

const discoveryCall: Item = {
	title: "Appel découverte (30 min, gratuit)",
	text: "Vous m'expliquez votre besoin, je vous dis franchement si je peux vous aider et à quel ordre de prix.",
};

export const services: Service[] = [
	{
		slug: "controle-technique-site",
		menuLabel: "Contrôle technique de votre site",
		cardText:
			"Comme pour une voiture : je vérifie que votre site est trouvé, sûr et à jour, et je corrige ce qui doit l'être.",
		highlights: [
			"SEO : être trouvé dans Google",
			"GEO : être cité correctement par les IA",
			"Sécurité et montées de version",
		],
		entry: seoGeoPromo.active
			? `Pack SEO + GEO dès ${seoGeoPromo.price} HT`
			: `Pack SEO + GEO à ${seoGeoPromo.fullPrice} HT`,
		icon: icons.shield,
		seoTitle:
			"Contrôle technique de site : SEO, GEO, sécurité et montées de version | Codelsior",
		metaDescription:
			"Votre site est-il trouvé par Google, cité par les IA, sécurisé et à jour ? Audit SEO et GEO avec quick wins, audit sécurité et versions, montées de version à prix fixe. Freelance en Alsace, partout en France.",
		headline: "Votre site est en ligne. Est-il trouvé, sûr et à jour ?",
		subheadline:
			"Un site vieillit sans prévenir : il recule dans Google, les assistants IA le citent mal ou pas du tout, le CMS n'est plus mis à jour, un certificat expire. Je passe votre site au contrôle technique, je vous dis ce qui cloche par ordre de priorité, et je corrige.",
		audience:
			"Tout site déjà en ligne : site vitrine, boutique, application métier",
		pains: [
			{
				title: "Personne ne vous trouve",
				text: "Vos concurrents sortent avant vous sur Google, et vous ne savez pas pourquoi.",
			},
			{
				title: "Les IA ne parlent pas de vous",
				text: "ChatGPT, Perplexity ou Gemini répondent à vos clients… en citant quelqu'un d'autre, ou des informations fausses.",
			},
			{
				title: "Un CMS que plus personne ne met à jour",
				text: "WordPress, PHP, Symfony, Magento : la version tourne encore, mais elle n'a plus de correctifs de sécurité.",
			},
			{
				title: "La peur du jour où ça casse",
				text: "Sauvegardes jamais testées, certificats qui expirent, serveur exposé : tant que rien n'arrive, personne ne regarde.",
			},
		],
		deliverables: [
			{
				title: "Audit SEO",
				text: "Technique, contenu, présence locale : ce qui empêche Google de bien comprendre et classer votre site.",
			},
			{
				title: "Audit GEO",
				text: "Structure, preuves, FAQ, entités claires (qui, quoi, où) : ce qu'il faut pour être cité correctement par les assistants IA.",
			},
			{
				title: "Quick wins appliqués",
				text: "Je ne m'arrête pas au rapport : les corrections les plus rentables sont faites pendant l'audit.",
			},
			{
				title: "Audit sécurité",
				text: "SSH, pare-feu, certificats TLS, exposition des services, sauvegardes : les failles fermées une par une.",
			},
			{
				title: "Versions et dépendances",
				text: "PHP, framework, CMS, extensions : ce qui est en fin de support, ce qui est vulnérable, et dans quel ordre le mettre à jour.",
			},
			{
				title: "Montées de version",
				text: "Symfony, Magento, Sylius, WordPress, PHP : la mise à jour menée de bout en bout, testée, sans coupure.",
			},
		],
		process: [
			discoveryCall,
			{
				title: "Le contrôle",
				text: "Visibilité (SEO et GEO), sécurité et versions : selon votre besoin, une partie ou l'ensemble. 1 à 3 jours de travail.",
			},
			{
				title: "Un rapport priorisé",
				text: "Ce qui est critique, ce qui peut attendre, avec l'effort et l'impact de chaque action. Restitution en visio.",
			},
			{
				title: "Les corrections, à prix fixe",
				text: "Quick wins déjà faits ; pour le reste (montée de version, refonte de pages), un prix fixe annoncé avant de commencer.",
			},
		],
		offers: [
			{
				name: "Pack SEO + GEO",
				duration: "2 à 3 jours",
				price: seoGeoPromo.active ? seoGeoPromo.price : seoGeoPromo.fullPrice,
				priceDetail: seoGeoPromo.active
					? `au lieu de ${seoGeoPromo.fullPrice} HT, pour toute signature avant le ${seoGeoPromo.deadlineLabel}`
					: undefined,
				includes: [
					"Audit technique, contenu, local et GEO",
					"Plan priorisé (5 à 8 actions, impact × effort)",
					"3 à 5 quick wins mis en œuvre",
					"Restitution écrite et point visio",
				],
				note: seoGeoPromo.active
					? "Détails de l'offre de fin d'année sur la page dédiée."
					: undefined,
			},
			{
				name: "Audit sécurité et versions",
				duration: "1 jour",
				price: "1 190 €",
				priceDetail:
					"pour 1 serveur ou 1 site · +450 € HT par serveur supplémentaire",
				includes: [
					"Revue SSH, pare-feu, mises à jour et certificats TLS",
					"Versions de PHP, du framework, du CMS et des dépendances",
					"Vérification des sauvegardes et de l'exposition aux CVE",
					"Rapport priorisé et restitution d'une heure",
				],
				note: "Les montées de version qui en découlent sont chiffrées à prix fixe dans le rapport.",
			},
		],
		offersTitle: "Deux contrôles, à prix fixe",
		offersDescription:
			"La visibilité d'un côté, la sécurité et les versions de l'autre. Prenez l'un, l'autre ou les deux.",
		why: [
			"16 ans de développement web et e-commerce : je connais les sites de l'intérieur, pas seulement leurs scores.",
			"Montées de version déjà menées : Magento (Lightweight), Shopware vers Sylius (Tune).",
			"J'opère au quotidien l'infrastructure de Bonjour Fun : domaines personnalisés, SSL automatisé, serveurs durcis.",
			"Je corrige moi-même : pas de rapport de 80 pages qui finit dans un tiroir.",
		],
		faq: [
			{
				q: "SEO, GEO : quelle différence ?",
				a: "Le SEO, c'est être trouvé dans Google. Le GEO, c'est être cité correctement par les assistants IA (ChatGPT, Perplexity, Gemini). Les deux reposent sur le même socle : un site clair, structuré et crédible.",
			},
			{
				q: "Faut-il me donner des accès techniques ?",
				a: "Idéalement un accès au CMS et à Google Search Console pour le SEO, un accès SSH en lecture pour la sécurité. Sans accès, je fais un audit de surface et des recommandations actionnables.",
			},
			{
				q: "Mon site a été fait par une agence, c'est un problème ?",
				a: "Non. Je vous dis ce qui ne va pas ; vous pouvez me confier les corrections ou les transmettre à votre agence.",
			},
			{
				q: "Proposez-vous un suivi dans la durée ?",
				a: "Pas d'abonnement imposé. Un contrôle par an suffit souvent ; pour les applications que j'héberge, la maintenance est incluse dans le forfait.",
			},
		],
		calEvent: "decouverte",
		ctaTitle: "Passez votre site au contrôle technique.",
	},
	{
		slug: "automatisation-ia",
		aliases: ["pme-alsace"],
		menuLabel: "Automatisation IA",
		cardText:
			"Je repère ce qui fait perdre du temps à vos équipes, et je l'automatise. D'abord un diagnostic, ensuite un chantier.",
		highlights: [
			"Diagnostic sur site ou à distance",
			"Devis, relances, mails, ressaisies",
			"Un process automatisé en 2 à 4 jours",
		],
		entry: "Diagnostic à 450 € HT",
		icon: icons.bolt,
		seoTitle: "Automatisation IA des tâches répétitives | Codelsior",
		metaDescription:
			"Diagnostic IA à 450 € HT, chantier d'automatisation de 1 500 à 3 000 € HT, formation d'une journée à 900 € HT. Je repère ce qui fait perdre du temps à vos équipes et je l'automatise. Sur site en Alsace, à distance partout en France.",
		headline: "Je repère ce qui vous fait perdre du temps, et je l'automatise.",
		subheadline:
			"Vos équipes passent des heures sur des tâches que personne n'aime faire : ressaisir des devis, relancer des factures impayées, trier des mails, recopier les mêmes informations d'un logiciel à l'autre. Je viens dans vos locaux en Alsace, ou j'échange à distance, et je vous dis exactement quoi automatiser en premier, avec un prix fixe annoncé d'avance.",
		audience: "Dirigeants, responsables d'équipe et des opérations",
		pains: [
			{
				title: "Tout le monde est débordé",
				text: "Vos équipes travaillent beaucoup, mais une partie de leur journée part dans des tâches qui n'apportent rien à personne.",
			},
			{
				title: "L'IA, tout le monde en parle",
				text: "On vous répète que ça fait gagner du temps, sans jamais vous montrer ce que ça donnerait chez vous, concrètement.",
			},
			{
				title: "Les devis informatiques font peur",
				text: "Vous avez déjà reçu une proposition à 20 000 € pour un projet que personne ne vous a vraiment expliqué.",
			},
			{
				title: "Des outils qui ne se parlent pas",
				text: "Exports, ressaisies, erreurs de copier-coller : chaque logiciel est une île.",
			},
		],
		deliverables: [
			{
				title: "Les devis et les commandes",
				text: "Un mail ou un PDF arrive, les informations se retrouvent dans votre outil de gestion, sans que personne ne les recopie.",
			},
			{
				title: "Les relances de factures impayées",
				text: "Les retards sont repérés, les relances préparées et envoyées au bon moment. Vous validez, c'est tout.",
			},
			{
				title: "Le tri des mails et des demandes",
				text: "Les demandes clients sont classées et une réponse est préparée. Votre équipe relit au lieu de rédiger.",
			},
			{
				title: "Les ressaisies entre logiciels",
				text: "Devis, comptabilité, boutique en ligne, tableur : les informations circulent seules, sans export ni copier-coller.",
			},
			{
				title: "Le traitement des documents",
				text: "Factures, bons de commande, contrats : extraction automatique et intégration dans vos outils.",
			},
			{
				title: "Un assistant interne",
				text: "Il répond à partir de vos procédures et de vos données, avec des modèles européens ou open source si elles sont sensibles.",
			},
		],
		process: [
			{
				title: "Un appel de 30 minutes, gratuit",
				text: "Vous me racontez votre quotidien. Si je ne peux rien vous apporter, je vous le dis tout de suite.",
			},
			{
				title: "Une demi-journée de diagnostic",
				text: "Dans vos locaux ou à distance, je regarde travailler vos équipes, je note ce qui se répète et je compte les heures que ça coûte.",
			},
			{
				title: "Une liste de priorités chiffrée",
				text: "Trois à cinq pistes classées par temps gagné, avec un prix fixe pour chacune. Vous décidez ensuite, ou pas.",
			},
			{
				title: "On automatise, en 2 à 4 jours",
				text: "Un processus à la fois, livré et réellement utilisé par vos équipes, avec un mois de suivi.",
			},
		],
		prose: [
			{
				title: "Pourquoi je préfère venir sur place",
				text: "Une visio ne montre pas votre réalité. Dans vos locaux, je vois les vrais gestes : le classeur à côté de l'écran, le tableur que l'on garde « parce que le logiciel ne sait pas le faire », la personne qui recopie à la main ce qu'une autre a déjà saisi. Je repère des choses que personne ne m'aurait décrites au téléphone, tout simplement parce qu'elles sont devenues normales. En Alsace je me déplace ; ailleurs, le diagnostic se fait à distance, par partage d'écran.",
			},
			{
				title: "Automatiser, pas tout reconstruire",
				text: "Les automatisations se branchent sur vos outils existants : messagerie, logiciel de gestion, boutique en ligne, tableurs. Je ne remplace un logiciel que si c'est lui le problème, et dans ce cas on parle de développement sur mesure.",
			},
		],
		typicalCase: {
			title: "Un cas type, celui que je vois le plus souvent",
			text: "Quelqu'un — souvent le dirigeant — passe 2 à 4 heures par semaine à relancer des factures et à recopier des devis dans le logiciel de gestion. Le diagnostic pose un chiffre sur ces heures. Le premier chantier, ce sont presque toujours les relances ou la ressaisie : livré en quelques jours, utilisé tout de suite. Ce n'est pas un client nommé : c'est le schéma qui revient dans la plupart des diagnostics.",
		},
		offers: [
			{
				name: "Diagnostic IA",
				duration: "½ journée",
				price: "450 €",
				includes: [
					"Une demi-journée dans vos locaux en Alsace, ou à distance",
					"Observation de vos tâches répétitives, avec vos équipes",
					"Liste de 3 à 5 priorités chiffrées en heures gagnées",
					"Un prix fixe annoncé pour chaque automatisation proposée",
				],
				note: "Montant déduit si vous me confiez le premier chantier d'automatisation.",
			},
			{
				name: "Chantier d'automatisation",
				duration: "2 à 4 jours",
				price: "1 500 à 3 000 €",
				priceDetail: "selon la complexité du processus",
				includes: [
					"Un processus ciblé : saisie, relances, ressaisies entre logiciels",
					"Livré en 2 à 4 jours",
					"Vos équipes formées à l'utiliser",
					"Un mois de suivi inclus",
				],
				note: "Un process qui tourne, pas un logiciel complet. Pour un back-office ou un portail client, voyez le développement sur mesure.",
			},
			{
				name: "Formation IA",
				duration: "1 journée",
				price: "900 €",
				optional: true,
				includes: [
					"Une journée sur site, pour 4 à 8 personnes",
					"Des cas concrets tirés de votre métier, pas des exemples génériques",
					"Les bons usages, et ce qu'il ne faut jamais confier à une IA",
					"Un mémo écrit remis à chaque participant",
				],
			},
		],
		offersTitle: "D'abord le diagnostic, ensuite un chantier",
		offersDescription:
			"Pas de régie, pas de devis à tiroirs : vous savez ce que vous payez avant de commencer. La formation IA est proposée en option.",
		why: [
			"16 ans d'expérience en développement logiciel, dont un ERP déployé en usine chez PSA.",
			"Le code livré vous appartient : vous n'êtes prisonnier d'aucun prestataire.",
			"Hébergement en France ou en Europe, et vos données ne partent pas ailleurs.",
			"Un interlocuteur unique, installé en Alsace, qui se déplace chez vous.",
		],
		faq: [
			{
				q: "Je ne suis pas du tout technique, c'est un problème ?",
				a: "Non, c'est même le cas le plus fréquent. Je parle de votre métier et de votre temps, pas de technique. Vous n'avez rien à préparer avant le diagnostic.",
			},
			{
				q: "Vous vous déplacez où ?",
				a: "À Mulhouse et dans tout le Haut-Rhin sans frais de déplacement, et partout en Alsace (Colmar, Strasbourg) ainsi qu'à Bâle et Fribourg-en-Brisgau. Ailleurs en France, le diagnostic se fait à distance.",
			},
			{
				q: "Combien de temps avant de voir un gain ?",
				a: "Le diagnostic vous donne des priorités chiffrées le jour même. Le premier chantier d'automatisation est livré en 2 à 4 jours.",
			},
			{
				q: "Est-ce que l'IA va remplacer mes salariés ?",
				a: "Ce n'est pas l'objectif, et ce n'est pas ce que je vends. J'enlève les tâches ingrates — la saisie, la recopie, les relances — pour que vos équipes passent leur temps sur le client et le métier.",
			},
			{
				q: "Nos données sont-elles en sécurité ?",
				a: "Rien ne part sans votre accord. Pour les informations sensibles, j'utilise des modèles européens ou open source hébergés en Europe, et je prévois une validation humaine là où une erreur coûte cher.",
			},
			{
				q: "Faut-il changer nos logiciels pour automatiser ?",
				a: "Non. Les automatisations se branchent sur vos outils existants dès qu'ils le permettent. Je ne remplace un logiciel que si c'est lui le problème.",
			},
		],
		calEvent: "diagnostic-pme",
		ctaTitle: "Une demi-journée pour savoir quoi automatiser.",
	},
	{
		slug: "open-source-hebergement-souverain",
		aliases: ["souverainete-open-source", "hebergement-devops"],
		menuLabel: "Open source et hébergement souverain",
		cardText:
			"Sortez des licences qui augmentent chaque année et hébergez vos données en France ou en Europe.",
		highlights: [
			"Alternatives open source (Sylius, Odoo, Nextcloud…)",
			"Hébergement en France ou en Europe",
			"Sauvegardes, supervision et maintenance",
		],
		entry: "Diagnostic dès 1 500 € HT",
		icon: icons.server,
		seoTitle:
			"Open source et hébergement souverain en France ou en Europe | Codelsior",
		metaDescription:
			"Licences qui explosent, données hors d'Europe, dépendance à un éditeur : je vous aide à migrer vers l'open source et un hébergement en France ou en Europe, puis je l'opère. Diagnostic dès 1 500 € HT, hébergement et maintenance dès 190 € HT par mois.",
		headline: "Reprenez le contrôle de vos données et de vos licences.",
		subheadline:
			"Données hébergées hors d'Europe, abonnements qui augmentent chaque année, éditeur qui décide à votre place… Je vous accompagne vers l'open source et un hébergement en France ou en Europe, et je peux l'opérer pour vous ensuite.",
		audience: "Entreprises, associations, collectivités et acteurs publics",
		pains: [
			{
				title: "Des licences qui explosent",
				text: "Hausses annuelles, facturation par utilisateur, options devenues payantes : la facture ne fait que grimper.",
			},
			{
				title: "Des données soumises au Cloud Act",
				text: "Hébergées chez des acteurs américains, vos données peuvent être réclamées par une autorité étrangère.",
			},
			{
				title: "Prisonnier de votre éditeur",
				text: "Export impossible, fonctionnalités imposées, fin de support annoncée : vous subissez sa feuille de route.",
			},
			{
				title: "Un hébergement que personne ne maîtrise",
				text: "Déploiements à la main, sauvegardes jamais testées : le serveur tourne, mais personne ne sait vraiment comment.",
			},
		],
		deliverables: [
			{
				title: "Diagnostic de dépendances",
				text: "Où sont vos données, combien coûtent vos licences, quels risques vous courez : tout est cartographié.",
			},
			{
				title: "E-commerce et ERP open source",
				text: "Sylius à la place d'une boutique sous licence, Odoo ou Dolibarr à la place d'un ERP propriétaire, connectés entre eux.",
			},
			{
				title: "Outils collaboratifs libres",
				text: "Nextcloud, OnlyOffice, Mattermost, n8n : des alternatives crédibles aux suites américaines.",
			},
			{
				title: "Hébergement en France ou en Europe",
				text: "OVHcloud, Scaleway, Hetzner, Infomaniak… selon vos contraintes de coût et de conformité, migré sans coupure.",
			},
			{
				title: "Docker, Traefik et CI/CD",
				text: "Des environnements reproductibles et des déploiements automatisés, avec retour arrière sans stress.",
			},
			{
				title: "Sauvegardes et supervision",
				text: "Sauvegardes réellement testées, alertes avant vos clients, documentation remise.",
			},
		],
		prose: [
			{
				title: "L'open source n'est pas gratuit",
				text: "Les logiciels sont sans licence, mais il faut les héberger et les maintenir. Je chiffre le coût réel pour que vous compariez honnêtement, plutôt que de remplacer un abonnement par un autre.",
			},
			{
				title: "Parfois, un outil sur mesure coûte moins cher",
				text: "Quand un SaaS coûteux ne sert qu'à une petite partie de ses fonctions, le remplacer par un outil développé pour vous, avec l'IA, peut être rentabilisé en quelques mois.",
			},
		],
		process: [
			discoveryCall,
			{
				title: "Diagnostic souveraineté et licences",
				text: "Cartographie de vos outils, de vos données et de votre hébergement, coûts actuels et économies possibles.",
			},
			{
				title: "Plan de migration en 3 horizons",
				text: "Les gains rapides d'abord, puis les chantiers structurants, jusqu'à la cible.",
			},
			{
				title: "Migration, puis hébergement",
				text: "Sans coupure de service, données reprises, équipes formées. Ensuite, je peux héberger et maintenir pour vous.",
			},
		],
		offer: {
			name: "Diagnostic souveraineté et licences",
			duration: "2 à 4 jours",
			price: "1 500 €",
			priceDetail: "jusqu'à 10 postes · 2 400 € HT de 10 à 50 postes",
			includes: [
				"Inventaire de vos logiciels, SaaS, licences et hébergements",
				"Carte des dépendances hors Europe et des risques associés",
				"Coûts actuels et économies possibles",
				"Alternatives open source ou européennes adaptées",
				"Plan de migration en 3 horizons",
			],
		},
		showMaintenance: true,
		why: [
			"Migration d'une boutique Shopware vers Sylius menée pour Tune (Allemagne).",
			"Responsable de la migration des données lors des déploiements de l'ERP de PSA en usine.",
			"J'opère au quotidien l'infrastructure multi-tenant de Bonjour Fun, sur des serveurs européens durcis.",
			"Ancien responsable de l'infrastructure informatique de Tune (Allemagne).",
		],
		faq: [
			{
				q: "L'open source, c'est gratuit ?",
				a: "Les logiciels sont sans licence, mais il faut les héberger et les maintenir. Le diagnostic chiffre le coût total réel pour que vous décidiez en connaissance de cause.",
			},
			{
				q: "Faut-il tout migrer d'un coup ?",
				a: "Non. Le plan en 3 horizons commence par les gains rapides et les données les plus sensibles.",
			},
			{
				q: "Qui maintient les outils après la migration ?",
				a: "Moi, via un forfait mensuel d'hébergement et de maintenance, ou votre équipe, que je documente et forme.",
			},
			{
				q: "Faut-il tout passer sous Docker ?",
				a: "Non. Je pars de votre existant et je ne conteneurise que ce qui apporte un vrai gain.",
			},
			{
				q: "Travaillez-vous avec les collectivités ?",
				a: "Oui. Le montant d'un diagnostic reste très en dessous des seuils de procédure, ce qui permet un achat direct simple.",
			},
		],
		calEvent: "souverainete",
		ctaTitle: "Combien vous coûte votre dépendance ?",
	},
	{
		slug: "developpement-sur-mesure-ia",
		aliases: [
			"logiciel-sur-mesure-automatisation-ia",
			"projet-sur-mesure-ia",
			"renfort-et-infrastructure",
			"renfort-developpeur",
		],
		menuLabel: "Développement sur mesure",
		cardText:
			"Back-office, portail client, outil métier : un développeur senior et l'IA livrent en quelques semaines ce qu'une agence livre en quelques mois.",
		highlights: [
			"Outils métier, back-offices, portails clients",
			"Prototype cliquable en 5 jours",
			"Ou un senior en renfort de votre équipe",
		],
		entry: "Cadrage + prototype à 3 500 € HT",
		icon: icons.sparkles,
		seoTitle:
			"Développement sur mesure : votre outil en quelques semaines | Codelsior",
		metaDescription:
			"Back-office, portail client, outil métier, remplacement d'Excel : je développe avec l'IA les outils qui vous manquent, en quelques semaines, tout en gardant votre budget sous contrôle. Ou je rejoins votre équipe en renfort. Freelance en Alsace, partout en France.",
		headline: "Le projet que vous repoussez, livré en quelques semaines.",
		subheadline:
			"Back-office, portail client, outil de devis, remplacement d'un vieux tableur… Grâce au développement assisté par l'IA, je livre des outils sur mesure en quelques semaines, tout en gardant votre budget sous contrôle. L'IA accélère, je garde la main sur l'architecture et la qualité.",
		audience:
			"Dirigeants, responsables métier, CTO et équipes tech qui ont besoin d'un senior en plus",
		pains: [
			{
				title: "Un devis d'agence à 50 000 €",
				text: "Le projet est utile, tout le monde le sait. Mais le budget l'a enterré avant même qu'il démarre.",
			},
			{
				title: "Le fichier Excel qui fait tourner l'entreprise",
				text: "Une seule personne le comprend, tout le monde le redoute, et il casse toujours au pire moment.",
			},
			{
				title: "Une roadmap qui glisse",
				text: "Les priorités s'empilent, l'équipe est saturée, et le recrutement prendra six mois.",
			},
		],
		deliverables: [
			{
				title: "Outils métier et back-offices",
				text: "Stocks, planning, suivi de production, CRM maison, MVP de SaaS : un outil taillé pour vos process, pas l'inverse.",
			},
			{
				title: "Portails clients et extranets",
				text: "Commandes, documents, suivi de dossier : vos clients se servent seuls, 24 h/24.",
			},
			{
				title: "Remplacement d'Excel, d'Access ou d'un vieux logiciel",
				text: "Je reprends l'existant, migre les données et livre un outil web moderne et maintenable.",
			},
			{
				title: "E-commerce et ERP",
				text: "Sylius, Magento, connecteurs ERP et paiement, migrations de plateforme et de données.",
			},
			{
				title: "Renfort de votre équipe",
				text: "PHP/Symfony, Java, e-commerce : je rejoins votre équipe 2 à 3 jours par semaine, en remote ou sur site.",
			},
			{
				title: "Architecture et pratiques IA",
				text: "Un regard senior sur vos choix techniques et votre dette, et les pratiques de développement assisté par l'IA partagées avec votre équipe.",
			},
		],
		process: [
			discoveryCall,
			{
				title: "Cadrage + prototype en 5 jours",
				text: "Vous voyez et cliquez sur votre futur outil avant d'engager le budget de développement. Pour un renfort : premier ticket livré dès la première semaine.",
			},
			{
				title: "Développement par itérations",
				text: "Une livraison chaque semaine, testée par vous, en commençant par ce qui rapporte le plus.",
			},
			{
				title: "Mise en production et suivi",
				text: "Hébergement en France ou en Europe, code et documentation remis, puis maintenance et évolutions si vous le souhaitez.",
			},
		],
		offer: {
			name: "Cadrage + prototype cliquable",
			duration: "5 jours",
			price: "3 500 €",
			includes: [
				"Atelier de cadrage (½ journée) avec vos équipes",
				"Maquette cliquable des écrans clés",
				"Backlog priorisé et chiffrage du MVP",
				"Recommandations d'architecture et d'hébergement",
			],
			note: "Montant intégralement déduit si vous lancez le développement avec moi. Pour automatiser un seul process en quelques jours, l'automatisation IA est plus directe.",
		},
		availability: [
			"Projet au forfait, ou renfort en régie 2 à 3 jours par semaine",
			"Remote, ou sur site en Alsace, à Bâle et à Fribourg-en-Brisgau",
			"TJM communiqué lors de l'appel découverte",
		],
		comparison: {
			rows: [
				{
					label: "Budget du MVP",
					agency: "15 000 à 45 000 € HT",
					me: "À partir de 6 000 € HT au total, prototype à 3 500 € HT compris",
				},
				{
					label: "Délai",
					agency: "8 à 16 semaines",
					me: "2 à 3 semaines",
				},
				{
					label: "Interlocuteur",
					agency: "Commercial, chef de projet, développeurs",
					me: "Le développeur senior qui code votre outil",
				},
			],
			method:
				"Comparaison pour un back-office ou un portail client en version MVP. Fourchettes agence : tarifs publics 2026 d'agences françaises en région. L'écart vient de deux leviers : pas de structure à financer, et l'IA qui prend en charge les parties répétitives du développement.",
		},
		showCii: true,
		showMaintenance: true,
		why: [
			"Je développe Bonjour Fun avec l'IA : une seule plateforme SaaS multi-tenant derrière les 10 marketplaces.",
			"16 ans d'expérience, dont un ERP logistique chez PSA : je sais ce qu'est un logiciel métier qui doit tenir dans la durée.",
			"Senior PHP/Symfony, Java et e-commerce : migrations Shopware vers Sylius (Tune) et Magento (Lightweight).",
			"Vous êtes propriétaire du code, hébergé où vous voulez. Aucun verrouillage.",
		],
		faq: [
			{
				q: "Un outil développé avec l'IA, c'est fiable ?",
				a: "L'IA écrit vite, mais c'est moi qui conçois l'architecture, relis le code et teste. C'est la méthode que j'applique tous les jours sur Bonjour Fun, en production. Vous obtenez un code standard, documenté et maintenable par n'importe quel développeur.",
			},
			{
				q: "Comment pouvez-vous être autant moins cher qu'une agence ?",
				a: "Pas de structure à financer (commercial, chef de projet, locaux), et l'IA qui prend en charge les parties répétitives du développement. Vous payez l'expertise, pas les heures de saisie.",
			},
			{
				q: "Mon projet peut-il bénéficier du Crédit d'Impôt Innovation ?",
				a: `Oui, si vous êtes une PME et que le projet consiste à concevoir le prototype d'un produit nouveau sur son marché. Je suis agréé CII (${cii.period}) : mes factures peuvent alors entrer dans le calcul de votre crédit d'impôt, au taux de ${cii.rate} en métropole. Un outil interne classique ou l'amélioration d'un produit existant n'y ouvre en général pas droit. On en parle dès l'appel découverte, et votre expert-comptable valide.`,
			},
			{
				q: "Vous pouvez rejoindre notre équipe plutôt que livrer un projet ?",
				a: "Oui, en régie 2 à 3 jours par semaine. Je reste CTO de Bonjour Fun, ce qui me garde au contact de la production au quotidien. Mon cœur de métier est PHP/Symfony, l'e-commerce et l'ERP.",
			},
			{
				q: "À qui appartient le code ?",
				a: "À vous, intégralement. Il est livré sur votre dépôt et peut être repris par une autre équipe.",
			},
			{
				q: "Et après la livraison ?",
				a: "Je peux héberger et maintenir l'outil via un forfait mensuel, ou former votre équipe pour qu'elle soit autonome.",
			},
		],
		calEvent: "projet-sur-mesure",
		ctaTitle: "Parlons du projet que vous repoussez.",
	},
];

// Hébergement et maintenance des applications livrées.
export const maintenancePlans = [
	{
		name: "Essentiel",
		price: "190 €",
		features: [
			"Hébergement en Europe",
			"Sauvegardes quotidiennes",
			"Mises à jour de sécurité",
			"Supervision",
			"1 h de support par mois",
		],
	},
	{
		name: "Standard",
		price: "390 €",
		features: [
			"Tout Essentiel",
			"3 h d'évolutions par mois",
			"Réponse le jour ouvré suivant",
		],
	},
	{
		name: "Pro",
		price: "790 €",
		features: [
			"Tout Standard",
			"1 jour d'évolutions par mois",
			"Réponse sous 4 h ouvrées",
		],
	},
];

export function serviceUrl(service: Service) {
	return `/services/${service.slug}`;
}

// Tags (projets, articles, témoignages) rattachés à un service : son slug
// actuel et tous ses anciens slugs.
export function serviceTags(service: Service) {
	return [service.slug, ...(service.aliases ?? [])];
}

export function matchesService(service: Service, tags: string[] = []) {
	const slugs = serviceTags(service);
	return tags.some((tag) => slugs.includes(tag));
}

// Redirections des anciennes URLs de services, consommées par
// astro.config.mjs. Les mêmes règles sont servies en 301 par nginx en prod.
export const serviceRedirects: Record<string, string> = Object.fromEntries(
	services.flatMap((service) =>
		(service.aliases ?? []).map((alias) => [
			`/services/${alias}`,
			serviceUrl(service),
		]),
	),
);

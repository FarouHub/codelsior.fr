// Réglages commerciaux du site, centralisés ici pour être modifiés sans
// toucher aux pages.

export const site = {
	name: "Codelsior",
	owner: "Nicolas Sittler",
	url: "https://www.codelsior.fr",
	email: "contact@codelsior.fr",
	availability: "Disponible immédiatement",
	area: "Freelance en Alsace · Remote partout en France",
	// Allégation affichée sur la home et la landing « projet sur mesure ».
	// Elle doit rester justifiable par la comparaison chiffrée de la landing.
	savingsClaim: "tout en gardant votre budget sous contrôle",
	// Nombre de clients éligibles aux prix de lancement.
	launchSlots: 3,
};

// Preuve Bonjour Fun, validée par les associés pour un affichage public.
// Une seule source pour l'accueil et le bloc « Pourquoi moi » des services :
// les chiffres doivent rester identiques partout.
export const proof = {
	sentence:
		"À deux, un développeur et un commercial, nous avons lancé 10 marketplaces : 3 M€ de ventes en ligne, plus de 200 prestataires encaissés via Stripe Connect.",
};

// Agrément Crédit d'Impôt Innovation (CII). Taux, plafond et échéance :
// CGI art. 244 quater B, II-k, à revérifier à chaque loi de finances.
export const cii = {
	period: "2026-2030",
	rate: "20 %",
	cap: "400 000 €",
	deadline: "31 décembre 2027",
	example:
		"Exemple : 20 000 € HT de dépenses éligibles, c'est 4 000 € de crédit d'impôt.",
	officialUrl: "https://entreprendre.service-public.gouv.fr/vosdroits/F35494",
};

// Promo fin d'année SEO/GEO. Passer `active` à false après le 31/12/2026
// pour retirer les liens nav/footer/encarts (la page peut rester en tarif plein).
export const seoGeoPromo = {
	active: true,
	path: "/offre-seo-geo",
	aliasPath: "/promo-fin-annee",
	menuLabel: "SEO/GEO — pack démarrage",
	price: "450 €",
	fullPrice: "900 €",
	deadlineLabel: "31/12/2026",
	deadlineIso: "2026-12-31",
	calEvent: "decouverte",
};

// Prise de RDV : un type d'événement Cal.com par service. Remplacer
// `base` par l'URL du compte Cal.com une fois créé, et garder des slugs
// d'événements identiques à ceux configurés dans Cal.com.
//
// Événements attendus côté Cal.com (le `calEvent` d'un service doit porter
// le même slug) :
//   decouverte        Appel découverte · 30 min
//   decouverte        aussi utilisé par « Contrôle technique de votre site »
//   diagnostic-pme    Automatisation IA · diagnostic, 30 min (à créer
//                     dans Cal.com ; slug historique conservé)
//   projet-sur-mesure Développement sur mesure · 30 min
//   souverainete      Open source et hébergement souverain · 30 min
export const booking = {
	base: "https://cal.com/codelsior",
	defaultEvent: "decouverte",
};

export function bookingUrl(event: string = booking.defaultEvent) {
	return `${booking.base}/${event}`;
}

// Chemin attendu par l'embed Cal.com (data-cal-link), ex. "codelsior/renfort".
export function bookingCalLink(event: string = booking.defaultEvent) {
	return new URL(bookingUrl(event)).pathname.slice(1);
}

// Mesure d'audience Umami auto-hébergée. Le script n'est injecté que si les
// deux valeurs sont renseignées.
export const umami = {
	src: "",
	websiteId: "",
};

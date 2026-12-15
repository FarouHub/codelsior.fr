// Avec `build.format: "file"`, Astro.url.pathname vaut « /services.html »
// pendant le build. Les URLs publiques sont sans extension (nginx sert
// $uri.html) : on retire « .html » et « /index » pour le canonical et le
// menu actif.
export function cleanPath(pathname: string) {
	const path = pathname.replace(/\.html$/, "").replace(/\/index$/, "");
	return path.replace(/\/$/, "") || "/";
}

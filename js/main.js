function loadApp() {
	const app = window.location.hash;

	const title = document.getElementById("app-title");

	//Změna nadpisů
	switch (app) {
		case "#usecka":
			title.textContent = "Rasterizace úsečky";
			break;

		case "#kruznice":
			title.textContent = "Rasterizace kružnice";
			break;

		case "#elipsa":
			title.textContent = "Rasterizace elipsy";
			break;

		case "#bezier":
			title.textContent = "Aproximace Bézierovy křivky";
			break;

		default:
			title.textContent = "Vyberte aplikaci";
			break;
	}

	//Odstranění odkazu na aktuální aplikaci v navigaci
	const links = document.querySelectorAll("nav a");

	for (const link of links) {
		link.hidden = link.getAttribute("href") === app;
	}
}

loadApp();

window.addEventListener("hashchange", loadApp);
const slider = document.getElementById("slider");
const sliderLabel = document.getElementById("slider-label");
const sliderValue = document.getElementById("slider-value");
const gridControl = document.getElementById("grid-control");
const polygonControl = document.getElementById("polygon-control");

let updateApp = null; //odkaz na aktualizační funkci právě spuštěné aplikace

function loadApp() {
	const app = window.location.hash;
	const title = document.getElementById("app-title");

	layer.destroyChildren();
	updateApp = null;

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

	//Rozhodnutí o vykreslení nebo nevykreslení mřížky
	if (app === "#bezier") {
		sliderLabel.textContent = "Velikost kroku:";
		slider.min = 0.1;
		slider.max = 1;
		slider.step = 0.05;
		slider.value = 1;
		//Hodnota posuvníku, jako text vedle
		sliderValue.textContent = slider.value;

		ctx.clearRect(0, 0, ocanvas.width, ocanvas.height);
	} else {
		sliderLabel.textContent = "Rozlišení rastru:";
		slider.min = 10;
		slider.max = 150;
		slider.step = 20;
		slider.value = 10;
		//Hodnota posuvníku, jako text vedle
		sliderValue.textContent = `${slider.value}×${slider.value}`;

		setResolution(Number(slider.value));
	}

	//Rozhodnutí jestli tam bude checkbox na mřížku nebo polygon
	gridControl.hidden = app === "#bezier";
	polygonControl.hidden = app !== "#bezier";

	//Přiřazování odkazu na aktualizační funkci právě spuštěné aplikace do updateApp
	switch (app) {
		case "#usecka":
			updateApp = initLineApp(); //ukládá odkaz na funkci updateLine()
			break;
	}
}

//Reakce na změnu hodnoty posuvníku
slider.addEventListener("input", function () {
	const app = window.location.hash;

	if (app === "#bezier") {
		sliderValue.textContent = slider.value;
	} else {
		sliderValue.textContent = `${slider.value}×${slider.value}`;
		setResolution(Number(slider.value));
	}
	//Aktualizace aplikace
	if (updateApp !== null) {
		updateApp();
	}
});

//Reakce na změnu viditelnosti mřížky
showGrid.addEventListener("change", function () {
    if (window.location.hash === "#bezier") {
        return;
    }

    if (updateApp !== null) {
        updateApp();
    } else {
        drawGrid();
    }
});

loadApp();

window.addEventListener("hashchange", loadApp);
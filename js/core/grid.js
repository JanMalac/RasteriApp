const rcanvas = document.getElementById("raster-canvas");
const ctx = rcanvas.getContext("2d");

//Využití posuvníku
const slider = document.getElementById("res");

//Nastavení rozlišení a velikosti buňky (podle defaultní hodnoty posuvníku)
let res = Number(slider.value);
let cellSize = rcanvas.width / res;

//Funkce pro vykreslení mřížky (svislých a vodorovných čar) do canvasu
function drawGrid() {
	//Při každém zavolání se resetuje grid
	ctx.clearRect(0, 0, rcanvas.width, rcanvas.height);

	//Vykreslení obvodu canvasu
	ctx.strokeRect(0, 0, rcanvas.width, rcanvas.height);

	ctx.beginPath();

	//Index bude začínat na 1, protože obvod už je vykreslený
	for (let i = 1; i < res; i++) {
		//Svislé čáry
		ctx.moveTo(i * cellSize, 0);
		ctx.lineTo(i * cellSize, rcanvas.height);

		//Vodorovné čáry
		ctx.moveTo(0, i * cellSize);
		ctx.lineTo(rcanvas.width, i * cellSize);
	}
	ctx.stroke();
}

drawGrid();

//Aktualizace rozlišení a velikosti buňky při změně hodnoty na posuvníku
slider.addEventListener("input", function () {
	res = Number(slider.value);
	cellSize = rcanvas.width / res;

	drawGrid();
});
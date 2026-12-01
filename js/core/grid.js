const ocanvas = document.getElementById("output-canvas");
const ctx = ocanvas.getContext("2d");

let res;
let cellSize;

//Funkce pro vykreslení mřížky (svislých a vodorovných čar) do canvasu
function drawGrid() {
	//Při každém zavolání se resetuje grid
	ctx.clearRect(0, 0, ocanvas.width, ocanvas.height);

	ctx.beginPath();

	//Index bude začínat na 1, protože obvod už je vykreslený
	for (let i = 1; i < res; i++) {
		//Svislé čáry
		ctx.moveTo(i * cellSize, 0);
		ctx.lineTo(i * cellSize, ocanvas.height);

		//Vodorovné čáry
		ctx.moveTo(0, i * cellSize);
		ctx.lineTo(ocanvas.width, i * cellSize);
	}
	ctx.stroke();
}

//Nastavení rozlišení mřížky
function setResolution(value) {
	res = value;
	cellSize = ocanvas.width / res;

	drawGrid();
}
const ocanvas = document.getElementById("output-canvas");
const ctx = ocanvas.getContext("2d");
const showGrid = document.getElementById("show-grid");

let N;
let WHb;

//Funkce pro vykreslení mřížky (svislých a vodorovných čar) do canvasu
function drawGrid() {
	//Při každém zavolání se resetuje grid
	ctx.clearRect(0, 0, ocanvas.width, ocanvas.height);

	//Kontrola viditelnosti mřížky
	if (!showGrid.checked) {
		return;
	}

	ctx.beginPath();

	//Index bude začínat na 1, protože obvod už je vykreslený
	for (let i = 1; i < N; i++) {
		//Svislé čáry
		ctx.moveTo(i * WHb, 0);
		ctx.lineTo(i * WHb, ocanvas.height);

		//Vodorovné čáry
		ctx.moveTo(0, i * WHb);
		ctx.lineTo(ocanvas.width, i * WHb);
	}
	ctx.stroke();
}

//Nastavení rozlišení mřížky
function setResolution(value) {
	N = value;
	WHb = ocanvas.width / N;

	drawGrid();
}

//Nastavení velikosti a vybarvování buňky
function drawCell(i, j) {
	ctx.save();

	ctx.setTransform(WHb, 0, 0, WHb, 0, 0);
	ctx.fillRect(i, j, 1, 1);

	ctx.restore();
}

//Vybarvení vypočítaných buněk
function drawCells(cells) {
	drawGrid();

	for (const cell of cells) {
		drawCell(cell.i, cell.j);
	}
}

//Převod souřadnic canvasu na celočíselné indexy rastru
function toGrid(a, b) {
	return {
		i: Math.floor(a / WHb),
		j: Math.floor(b / WHb)
	};
}

//Převod indexů buňky na souřadnice jejího středu
function toCanvas(i, j) {
	return {
		x: (i + 0.5) * WHb,
		y: (j + 0.5) * WHb
	};
}
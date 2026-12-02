function initLineApp() {
	//Inicializace koncových bodů
	const A = createPoint(120, 680, "blue", "A");
	const B = createPoint(680, 120, "blue", "B");

	//Propojení bodů úsečkou
	const line = new Konva.Line({
		points: [A.x(), A.y(), B.x(), B.y()],
		stroke: "red",
		strokeWidth: 2
	});

	layer.add(line);
	line.moveToBottom();

	const showVector = document.getElementById("show-vector");

	line.visible(showVector.checked);

	showVector.onchange = function () {
		line.visible(showVector.checked);
	};

	function updateLine() {
		//Aktualizace vektorové úsečky
		line.points([A.x(), A.y(), B.x(), B.y()]);

		//Převod souřadnic koncových bodů na indexy buněk
		const start = toGrid(A.x(), A.y());
		const end = toGrid(B.x(), B.y());

		//Výpočet buněk Bresenhamem
		const cells = bresenhamLine(start.i, start.j, end.i, end.j);

		//Vykreslení
		drawCells(cells);
	}

	//Reakce úsečky na pohyb koncových bodů
	A.on("dragmove", updateLine);
	B.on("dragmove", updateLine);

	updateLine();
	return updateLine;
}
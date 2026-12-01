function initLineApp() {
	//Inicializace koncových bodů
	const A = createPoint(100, 700, "blue", "A");
	const B = createPoint(700, 100, "blue", "B");

	//Propojení bodů úsečkou
	const line = new Konva.Line({
		points: [A.x(), A.y(), B.x(), B.y()],
		stroke: "red",
		strokeWidth: 2
	});

	layer.add(line);
	line.moveToBottom();

	//Aktualizace souřadnic úsečky
	function updateLine() {
		line.points([A.x(), A.y(), B.x(), B.y()]);
	}

	//Reakce úsečky na pohyb koncových bodů
	A.on("dragmove", updateLine);
	B.on("dragmove", updateLine);
}
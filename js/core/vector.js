//Vytvoření grafické vrstvy pomocí Konva
const stage = new Konva.Stage({
	container: "input-canvas",
	width: 800,
	height: 800
});

const layer = new Konva.Layer();

stage.add(layer);

//Vytvoření pohyblivého bodu
function createPoint(x, y, color = "red", label = "") {
	const point = new Konva.Circle({
		x: x,
		y: y,
		radius: 5,
		fill: color,
		draggable: true,
		//Omezení pohybu bodů na plátno
		dragBoundFunc: function (pos) {
			const r = this.radius();

			return {
				x: Math.max(r, Math.min(pos.x, stage.width() - r)),
				y: Math.max(r, Math.min(pos.y, stage.height() - r))
			};
		}
	});

	layer.add(point);

	//Popis bodu
	const text = new Konva.Text({
		x: x + 10,
		y: y - 20,
		text: label,
		fontSize: 20,
		fill: color,
		listening: false
	});

	layer.add(text);

	//Aktualizace polohy textu při pohybu bodu
	point.on("dragmove", function () {
		let tx = point.x() + 10;
		let ty = point.y() - 20;

		//Kontroly okrajů plátna
		if (tx + text.width() > stage.width()) {
			tx = point.x() - text.width() - 10;
		}
		if (ty < 0) {
			ty = point.y() + 10;
		}

		//Nastavení nové polohy označení
		text.position({
			x: tx,
			y: ty
		});
	});
	return point;
}
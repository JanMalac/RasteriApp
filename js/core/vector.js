//Vytvoření grafické vrstvy pomocí Konva
const stage = new Konva.Stage({
	container: "input-canvas",
	width: 800,
	height: 800
});

const layer = new Konva.Layer();

stage.add(layer);

//Vytvoření pohyblivého bodu
function createPoint(x, y, color = "red") {
	const point = new Konva.Circle({
		x: x,
		y: y,
		radius: 6,
		fill: color,
		draggable: true
	});

	layer.add(point);

	return point;
}
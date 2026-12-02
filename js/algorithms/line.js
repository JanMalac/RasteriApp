//Bresenhamův algoritmus pro rasterizaci úsečky
function bresenhamLine(x0, y0, xn, yn) {
	//Dynamické pole buněk
	const cells = [];

	//Absolutní hodnoty souřadnicových rozílů
	const dx = Math.abs(xn - x0);
	const dy = Math.abs(yn - y0);

	//Určení směru postupu po osách
	const sx = Math.sign(xn - x0);
	const sy = Math.sign(yn - y0);

	//Inicializace aktuálních souřadnicových
	let x = x0;
	let y = y0;

	//Uložení počáteční buňky
	cells.push({ i: x, j: y });

	if (dx >= dy) {		//Řídicí osa x
		//Inicializace konstant
		const k1 = 2 * dy;
		const k2 = 2 * (dy - dx);

		//Inicializace rozhodovacího parametru
		let p = 2 * dy - dx;

		//Postup od poč. ke konc. bodu
		while (x !== xn) {
			x += sx;

			//Rozhodnutí o změně souřadnice y
			if (p > 0) {
				y += sy;
				p += k2;
			} else {
				p += k1;
			}

			//Uložení vybrané buňky
			cells.push({ i: x, j: y });
		}
	} else {	//Řídicí osa y
		const k1 = 2 * dx;
		const k2 = 2 * (dx - dy);

		let p = 2 * dx - dy;

		while (y !== yn) {
			y += sy;

			if (p > 0) {
				x += sx;
				p += k2;
			} else {
				p += k1;
			}

			cells.push({ i: x, j: y });
		}
	}

	return cells;
}
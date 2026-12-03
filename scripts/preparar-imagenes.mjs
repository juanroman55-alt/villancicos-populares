// Prepara las imágenes de la portada a partir de los originales, que no se tocan:
// - Logos: logos/ateneo.(svg|png) y logos/bodeguilla.(svg|png) → src/assets/logos/
// - Carteles: zambomba1 y zambomba2 (.jpeg, .jpg, .png o .webp, en la carpeta del proyecto) → src/assets/carteles/
// Se ejecuta solo antes de `npm run dev` y `npm run build`.
// Si falta un logo, la app muestra el hueco con su nombre; si falta un cartel, no se muestra.
import { existsSync, mkdirSync, rmSync, copyFileSync } from "node:fs";
import sharp from "sharp";

function limpiar(carpeta) {
  rmSync(carpeta, { recursive: true, force: true });
  mkdirSync(carpeta, { recursive: true });
}

function buscar(base, extensiones) {
  return extensiones.map((ext) => `${base}.${ext}`).find((ruta) => existsSync(ruta));
}

// Logos: se muestran a 96 px de alto; se guardan al triple para que se vean nítidos.
limpiar("src/assets/logos");
for (const nombre of ["ateneo", "bodeguilla"]) {
  const origen = buscar(`logos/${nombre}`, ["svg", "png"]);
  if (!origen) {
    console.log(`Logo ${nombre}: no está en logos/; se mostrará el hueco con su nombre.`);
  } else if (origen.endsWith(".svg")) {
    copyFileSync(origen, `src/assets/logos/${nombre}.svg`);
    console.log(`Logo ${nombre}: SVG copiado.`);
  } else {
    await sharp(origen).resize({ height: 288, withoutEnlargement: true }).webp({ quality: 85 }).toFile(`src/assets/logos/${nombre}.webp`);
    console.log(`Logo ${nombre}: reducido.`);
  }
}

// Carteles: una copia pequeña para la portada (unos 150 px de ancho en pantalla, guardada a 450)
// y otra grande para verlos ampliados a pantalla completa.
limpiar("src/assets/carteles");
for (const nombre of ["zambomba1", "zambomba2"]) {
  const origen = buscar(nombre, ["jpeg", "jpg", "png", "webp"]);
  if (!origen) {
    console.log(`Cartel ${nombre}: no está en la carpeta del proyecto; no se mostrará.`);
    continue;
  }
  await sharp(origen).rotate().resize({ width: 450, withoutEnlargement: true }).webp({ quality: 80 }).toFile(`src/assets/carteles/${nombre}.webp`);
  await sharp(origen).rotate().resize({ width: 1080, withoutEnlargement: true }).webp({ quality: 78 }).toFile(`src/assets/carteles/${nombre}-grande.webp`);
  console.log(`Cartel ${nombre}: reducido.`);
}

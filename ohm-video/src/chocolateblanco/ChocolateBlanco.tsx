import narracion from "../../guion/chocolateblanco/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cierre,
  Gancho,
  Partes,
  Perros,
  Recetas,
  T,
} from "./Escenas";

export const DURACION_CHOCOLATEBLANCO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ChocolateBlanco: React.FC = () => (
  <Short
    carpeta="chocolateblanco"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.llamamos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.llamamos, hasta: T.grano, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Partes", desde: T.grano, hasta: T.negro, render: (t0) => <Partes t0={t0} /> },
      { nombre: "Recetas", desde: T.negro, hasta: T.yp, render: (t0) => <Recetas t0={t0} /> },
      { nombre: "Perros", desde: T.yp, hasta: T.eso, render: (t0) => <Perros t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Pasta y manteca", T.pasta, T.negro, C.orange],
      ["Teobromina", T.teobromina, T.eso, C.red],
    ]}
    tics={[0.6, T.cacao, T.solo, T.teobromina]}
  />
);

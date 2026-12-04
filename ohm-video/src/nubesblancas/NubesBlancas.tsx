import narracion from "../../guion/nubesblancas/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Blanco,
  Bucle,
  Cierre,
  Gancho,
  Gotas,
  Gris,
  Peso,
  T,
} from "./Escenas";

export const DURACION_NUBESBLANCAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const NubesBlancas: React.FC = () => (
  <Short
    carpeta="nubesblancas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cielo, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.cielo, hasta: T.hechas, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Gotas", desde: T.hechas, hasta: T.todos, render: (t0) => <Gotas t0={t0} /> },
      { nombre: "Blanco", desde: T.todos, hasta: T.gruesa, render: (t0) => <Blanco t0={t0} /> },
      { nombre: "Gris", desde: T.gruesa, hasta: T.yp, render: (t0) => <Gris t0={t0} /> },
      { nombre: "Peso", desde: T.yp, hasta: T.eso, render: (t0) => <Peso t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["blancas o grises", T.cielo, T.hechas, C.cyan],
      ["gotas grandes", T.hechas, T.todos, C.cyan],
      ["todos los colores", T.todos, T.gruesa, C.yellow],
      ["sombra gris", T.gruesa, T.yp, C.grey],
      ["500 toneladas", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.llover, T.dispersan, T.juntos, T.sombra, T.quinientas]}
  />
);

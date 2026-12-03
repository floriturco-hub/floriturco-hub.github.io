import narracion from "../../guion/chocolateperro/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Acumula,
  Bucle,
  Cierre,
  Gancho,
  Gatos,
  Teobromina,
  T,
} from "./Escenas";

export const DURACION_CHOCOLATEPERRO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ChocolatePerro: React.FC = () => (
  <Short
    carpeta="chocolateperro"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.perro, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.perro, hasta: T.teobromina, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Teobromina", desde: T.teobromina, hasta: T.acumula, render: (t0) => <Teobromina t0={t0} /> },
      { nombre: "Acumula", desde: T.acumula, hasta: T.yp, render: (t0) => <Acumula t0={t0} /> },
      { nombre: "Gatos", desde: T.yp, hasta: T.eso, render: (t0) => <Gatos t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Teobromina", T.teobromina, T.acumula, C.cyan],
      ["Sin receptor dulce", T.dulce, T.eso, C.purple],
    ]}
    tics={[0.6, T.negro, T.receptor]}
  />
);

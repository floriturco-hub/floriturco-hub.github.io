import narracion from "../../guion/riotinto/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Acido,
  Bucle,
  Cierre,
  Gancho,
  Nasa,
  Natural,
  Vida,
  T,
} from "./Escenas";

export const DURACION_RIOTINTO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const RioTinto: React.FC = () => (
  <Short
    carpeta="riotinto"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.huelva, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.huelva, hasta: T.tinto, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Acido", desde: T.tinto, hasta: T.mina, render: (t0) => <Acido t0={t0} /> },
      { nombre: "Natural", desde: T.mina, hasta: T.vida, render: (t0) => <Natural t0={t0} /> },
      { nombre: "Vida", desde: T.vida, hasta: T.yn, render: (t0) => <Vida t0={t0} /> },
      { nombre: "Nasa", desde: T.yn, hasta: T.eso, render: (t0) => <Nasa t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Ácido y con hierro disuelto", T.limon, T.mina, C.yellow],
      ["Microbios que comen hierro", T.comen, T.yn, C.cyan],
    ]}
    tics={[0.6, T.hierro, T.marte2]}
  />
);

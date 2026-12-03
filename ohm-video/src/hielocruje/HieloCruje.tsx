import narracion from "../../guion/hielocruje/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Burbujas,
  Cierre,
  Gancho,
  Lago,
  Tension,
  T,
} from "./Escenas";

export const DURACION_HIELOCRUJE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const HieloCruje: React.FC = () => (
  <Short
    carpeta="hielocruje"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cubo, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.cubo, hasta: T.dieciocho, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Tension", desde: T.dieciocho, hasta: T.burbujas, render: (t0) => <Tension t0={t0} /> },
      { nombre: "Burbujas", desde: T.burbujas, hasta: T.yp, render: (t0) => <Burbujas t0={t0} /> },
      { nombre: "Lago", desde: T.yp, hasta: T.eso, render: (t0) => <Lago t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Choque térmico", T.superficie, T.burbujas, C.cyan],
      ["Lagos láser", T.agrieta, T.eso, C.purple],
    ]}
    tics={[0.6, T.chasquido, T.agrieta]}
  />
);

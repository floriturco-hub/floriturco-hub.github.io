import narracion from "../../guion/veleroviento/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Defrente,
  E1Comounala,
  E2Laquilla,
  E3Zigzag,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_VELEROVIENTO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const VeleroViento: React.FC = () => (
  <Short
    carpeta="veleroviento"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.imposible, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Defrente", desde: T.imposible, hasta: T.sabana, render: (t0) => <E0Defrente t0={t0} /> },
      { nombre: "E1Comounala", desde: T.sabana, hasta: T.fuerza, render: (t0) => <E1Comounala t0={t0} /> },
      { nombre: "E2Laquilla", desde: T.fuerza, hasta: T.yp, render: (t0) => <E2Laquilla t0={t0} /> },
      { nombre: "E3Zigzag", desde: T.yp, hasta: T.eso, render: (t0) => <E3Zigzag t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["de frente", T.imposible, T.sabana, C.purpleLight],
      ["como un ala", T.sabana, T.fuerza, C.yellow],
      ["la quilla", T.fuerza, T.yp, C.cyan],
      ["zigzag", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.frente, T.presion, T.delante, T.diagonal]}
  />
);

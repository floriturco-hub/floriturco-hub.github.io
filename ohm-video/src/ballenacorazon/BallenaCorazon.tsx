import narracion from "../../guion/ballenacorazon/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Elmasgrand,
  E1180kilos,
  E2Doslatidos,
  E3Unmito,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_BALLENACORAZON_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const BallenaCorazon: React.FC = () => (
  <Short
    carpeta="ballenacorazon"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.ballena, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Elmasgrand", desde: T.ballena, hasta: T.catorce, render: (t0) => <E0Elmasgrand t0={t0} /> },
      { nombre: "E1180kilos", desde: T.catorce, hasta: T.sumergirse, render: (t0) => <E1180kilos t0={t0} /> },
      { nombre: "E2Doslatidos", desde: T.sumergirse, hasta: T.yp, render: (t0) => <E2Doslatidos t0={t0} /> },
      { nombre: "E3Unmito", desde: T.yp, hasta: T.eso, render: (t0) => <E3Unmito t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["el más grande", T.ballena, T.catorce, C.purpleLight],
      ["180 kilos", T.catorce, T.sumergirse, C.yellow],
      ["dos latidos", T.sumergirse, T.yp, C.cyan],
      ["un mito", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.enorme, T.metro, T.kilometros, T.nino]}
  />
);

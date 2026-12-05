import narracion from "../../guion/ojohuracan/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Cieloazul,
  E1Unremolino,
  E2Lapared,
  E3Elotrolado,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_OJOHURACAN_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const OjoHuracan: React.FC = () => (
  <Short
    carpeta="ojohuracan"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.doscientos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Cieloazul", desde: T.doscientos, hasta: T.remolino, render: (t0) => <E0Cieloazul t0={t0} /> },
      { nombre: "E1Unremolino", desde: T.remolino, hasta: T.pared, render: (t0) => <E1Unremolino t0={t0} /> },
      { nombre: "E2Lapared", desde: T.pared, hasta: T.yp, render: (t0) => <E2Lapared t0={t0} /> },
      { nombre: "E3Elotrolado", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elotrolado t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["cielo azul", T.doscientos, T.remolino, C.purpleLight],
      ["un remolino", T.remolino, T.pared, C.yellow],
      ["la pared", T.pared, T.yp, C.cyan],
      ["el otro lado", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.azul, T.fuera, T.despeja, T.contraria]}
  />
);

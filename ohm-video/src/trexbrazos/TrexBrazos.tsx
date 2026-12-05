import narracion from "../../guion/trexbrazos/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Bracitos,
  E1Fuertesper,
  E2Paraque,
  E3Comerengru,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_TREXBRAZOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TrexBrazos: React.FC = () => (
  <Short
    carpeta="trexbrazos"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.doce, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Bracitos", desde: T.doce, hasta: T.metro, render: (t0) => <E0Bracitos t0={t0} /> },
      { nombre: "E1Fuertesper", desde: T.metro, hasta: T.sujetar, render: (t0) => <E1Fuertesper t0={t0} /> },
      { nombre: "E2Paraque", desde: T.sujetar, hasta: T.yp, render: (t0) => <E2Paraque t0={t0} /> },
      { nombre: "E3Comerengru", desde: T.yp, hasta: T.eso, render: (t0) => <E3Comerengru t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["bracitos", T.doce, T.metro, C.purpleLight],
      ["fuertes pero cortos", T.metro, T.sujetar, C.yellow],
      ["¿para qué?", T.sujetar, T.yp, C.cyan],
      ["comer en grupo", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.boca, T.doscientos, T.toneladas, T.arrancados]}
  />
);

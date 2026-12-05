import narracion from "../../guion/adnlargo/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Unnucleodi,
  E1Dosmetros,
  E2Bienguarda,
  E3Alsol,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_ADNLARGO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AdnLargo: React.FC = () => (
  <Short
    carpeta="adnlargo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.instrucciones, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Unnucleodi", desde: T.instrucciones, hasta: T.metros, render: (t0) => <E0Unnucleodi t0={t0} /> },
      { nombre: "E1Dosmetros", desde: T.metros, hasta: T.enredarse, render: (t0) => <E1Dosmetros t0={t0} /> },
      { nombre: "E2Bienguarda", desde: T.enredarse, hasta: T.yp, render: (t0) => <E2Bienguarda t0={t0} /> },
      { nombre: "E3Alsol", desde: T.yp, hasta: T.eso, render: (t0) => <E3Alsol t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["un núcleo diminuto", T.instrucciones, T.metros, C.purpleLight],
      ["dos metros", T.metros, T.enredarse, C.yellow],
      ["bien guardado", T.enredarse, T.yp, C.cyan],
      ["al Sol", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.arena, T.ovillo, T.billones, T.cincuenta]}
  />
);

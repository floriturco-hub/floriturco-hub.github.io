import narracion from "../../guion/tenedorescandalo/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Casipecado,
  E1Laboda,
  E2Horror,
  E3Castigodiv,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_TENEDORESCANDALO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TenedorEscandalo: React.FC = () => (
  <Short
    carpeta="tenedorescandalo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.mil, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Casipecado", desde: T.mil, hasta: T.princesa, render: (t0) => <E0Casipecado t0={t0} /> },
      { nombre: "E1Laboda", desde: T.princesa, hasta: T.manos, render: (t0) => <E1Laboda t0={t0} /> },
      { nombre: "E2Horror", desde: T.manos, hasta: T.yp, render: (t0) => <E2Horror t0={t0} /> },
      { nombre: "E3Castigodiv", desde: T.yp, hasta: T.eso, render: (t0) => <E3Castigodiv t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["casi pecado", T.mil, T.princesa, C.purpleLight],
      ["la boda", T.princesa, T.manos, C.yellow],
      ["horror", T.manos, T.yp, C.cyan],
      ["castigo divino", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.pecaminoso, T.oro, T.dedos, T.siglos]}
  />
);

import narracion from "../../guion/tiburongota/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Unasolagot,
  E1Olfatofino,
  E2Elolorviaj,
  E3Cientosdem,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_TIBURONGOTA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TiburonGota: React.FC = () => (
  <Short
    carpeta="tiburongota"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.detecta, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Unasolagot", desde: T.detecta, hasta: T.olfato, render: (t0) => <E0Unasolagot t0={t0} /> },
      { nombre: "E1Olfatofino", desde: T.olfato, hasta: T.teletransporta, render: (t0) => <E1Olfatofino t0={t0} /> },
      { nombre: "E2Elolorviaj", desde: T.teletransporta, hasta: T.yp, render: (t0) => <E2Elolorviaj t0={t0} /> },
      { nombre: "E3Cientosdem", desde: T.yp, hasta: T.eso, render: (t0) => <E3Cientosdem t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["una sola gota", T.detecta, T.olfato, C.purpleLight],
      ["olfato fino", T.olfato, T.teletransporta, C.yellow],
      ["el olor viaja", T.teletransporta, T.yp, C.cyan],
      ["cientos de metros", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.kilometros, T.piscina, T.desaparece, T.segundos]}
  />
);

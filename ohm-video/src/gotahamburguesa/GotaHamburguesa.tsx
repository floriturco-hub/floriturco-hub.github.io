import narracion from "../../guion/gotahamburguesa/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Puntaarrib,
  E1Unaesfera,
  E2Pandehambu,
  E3Paracaidas,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_GOTAHAMBURGUESA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const GotaHamburguesa: React.FC = () => (
  <Short
    carpeta="gotahamburguesa"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.emojis, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Puntaarrib", desde: T.emojis, hasta: T.pequena, render: (t0) => <E0Puntaarrib t0={t0} /> },
      { nombre: "E1Unaesfera", desde: T.pequena, hasta: T.aplasta, render: (t0) => <E1Unaesfera t0={t0} /> },
      { nombre: "E2Pandehambu", desde: T.aplasta, hasta: T.yp, render: (t0) => <E2Pandehambu t0={t0} /> },
      { nombre: "E3Paracaidas", desde: T.yp, hasta: T.eso, render: (t0) => <E3Paracaidas t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["punta arriba", T.emojis, T.pequena, C.purpleLight],
      ["una esfera", T.pequena, T.aplasta, C.yellow],
      ["pan de hamburguesa", T.aplasta, T.yp, C.cyan],
      ["paracaídas", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.punta, T.esfera, T.grifo, T.rompe]}
  />
);

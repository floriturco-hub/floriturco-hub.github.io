import narracion from "../../guion/penicilinamoho/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Vacaciones,
  E1Elmoho,
  E2Antibiotic,
  E3Reciclada,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PENICILINAMOHO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PenicilinaMoho: React.FC = () => (
  <Short
    carpeta="penicilinamoho"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.vacaciones, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Vacaciones", desde: T.vacaciones, hasta: T.fleming, render: (t0) => <E0Vacaciones t0={t0} /> },
      { nombre: "E1Elmoho", desde: T.fleming, hasta: T.penicillium, render: (t0) => <E1Elmoho t0={t0} /> },
      { nombre: "E2Antibiotic", desde: T.penicillium, hasta: T.yp, render: (t0) => <E2Antibiotic t0={t0} /> },
      { nombre: "E3Reciclada", desde: T.yp, hasta: T.eso, render: (t0) => <E3Reciclada t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["vacaciones", T.vacaciones, T.fleming, C.purpleLight],
      ["el moho", T.fleming, T.penicillium, C.yellow],
      ["antibiótico", T.penicillium, T.yp, C.cyan],
      ["reciclada", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.desastre, T.muerto, T.soldados, T.reutilizarla]}
  />
);

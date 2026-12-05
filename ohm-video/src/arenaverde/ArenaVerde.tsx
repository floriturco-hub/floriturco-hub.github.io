import narracion from "../../guion/arenaverde/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Verdeoliva,
  E1Olivino,
  E2Elmarsepar,
  E3Sedesgasta,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_ARENAVERDE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ArenaVerde: React.FC = () => (
  <Short
    carpeta="arenaverde"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.hawai, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Verdeoliva", desde: T.hawai, hasta: T.papakolea, render: (t0) => <E0Verdeoliva t0={t0} /> },
      { nombre: "E1Olivino", desde: T.papakolea, hasta: T.olas, render: (t0) => <E1Olivino t0={t0} /> },
      { nombre: "E2Elmarsepar", desde: T.olas, hasta: T.yp, render: (t0) => <E2Elmarsepar t0={t0} /> },
      { nombre: "E3Sedesgasta", desde: T.yp, hasta: T.eso, render: (t0) => <E3Sedesgasta t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["verde oliva", T.hawai, T.papakolea, C.purpleLight],
      ["olivino", T.papakolea, T.olas, C.yellow],
      ["el mar separa", T.olas, T.yp, C.cyan],
      ["se desgasta", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.oliva, T.olivino, T.peridoto, T.milenios]}
  />
);

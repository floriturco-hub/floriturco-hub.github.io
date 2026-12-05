import narracion from "../../guion/tornadonace/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Enminutos,
  E1Unrodillo,
  E2Seponedepi,
  E3Choquedeai,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_TORNADONACE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TornadoNace: React.FC = () => (
  <Short
    carpeta="tornadonace"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.trescientos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Enminutos", desde: T.trescientos, hasta: T.supercelulas, render: (t0) => <E0Enminutos t0={t0} /> },
      { nombre: "E1Unrodillo", desde: T.supercelulas, hasta: T.caliente, render: (t0) => <E1Unrodillo t0={t0} /> },
      { nombre: "E2Seponedepi", desde: T.caliente, hasta: T.yp, render: (t0) => <E2Seponedepi t0={t0} /> },
      { nombre: "E3Choquedeai", desde: T.yp, hasta: T.eso, render: (t0) => <E3Choquedeai t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["en minutos", T.trescientos, T.supercelulas, C.purpleLight],
      ["un rodillo", T.supercelulas, T.caliente, C.yellow],
      ["se pone de pie", T.caliente, T.yp, C.cyan],
      ["choque de aires", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.minutos, T.rodillo, T.patinadora, T.golfo]}
  />
);

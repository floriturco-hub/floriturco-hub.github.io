import narracion from "../../guion/termometromercurio/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Unhiloplat,
  E1Metalliqui,
  E2Ladecima,
  E3Eltruco,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_TERMOMETROMERCURIO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TermometroMercurio: React.FC = () => (
  <Short
    carpeta="termometromercurio"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.hilo, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Unhiloplat", desde: T.hilo, hasta: T.metal, render: (t0) => <E0Unhiloplat t0={t0} /> },
      { nombre: "E1Metalliqui", desde: T.metal, hasta: T.decima, render: (t0) => <E1Metalliqui t0={t0} /> },
      { nombre: "E2Ladecima", desde: T.decima, hasta: T.yp, render: (t0) => <E2Ladecima t0={t0} /> },
      { nombre: "E3Eltruco", desde: T.yp, hasta: T.eso, render: (t0) => <E3Eltruco t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["un hilo plateado", T.hilo, T.metal, C.purpleLight],
      ["metal líquido", T.metal, T.decima, C.yellow],
      ["la décima", T.decima, T.yp, C.cyan],
      ["el truco", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.vidrio, T.delgado, T.toxicos, T.solo]}
  />
);

import narracion from "../../guion/apolocomputadora/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Cuatrokilo,
  E1Tucelular,
  E2Alarmas,
  E3Memoriatej,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_APOLOCOMPUTADORA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ApoloComputadora: React.FC = () => (
  <Short
    carpeta="apolocomputadora"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.apolo, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Cuatrokilo", desde: T.apolo, hasta: T.celular, render: (t0) => <E0Cuatrokilo t0={t0} /> },
      { nombre: "E1Tucelular", desde: T.celular, hasta: T.hamilton, render: (t0) => <E1Tucelular t0={t0} /> },
      { nombre: "E2Alarmas", desde: T.hamilton, hasta: T.yp, render: (t0) => <E2Alarmas t0={t0} /> },
      { nombre: "E3Memoriatej", desde: T.yp, hasta: T.eso, render: (t0) => <E3Memoriatej t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["cuatro kilobytes", T.apolo, T.celular, C.purpleLight],
      ["tu celular", T.celular, T.hamilton, C.yellow],
      ["alarmas", T.hamilton, T.yp, C.cyan],
      ["memoria tejida", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.kilobytes, T.cuidado, T.descarto, T.costureras]}
  />
);

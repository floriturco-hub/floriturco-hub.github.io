import narracion from "../../guion/ovejalana/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Lanasinfin,
  E1Lamuda,
  E2Demasiadal,
  E3Elrecord,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_OVEJALANA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const OvejaLana: React.FC = () => (
  <Short
    carpeta="ovejalana"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.salvajes, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Lanasinfin", desde: T.salvajes, hasta: T.primavera, render: (t0) => <E0Lanasinfin t0={t0} /> },
      { nombre: "E1Lamuda", desde: T.primavera, hasta: T.acumula, render: (t0) => <E1Lamuda t0={t0} /> },
      { nombre: "E2Demasiadal", desde: T.acumula, hasta: T.yp, render: (t0) => <E2Demasiadal t0={t0} /> },
      { nombre: "E3Elrecord", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elrecord t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["lana sin fin", T.salvajes, T.primavera, C.purpleLight],
      ["la muda", T.primavera, T.acumula, C.yellow],
      ["demasiada lana", T.acumula, T.yp, C.cyan],
      ["el récord", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.crecer, T.muda, T.unas, T.treinta]}
  />
);

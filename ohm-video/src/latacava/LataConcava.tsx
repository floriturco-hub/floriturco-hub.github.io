import narracion from "../../guion/latacava/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Apilar,
  Bucle,
  Cierre,
  Cupula,
  Gancho,
  Pared,
  Presion,
  T,
} from "./Escenas";

export const DURACION_LATA_CONCAVA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LataConcava: React.FC = () => (
  <Short
    carpeta="latacava"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.vuelta, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.vuelta, hasta: T.cerrada, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Presion", desde: T.cerrada, hasta: T.cupula, render: (t0) => <Presion t0={t0} /> },
      { nombre: "Cupula", desde: T.cupula, hasta: T.aro, render: (t0) => <Cupula t0={t0} /> },
      { nombre: "Apilar", desde: T.aro, hasta: T.pared2, render: (t0) => <Apilar t0={t0} /> },
      { nombre: "Pared", desde: T.pared2, hasta: T.eso, render: (t0) => <Pared t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["2–3× la presión del aire", T.presion, T.cupula, C.yellow],
      ["Pared fina como papel", T.papel, T.eso, C.cyan],
    ]}
    tics={[0.6, T.abombaria, T.apilar]}
  />
);

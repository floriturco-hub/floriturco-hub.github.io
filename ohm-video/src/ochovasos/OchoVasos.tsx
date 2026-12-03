import narracion from "../../guion/ochovasos/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cierre,
  Cifra,
  Comida,
  Gancho,
  Sed,
  T,
} from "./Escenas";

export const DURACION_OCHOVASOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const OchoVasos: React.FC = () => (
  <Short
    carpeta="ochovasos"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.dicho, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.dicho, hasta: T.estudio, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Comida", desde: T.estudio, hasta: T.ademas, render: (t0) => <Comida t0={t0} /> },
      { nombre: "Sed", desde: T.ademas, hasta: T.yp, render: (t0) => <Sed t0={t0} /> },
      { nombre: "Cifra", desde: T.yp, hasta: T.eso, render: (t0) => <Cifra t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Agua en la comida", T.comida, T.ademas, C.cyan],
      ["La sed", T.ademas, T.yp, C.orange],
    ]}
    tics={[0.6, T.comida, T.venia]}
  />
);

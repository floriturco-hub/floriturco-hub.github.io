import narracion from "../../guion/riohierve/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Ciclo,
  Cierre,
  Gancho,
  Medida,
  SinVolcan,
  T,
} from "./Escenas";

export const DURACION_RIOHIERVE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const RioHierve: React.FC = () => (
  <Short
    carpeta="riohierve"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.selva, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.selva, hasta: T.llama, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Medida", desde: T.llama, hasta: T.raro, render: (t0) => <Medida t0={t0} /> },
      { nombre: "SinVolcan", desde: T.raro, hasta: T.yp, render: (t0) => <SinVolcan t0={t0} /> },
      { nombre: "Ciclo", desde: T.yp, hasta: T.eso, render: (t0) => <Ciclo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Más de 90 grados", T.noventa, T.raro, C.red],
      ["Agua de lluvia calentada por la Tierra", T.calienta, T.eso, C.yellow],
    ]}
    tics={[0.6, T.noventa, T.subir]}
  />
);

import narracion from "../../guion/saturnoflota/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Anillos,
  Bucle,
  Cierre,
  Denso,
  Gancho,
  Litro,
  T,
} from "./Escenas";

export const DURACION_SATURNOFLOTA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SaturnoFlota: React.FC = () => (
  <Short
    carpeta="saturnoflota"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.es, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.es, hasta: T.denso, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Denso", desde: T.denso, hasta: T.enorme, render: (t0) => <Denso t0={t0} /> },
      { nombre: "Litro", desde: T.enorme, hasta: T.yp, render: (t0) => <Litro t0={t0} /> },
      { nombre: "Anillos", desde: T.yp, hasta: T.eso, render: (t0) => <Anillos t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Menos denso que el agua", T.denso, T.enorme, C.cyan],
      ["Lluvia de anillos", T.cayendo, T.eso, C.yellow],
    ]}
    tics={[0.6, T.ancho, T.banera, T.cayendo]}
  />
);

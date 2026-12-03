import narracion from "../../guion/fuerzahisterica/narracion.json";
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
  Freno,
  Gancho,
  Lado,
  Proteger,
  T,
} from "./Escenas";

export const DURACION_FUERZAHISTERICA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const FuerzaHisterica: React.FC = () => (
  <Short
    carpeta="fuerzahisterica"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.ochenta, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.ochenta, hasta: T.histerica, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Freno", desde: T.histerica, hasta: T.lado, render: (t0) => <Freno t0={t0} /> },
      { nombre: "Lado", desde: T.lado, hasta: T.yp, render: (t0) => <Lado t0={t0} /> },
      { nombre: "Proteger", desde: T.yp, hasta: T.eso, render: (t0) => <Proteger t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Adrenalina", T.emergencia, T.lado, C.orange],
      ["Peso repartido", T.lado, T.yp, C.yellow],
    ]}
    tics={[0.6, T.adrenalina, T.tendones]}
  />
);

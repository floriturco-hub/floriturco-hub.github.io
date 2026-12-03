import narracion from "../../guion/amsterdamcasas/narracion.json";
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
  Estrecha,
  Gancho,
  Impuestos,
  Pilotes,
  Polea,
  T,
} from "./Escenas";

export const DURACION_AMSTERDAMCASAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AmsterdamCasas: React.FC = () => (
  <Short
    carpeta="amsterdamcasas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.amsterdam, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.amsterdam, hasta: T.proposito, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Polea", desde: T.proposito, hasta: T.impuestos, render: (t0) => <Polea t0={t0} /> },
      { nombre: "Impuestos", desde: T.impuestos, hasta: T.otras, render: (t0) => <Impuestos t0={t0} /> },
      { nombre: "Pilotes", desde: T.otras, hasta: T.yp, render: (t0) => <Pilotes t0={t0} /> },
      { nombre: "Estrecha", desde: T.yp, hasta: T.eso, render: (t0) => <Estrecha t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Inclinadas a propósito", T.proposito, T.impuestos, C.yellow],
      ["Impuestos según el ancho", T.impuestos, T.otras, C.cyan],
    ]}
    tics={[0.6, T.choca, T.metro]}
  />
);

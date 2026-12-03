import narracion from "../../guion/anosinverano/narracion.json";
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
  Frio,
  Gancho,
  Monstruo,
  Tambora,
  T,
} from "./Escenas";

export const DURACION_ANOSINVERANO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AnoSinVerano: React.FC = () => (
  <Short
    carpeta="anosinverano"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.ochocientos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.ochocientos, hasta: T.indonesia, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Tambora", desde: T.indonesia, hasta: T.reflejaron, render: (t0) => <Tambora t0={t0} /> },
      { nombre: "Frio", desde: T.reflejaron, hasta: T.yp, render: (t0) => <Frio t0={t0} /> },
      { nombre: "Monstruo", desde: T.yp, hasta: T.eso, render: (t0) => <Monstruo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Tambora, 1815", T.tambora, T.reflejaron, C.orange],
      ["Frankenstein", T.mary, T.eso, C.purple],
    ]}
    tics={[0.6, T.tambora, T.cosechas, T.frankenstein]}
  />
);

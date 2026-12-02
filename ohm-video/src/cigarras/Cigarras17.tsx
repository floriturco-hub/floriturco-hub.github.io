import narracion from "../../guion/cigarras/narracion.json";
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
  Estrategia,
  Gancho,
  Primos,
  Salen,
  Subsuelo,
  T,
} from "./Escenas";

export const DURACION_CIGARRAS_17_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Cigarras17: React.FC = () => (
  <Short
    carpeta="cigarras"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.estados, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.estados, hasta: T.periodicas, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Subsuelo", desde: T.periodicas, hasta: T.juntas, render: (t0) => <Subsuelo t0={t0} /> },
      { nombre: "Salen", desde: T.juntas, hasta: T.estrategia, render: (t0) => <Salen t0={t0} /> },
      { nombre: "Estrategia", desde: T.estrategia, hasta: T.truco2, render: (t0) => <Estrategia t0={t0} /> },
      { nombre: "Primos", desde: T.truco2, hasta: T.eso, render: (t0) => <Primos t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Tantas que no se las pueden comer", T.pajaros, T.truco2, C.yellow],
      ["Primos: coinciden muy poco", T.ochenta, T.eso, C.cyan],
    ]}
    tics={[0.6, T.trece, T.ochenta]}
  />
);

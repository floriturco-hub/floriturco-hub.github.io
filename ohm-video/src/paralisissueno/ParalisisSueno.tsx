import narracion from "../../guion/paralisissueno/narracion.json";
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
  Despertar,
  Figura,
  Gancho,
  Rem,
  T,
} from "./Escenas";

export const DURACION_PARALISISSUENO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ParalisisSueno: React.FC = () => (
  <Short
    carpeta="paralisissueno"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.abres, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.abres, hasta: T.paralisis, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Rem", desde: T.paralisis, hasta: T.despiertas, render: (t0) => <Rem t0={t0} /> },
      { nombre: "Despertar", desde: T.despiertas, hasta: T.yp, render: (t0) => <Despertar t0={t0} /> },
      { nombre: "Figura", desde: T.yp, hasta: T.eso, render: (t0) => <Figura t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["despierto pero inmóvil", T.abres, T.paralisis, C.purple],
      ["el interruptor del REM", T.paralisis, T.despiertas, C.cyan],
      ["la mente se adelanta", T.despiertas, T.yp, C.orange],
      ["¿y la figura?", T.yp, T.eso, C.red],
    ]}
    tics={[0.6, T.responde, T.desconecta, T.apagado, T.mezcla]}
  />
);

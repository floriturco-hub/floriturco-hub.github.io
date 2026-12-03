import narracion from "../../guion/efectomandela/narracion.json";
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
  Falsos,
  Gancho,
  Memoria,
  Nombre,
  T,
} from "./Escenas";

export const DURACION_EFECTOMANDELA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const EfectoMandela: React.FC = () => (
  <Short
    carpeta="efectomandela"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.darth, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.darth, hasta: T.muchisima, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Falsos", desde: T.muchisima, hasta: T.memoria, render: (t0) => <Falsos t0={t0} /> },
      { nombre: "Memoria", desde: T.memoria, hasta: T.yp, render: (t0) => <Memoria t0={t0} /> },
      { nombre: "Nombre", desde: T.yp, hasta: T.eso, render: (t0) => <Nombre t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Recuerdo falso", T.muchisima, T.memoria, C.red],
      ["Rellena huecos", T.reconstruye, T.yp, C.orange],
    ]}
    tics={[0.6, T.dice, T.nelson]}
  />
);

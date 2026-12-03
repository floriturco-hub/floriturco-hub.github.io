import narracion from "../../guion/secuoyafuego/narracion.json";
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
  Corteza,
  Gancho,
  Pinas,
  Suelo,
  T,
} from "./Escenas";

export const DURACION_SECUOYAFUEGO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SecuoyaFuego: React.FC = () => (
  <Short
    carpeta="secuoyafuego"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.california, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.california, hasta: T.corteza, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Corteza", desde: T.corteza, hasta: T.quema, render: (t0) => <Corteza t0={t0} /> },
      { nombre: "Suelo", desde: T.quema, hasta: T.yp, render: (t0) => <Suelo t0={t0} /> },
      { nombre: "Pinas", desde: T.yp, hasta: T.eso, render: (t0) => <Pinas t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Corteza que casi no arde", T.arde, T.quema, C.cyan],
      ["El calor abre sus piñas", T.calor, T.eso, C.orange],
    ]}
    tics={[0.6, T.arde, T.llueven]}
  />
);

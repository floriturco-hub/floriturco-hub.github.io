import narracion from "../../guion/neveraenfria/narracion.json";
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
  Compresor,
  Evapora,
  Gancho,
  Puerta,
  Tubos,
  T,
} from "./Escenas";

export const DURACION_NEVERAENFRIA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const NeveraEnfria: React.FC = () => (
  <Short
    carpeta="neveraenfria"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.fabrica, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.fabrica, hasta: T.tubos, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Tubos", desde: T.tubos, hasta: T.dentro, render: (t0) => <Tubos t0={t0} /> },
      { nombre: "Evapora", desde: T.dentro, hasta: T.luego, render: (t0) => <Evapora t0={t0} /> },
      { nombre: "Compresor", desde: T.luego, hasta: T.yp, render: (t0) => <Compresor t0={t0} /> },
      { nombre: "Puerta", desde: T.yp, hasta: T.eso, render: (t0) => <Puerta t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["saca el calor", T.fabrica, T.tubos, C.cyan],
      ["un líquido especial", T.tubos, T.dentro, C.cyan],
      ["roba el calor", T.dentro, T.luego, C.yellow],
      ["el calor sale atrás", T.luego, T.yp, C.orange],
      ["la cocina se calienta", T.yp, T.eso, C.red],
    ]}
    tics={[0.6, T.sacar, T.especial, T.absorbe, T.suelta, T.calienta]}
  />
);

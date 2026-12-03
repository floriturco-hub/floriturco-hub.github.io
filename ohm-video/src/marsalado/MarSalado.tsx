import narracion from "../../guion/marsalado/narracion.json";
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
  Evapora,
  Gancho,
  Litro,
  Rios,
  Rocas,
  T,
} from "./Escenas";

export const DURACION_MARSALADO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MarSalado: React.FC = () => (
  <Short
    carpeta="marsalado"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.rios, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.rios, hasta: T.lluvia, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Rocas", desde: T.lluvia, hasta: T.arrastran, render: (t0) => <Rocas t0={t0} /> },
      { nombre: "Evapora", desde: T.arrastran, hasta: T.millones, render: (t0) => <Evapora t0={t0} /> },
      { nombre: "Litro", desde: T.millones, hasta: T.yp, render: (t0) => <Litro t0={t0} /> },
      { nombre: "Rios", desde: T.yp, hasta: T.eso, render: (t0) => <Rios t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["El agua se evapora, la sal no", T.evapora, T.millones, C.yellow],
      ["35 gramos por litro", T.treinta, T.yp, C.cyan],
    ]}
    tics={[0.6, T.queda, T.renueva]}
  />
);

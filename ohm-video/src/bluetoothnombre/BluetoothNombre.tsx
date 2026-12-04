import narracion from "../../guion/bluetoothnombre/narracion.json";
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
  Diente,
  Gancho,
  Harald,
  Novela,
  Runas,
  T,
} from "./Escenas";

export const DURACION_BLUETOOTHNOMBRE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const BluetoothNombre: React.FC = () => (
  <Short
    carpeta="bluetoothnombre"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.usas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.usas, hasta: T.n1997, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Novela", desde: T.n1997, hasta: T.harald, render: (t0) => <Novela t0={t0} /> },
      { nombre: "Harald", desde: T.harald, hasta: T.ingles, render: (t0) => <Harald t0={t0} /> },
      { nombre: "Diente", desde: T.ingles, hasta: T.yp, render: (t0) => <Diente t0={t0} /> },
      { nombre: "Runas", desde: T.yp, hasta: T.eso, render: (t0) => <Runas t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["un nombre vikingo", T.usas, T.n1997, C.cyan],
      ["1997", T.n1997, T.harald, C.yellow],
      ["el rey Harald", T.harald, T.ingles, C.orange],
      ["diente azul", T.ingles, T.yp, C.cyan],
      ["las runas H y B", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.vikingo, T.novela, T.harald, T.quedo, T.runas]}
  />
);

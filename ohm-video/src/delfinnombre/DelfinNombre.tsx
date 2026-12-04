import narracion from "../../guion/delfinnombre/narracion.json";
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
  Experimento,
  Firma,
  Gancho,
  Memoria,
  T,
} from "./Escenas";

export const DURACION_DELFINNOMBRE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const DelfinNombre: React.FC = () => (
  <Short
    carpeta="delfinnombre"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cada, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.cada, hasta: T.cria, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Firma", desde: T.cria, hasta: T.n2013, render: (t0) => <Firma t0={t0} /> },
      { nombre: "Experimento", desde: T.n2013, hasta: T.yp, render: (t0) => <Experimento t0={t0} /> },
      { nombre: "Memoria", desde: T.yp, hasta: T.eso, render: (t0) => <Memoria t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["un silbido único", T.cada, T.cria, C.cyan],
      ["su propia firma", T.cria, T.n2013, C.yellow],
      ["el experimento escocés", T.n2013, T.yp, C.purple],
      ["20 años de memoria", T.yp, T.eso, C.orange],
    ]}
    tics={[0.6, T.unico, T.firma, T.suyo, T.veinte]}
  />
);

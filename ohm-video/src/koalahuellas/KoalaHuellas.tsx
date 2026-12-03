import narracion from "../../guion/koalahuellas/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Agarre,
  Bucle,
  Cierre,
  Gancho,
  Microscopio,
  Planta,
  T,
} from "./Escenas";

export const DURACION_KOALAHUELLAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const KoalaHuellas: React.FC = () => (
  <Short
    carpeta="koalahuellas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.huellas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.huellas, hasta: T.koalas, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Microscopio", desde: T.koalas, hasta: T.razon, render: (t0) => <Microscopio t0={t0} /> },
      { nombre: "Agarre", desde: T.razon, hasta: T.yp, render: (t0) => <Agarre t0={t0} /> },
      { nombre: "Planta", desde: T.yp, hasta: T.eso, render: (t0) => <Planta t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Huellas casi iguales", T.separado, T.razon, C.yellow],
      ["Eucalipto tóxico", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.microscopio, T.toxicas]}
  />
);

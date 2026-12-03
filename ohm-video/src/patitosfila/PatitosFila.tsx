import narracion from "../../guion/patitosfila/narracion.json";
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
  Gancho,
  Ola,
  Surf,
  Ultimo,
  T,
} from "./Escenas";

export const DURACION_PATITOSFILA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PatitosFila: React.FC = () => (
  <Short
    carpeta="patitosfila"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.siguen, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.siguen, hasta: T.nacer, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Ola", desde: T.nacer, hasta: T.ingenieros, render: (t0) => <Ola t0={t0} /> },
      { nombre: "Surf", desde: T.ingenieros, hasta: T.yp, render: (t0) => <Surf t0={t0} /> },
      { nombre: "Ultimo", desde: T.yp, hasta: T.eso, render: (t0) => <Ultimo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Surfean la ola de su madre", T.surfista, T.entera, C.yellow],
      ["Desde el tercero, la ola empuja", T.tercer, T.eso, C.cyan],
    ]}
    tics={[0.6, T.surfista, T.empujarlos]}
  />
);

import narracion from "../../guion/arcoiriscirculo/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Avion,
  Bucle,
  Cierre,
  Cono,
  Gancho,
  Gota,
  Suelo,
  T,
} from "./Escenas";

export const DURACION_ARCOIRISCIRCULO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ArcoirisCirculo: React.FC = () => (
  <Short
    carpeta="arcoiriscirculo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.siempre, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.siempre, hasta: T.gota, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Gota", desde: T.gota, hasta: T.sombra, render: (t0) => <Gota t0={t0} /> },
      { nombre: "Cono", desde: T.sombra, hasta: T.problema, render: (t0) => <Cono t0={t0} /> },
      { nombre: "Suelo", desde: T.problema, hasta: T.yp, render: (t0) => <Suelo t0={t0} /> },
      { nombre: "Avion", desde: T.yp, hasta: T.eso, render: (t0) => <Avion t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Siempre a 42 grados", T.cuarenta, T.sombra, C.yellow],
      ["El suelo corta la mitad", T.corta, T.yp, C.cyan],
    ]}
    tics={[0.6, T.circulo, T.completo]}
  />
);

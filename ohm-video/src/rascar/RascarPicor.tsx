import narracion from "../../guion/rascar/narracion.json";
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
  Circulo,
  Cortar,
  Dolor,
  Gancho,
  Serotonina,
  T,
} from "./Escenas";

export const DURACION_RASCAR_PICOR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const RascarPicor: React.FC = () => (
  <Short
    carpeta="rascar"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.pica, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.pica, hasta: T.dolor, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Dolor", desde: T.dolor, hasta: T.calmar, render: (t0) => <Dolor t0={t0} /> },
      { nombre: "Serotonina", desde: T.calmar, hasta: T.fuerte, render: (t0) => <Serotonina t0={t0} /> },
      { nombre: "Circulo", desde: T.fuerte, hasta: T.cortarlo, render: (t0) => <Circulo t0={t0} /> },
      { nombre: "Cortar", desde: T.cortarlo, hasta: T.eso, render: (t0) => <Cortar t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Serotonina: más picor", T.activa, T.fuerte, C.yellow],
      ["Frío, presión e hidratación", T.presiona, T.eso, C.cyan],
    ]}
    tics={[0.6, T.medula, T.circulo]}
  />
);

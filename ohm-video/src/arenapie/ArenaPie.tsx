import narracion from "../../guion/arenapie/narracion.json";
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
  Huecos,
  Reves,
  Separa,
  Vuelve,
  T,
} from "./Escenas";

export const DURACION_ARENAPIE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ArenaPie: React.FC = () => (
  <Short
    carpeta="arenapie"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.orilla, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.orilla, hasta: T.empuja, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Reves", desde: T.empuja, hasta: T.apretados, render: (t0) => <Reves t0={t0} /> },
      { nombre: "Separa", desde: T.apretados, hasta: T.yp, render: (t0) => <Separa t0={t0} /> },
      { nombre: "Huecos", desde: T.yp, hasta: T.levantas, render: (t0) => <Huecos t0={t0} /> },
      { nombre: "Vuelve", desde: T.levantas, hasta: T.eso, render: (t0) => <Vuelve t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Los granos se separan", T.separan, T.yp, C.yellow],
      ["Los huecos chupan el agua", T.chupan, T.levantas, C.cyan],
    ]}
    tics={[0.6, T.circulo, T.chupan]}
  />
);

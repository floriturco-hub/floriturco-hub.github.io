import narracion from "../../guion/mesasiguales/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cerebro,
  Cierre,
  Estira,
  Gancho,
  Medimos,
  Shepard,
  T,
} from "./Escenas";

export const DURACION_MESASIGUALES_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MesasIguales: React.FC = () => (
  <Short
    carpeta="mesasiguales"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.una, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.una, hasta: T.ilusion, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Shepard", desde: T.ilusion, hasta: T.cerebro, render: (t0) => <Shepard t0={t0} /> },
      { nombre: "Cerebro", desde: T.cerebro, hasta: T.fondo, render: (t0) => <Cerebro t0={t0} /> },
      { nombre: "Estira", desde: T.fondo, hasta: T.lasm, render: (t0) => <Estira t0={t0} /> },
      { nombre: "Medimos", desde: T.lasm, hasta: T.eso, render: (t0) => <Medimos t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Ilusión de Shepard (1990)", T.girado, T.cerebro, C.yellow],
      ["Mismo tamaño, otra perspectiva", T.encaja, T.eso, C.cyan],
    ]}
    tics={[0.6, T.mismo, T.encaja]}
  />
);

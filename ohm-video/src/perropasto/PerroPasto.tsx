import narracion from "../../guion/perropasto/narracion.json";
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
  Estudio,
  Gancho,
  Gusto,
  Lobos,
  Sanos,
  T,
} from "./Escenas";

export const DURACION_PERROPASTO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PerroPasto: React.FC = () => (
  <Short
    carpeta="perropasto"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.muchos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.muchos, hasta: T.realidad, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Sanos", desde: T.realidad, hasta: T.lobos, render: (t0) => <Sanos t0={t0} /> },
      { nombre: "Lobos", desde: T.lobos, hasta: T.sabor, render: (t0) => <Lobos t0={t0} /> },
      { nombre: "Gusto", desde: T.sabor, hasta: T.yp, render: (t0) => <Gusto t0={t0} /> },
      { nombre: "Estudio", desde: T.yp, hasta: T.eso, render: (t0) => <Estudio t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["¿para vomitar?", T.muchos, T.realidad, C.yellow],
      ["perros sanos", T.realidad, T.lobos, C.cyan],
      ["herencia de lobo", T.lobos, T.sabor, C.purple],
      ["simplemente les gusta", T.sabor, T.yp, C.orange],
      ["el estudio", T.yp, T.eso, C.red],
    ]}
    tics={[0.6, T.vomitar, T.sanos, T.parasitos, T.pasatiempo, T.cinco]}
  />
);

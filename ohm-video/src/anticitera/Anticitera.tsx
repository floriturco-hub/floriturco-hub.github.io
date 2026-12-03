import narracion from "../../guion/anticitera/narracion.json";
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
  Mecanismo,
  Olimpicos,
  Relojes,
  T,
} from "./Escenas";

export const DURACION_ANTICITERA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Anticitera: React.FC = () => (
  <Short
    carpeta="anticitera"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.novecientos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.novecientos, hasta: T.anticitera, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Mecanismo", desde: T.anticitera, hasta: T.complejos, render: (t0) => <Mecanismo t0={t0} /> },
      { nombre: "Relojes", desde: T.complejos, hasta: T.yp, render: (t0) => <Relojes t0={t0} /> },
      { nombre: "Olimpicos", desde: T.yp, hasta: T.eso, render: (t0) => <Olimpicos t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["30 engranajes", T.anticitera, T.complejos, C.orange],
      ["Juegos Olímpicos", T.diales, T.eso, C.yellow],
    ]}
    tics={[0.6, T.manivela, T.relojes, T.juegos]}
  />
);

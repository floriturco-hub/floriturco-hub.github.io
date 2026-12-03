import narracion from "../../guion/lenguamapa/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Botones,
  Bucle,
  Cierre,
  Error,
  Gancho,
  Umami,
  T,
} from "./Escenas";

export const DURACION_LENGUAMAPA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LenguaMapa: React.FC = () => (
  <Short
    carpeta="lenguamapa"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.colegio, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.colegio, hasta: T.falso, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Error", desde: T.falso, hasta: T.botones, render: (t0) => <Error t0={t0} /> },
      { nombre: "Botones", desde: T.botones, hasta: T.yp, render: (t0) => <Botones t0={t0} /> },
      { nombre: "Umami", desde: T.yp, hasta: T.eso, render: (t0) => <Umami t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Un mapa mal dibujado", T.falso, T.botones, C.red],
      ["Botones gustativos", T.botones, T.yp, C.yellow],
    ]}
    tics={[0.6, T.harvard, T.todos]}
  />
);

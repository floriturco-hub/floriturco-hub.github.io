import narracion from "../../guion/bateriafrio/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Apaga,
  Bucle,
  Cierre,
  Espeso,
  Gancho,
  Iones,
  Vuelve,
  T,
} from "./Escenas";

export const DURACION_BATERIAFRIO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const BateriaFrio: React.FC = () => (
  <Short
    carpeta="bateriafrio"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.helado, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.helado, hasta: T.litio, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Iones", desde: T.litio, hasta: T.espeso, render: (t0) => <Iones t0={t0} /> },
      { nombre: "Espeso", desde: T.espeso, hasta: T.mide, render: (t0) => <Espeso t0={t0} /> },
      { nombre: "Apaga", desde: T.mide, hasta: T.yp, render: (t0) => <Apaga t0={t0} /> },
      { nombre: "Vuelve", desde: T.yp, hasta: T.eso, render: (t0) => <Vuelve t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["de 40% a cero", T.helado, T.litio, C.cyan],
      ["iones en un líquido", T.litio, T.espeso, C.yellow],
      ["todo se frena", T.espeso, T.mide, C.cyan],
      ["se apaga para protegerse", T.mide, T.yp, C.red],
      ["vuelve la carga", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.cuarenta, T.viajan, T.frenan, T.repente, T.recuperarse]}
  />
);

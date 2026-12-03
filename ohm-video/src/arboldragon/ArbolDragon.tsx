import narracion from "../../guion/arboldragon/narracion.json";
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
  Forma,
  Gancho,
  Socotra,
  Usos,
  T,
} from "./Escenas";

export const DURACION_ARBOLDRAGON_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ArbolDragon: React.FC = () => (
  <Short
    carpeta="arboldragon"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.yemen, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.yemen, hasta: T.dragon, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Socotra", desde: T.dragon, hasta: T.tinte, render: (t0) => <Socotra t0={t0} /> },
      { nombre: "Usos", desde: T.tinte, hasta: T.yp, render: (t0) => <Usos t0={t0} /> },
      { nombre: "Forma", desde: T.yp, hasta: T.eso, render: (t0) => <Forma t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Resina roja: tinte, medicina, barniz", T.tinte, T.yp, C.red],
      ["Copa en paraguas: sombra y niebla", T.sombra, T.eso, C.cyan],
    ]}
    tics={[0.6, T.resina, T.tronco]}
  />
);

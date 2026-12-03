import narracion from "../../guion/rayoverde/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Aire,
  Asoma,
  Bucle,
  Cierre,
  Gancho,
  Leyenda,
  Prisma,
  T,
} from "./Escenas";

export const DURACION_RAYOVERDE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const RayoVerde: React.FC = () => (
  <Short
    carpeta="rayoverde"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.atardeceres, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.atardeceres, hasta: T.rayo, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Aire", desde: T.rayo, hasta: T.prisma, render: (t0) => <Aire t0={t0} /> },
      { nombre: "Prisma", desde: T.prisma, hasta: T.escondio, render: (t0) => <Prisma t0={t0} /> },
      { nombre: "Asoma", desde: T.escondio, hasta: T.yp, render: (t0) => <Asoma t0={t0} /> },
      { nombre: "Leyenda", desde: T.yp, hasta: T.eso, render: (t0) => <Leyenda t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Refracción atmosférica", T.prisma, T.escondio, C.cyan],
      ["Dispersión del azul", T.dispersado, T.yp, C.yellow],
    ]}
    tics={[0.6, T.poquito, T.amor]}
  />
);

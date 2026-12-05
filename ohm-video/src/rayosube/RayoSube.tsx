import narracion from "../../guion/rayosube/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Caedelciel,
  E1Laguia,
  E2Elencuentr,
  E3Haciaarrib,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_RAYOSUBE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const RayoSube: React.FC = () => (
  <Short
    carpeta="rayosube"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cielo, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Caedelciel", desde: T.cielo, hasta: T.guia, render: (t0) => <E0Caedelciel t0={t0} /> },
      { nombre: "E1Laguia", desde: T.guia, hasta: T.edificios, render: (t0) => <E1Laguia t0={t0} /> },
      { nombre: "E2Elencuentr", desde: T.edificios, hasta: T.yp, render: (t0) => <E2Elencuentr t0={t0} /> },
      { nombre: "E3Haciaarrib", desde: T.yp, hasta: T.eso, render: (t0) => <E3Haciaarrib t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["cae del cielo", T.cielo, T.guia, C.purpleLight],
      ["la guía", T.guia, T.edificios, C.yellow],
      ["el encuentro", T.edificios, T.yp, C.cyan],
      ["hacia arriba", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.fotos, T.zigzag, T.tercio, T.retorno]}
  />
);

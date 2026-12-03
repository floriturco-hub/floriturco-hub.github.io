import narracion from "../../guion/cleopatratiempo/narracion.json";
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
  Dino,
  Gancho,
  Luna,
  Piramide,
  T,
} from "./Escenas";

export const DURACION_CLEOPATRATIEMPO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CleopatraTiempo: React.FC = () => (
  <Short
    carpeta="cleopatratiempo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.vivio, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.vivio, hasta: T.guiza, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Piramide", desde: T.guiza, hasta: T.primer, render: (t0) => <Piramide t0={t0} /> },
      { nombre: "Luna", desde: T.primer, hasta: T.yp, render: (t0) => <Luna t0={t0} /> },
      { nombre: "Dino", desde: T.yp, hasta: T.eso, render: (t0) => <Dino t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["2500 años", T.nacio, T.primer, C.orange],
      ["2000 años", T.primer, T.yp, C.cyan],
    ]}
    tics={[0.6, T.luna, T.pasaron, T.estegosaurio]}
  />
);

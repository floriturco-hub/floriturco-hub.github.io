import narracion from "../../guion/chicheneco/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Canto,
  Cierre,
  Escalones,
  Gancho,
  Proposito,
  Tono,
  T,
} from "./Escenas";

export const DURACION_CHICHENECO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ChichenEco: React.FC = () => (
  <Short
    carpeta="chicheneco"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.aplaudes, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.aplaudes, hasta: T.rebota, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Escalones", desde: T.rebota, hasta: T.cientos, render: (t0) => <Escalones t0={t0} /> },
      { nombre: "Tono", desde: T.cientos, hasta: T.chirrido, render: (t0) => <Tono t0={t0} /> },
      { nombre: "Canto", desde: T.chirrido, hasta: T.yp, render: (t0) => <Canto t0={t0} /> },
      { nombre: "Proposito", desde: T.yp, hasta: T.eso, render: (t0) => <Proposito t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Cada eco llega más tarde", T.tarda, T.cientos, C.cyan],
      ["Un tono que baja: el quetzal", T.bajando, T.yp, C.yellow],
    ]}
    tics={[0.6, T.aplaudes, T.quetzal]}
  />
);

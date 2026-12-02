import narracion from "../../guion/wombat/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Apila,
  Bucle,
  Cien,
  Estudio,
  Gancho,
  Mito,
  Moldea,
  Pared,
  Presenta,
  T,
} from "./Escenas";

export const DURACION_WOMBAT_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const WombatCubos: React.FC = () => (
  <Short
    carpeta="wombat"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.wombat, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Presenta", desde: T.wombat, hasta: T.y, render: (t0) => <Presenta t0={t0} /> },
      { nombre: "Bucle", desde: T.y, hasta: T.durante, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Mito", desde: T.durante, hasta: T.unos, render: (t0) => <Mito t0={t0} /> },
      { nombre: "Estudio", desde: T.unos, hasta: T.pared, render: (t0) => <Estudio t0={t0} /> },
      { nombre: "Pared", desde: T.pared, hasta: T.y2, render: (t0) => <Pared t0={t0} /> },
      { nombre: "Moldea", desde: T.y2, hasta: T.cada, render: (t0) => <Moldea t0={t0} /> },
      { nombre: "Cien", desde: T.cada, hasta: T.y3, render: (t0) => <Cien t0={t0} /> },
      { nombre: "Apila", desde: T.y3, hasta: T.fin, render: (t0) => <Apila t0={t0} /> },
    ]}
    etiquetas={[
      ["Zonas rígidas y elásticas", T.rigidas, T.y2, C.cyan],
      ["Marca territorial", T.territorio, T.fin, C.yellow],
    ]}
    tics={[0.6, T.pero, T.esquinas]}
  />
);

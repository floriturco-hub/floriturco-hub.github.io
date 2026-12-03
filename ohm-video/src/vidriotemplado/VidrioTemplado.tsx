import narracion from "../../guion/vidriotemplado/narracion.json";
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
  Compresion,
  Gancho,
  Laminado,
  Templado,
  T,
} from "./Escenas";

export const DURACION_VIDRIOTEMPLADO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const VidrioTemplado: React.FC = () => (
  <Short
    carpeta="vidriotemplado"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.ventana, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.ventana, hasta: T.templado, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Templado", desde: T.templado, hasta: T.centro, render: (t0) => <Templado t0={t0} /> },
      { nombre: "Compresion", desde: T.centro, hasta: T.energia, render: (t0) => <Compresion t0={t0} /> },
      { nombre: "Laminado", desde: T.energia, hasta: T.eso, render: (t0) => <Laminado t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Templado: comprimido por fuera", T.seiscientos, T.cinco, C.cyan],
      ["Parabrisas laminado", T.laminado, T.eso, C.yellow],
    ]}
    tics={[0.6, T.miles, T.golpe, T.trocitos]}
  />
);

import narracion from "../../guion/acelerometro/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Chip,
  Cierre,
  Ejes,
  Estructura,
  Gancho,
  Mueve,
  Tamano,
  T,
} from "./Escenas";

export const DURACION_ACELEROMETRO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Acelerometro: React.FC = () => (
  <Short
    carpeta="acelerometro"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.lado, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.lado, hasta: T.chip, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Chip", desde: T.chip, hasta: T.silicio, render: (t0) => <Chip t0={t0} /> },
      { nombre: "Estructura", desde: T.silicio, hasta: T.inclinas, render: (t0) => <Estructura t0={t0} /> },
      { nombre: "Mueve", desde: T.inclinas, hasta: T.direccion, render: (t0) => <Mueve t0={t0} /> },
      { nombre: "Ejes", desde: T.direccion, hasta: T.tamano, render: (t0) => <Ejes t0={t0} /> },
      { nombre: "Tamano", desde: T.tamano, hasta: T.asi, render: (t0) => <Tamano t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Cambia la distancia, cambia la carga", T.carga, T.direccion, C.yellow],
      ["Más finos que un cabello", T.cabello, T.asi, C.cyan],
    ]}
    tics={[0.6, T.acelerometro, T.movimiento]}
  />
);

import narracion from "../../guion/geiser/narracion.json";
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
  Erupcion,
  Gancho,
  Palabra,
  Presion,
  Subsuelo,
  T,
} from "./Escenas";

export const DURACION_GEISER_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Geiser: React.FC = () => (
  <Short
    carpeta="geiser"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.islandia, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.islandia, hasta: T.lluvia, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Subsuelo", desde: T.lluvia, hasta: T.peso, render: (t0) => <Subsuelo t0={t0} /> },
      { nombre: "Presion", desde: T.peso, hasta: T.burbuja, render: (t0) => <Presion t0={t0} /> },
      { nombre: "Erupcion", desde: T.burbuja, hasta: T.palabra2, render: (t0) => <Erupcion t0={t0} /> },
      { nombre: "Palabra", desde: T.palabra2, hasta: T.eso, render: (t0) => <Palabra t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Presión: más de 100 °C sin hervir", T.hervir, T.burbuja, C.orange],
      ["Baja la presión: ¡vapor!", T.golpe, T.palabra2, C.cyan],
    ]}
    tics={[0.6, T.hervir, T.disparada]}
  />
);

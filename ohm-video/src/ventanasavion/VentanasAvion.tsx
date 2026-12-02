import narracion from "../../guion/ventanasavion/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Agujerito,
  Bucle,
  Cierre,
  Comet,
  Gancho,
  Tension,
  T,
} from "./Escenas";

export const DURACION_VENTANAS_AVION_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const VentanasAvion: React.FC = () => (
  <Short
    carpeta="ventanasavion"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.ventanillas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.ventanillas, hasta: T.anos, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Comet", desde: T.anos, hasta: T.presurizar, render: (t0) => <Comet t0={t0} /> },
      { nombre: "Tension", desde: T.presurizar, hasta: T.agujerito2, render: (t0) => <Tension t0={t0} /> },
      { nombre: "Agujerito", desde: T.agujerito2, hasta: T.eso, render: (t0) => <Agujerito t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["La tensión se concentra", T.esquinas2, T.agujerito2, C.red],
      ["Equilibra la presión", T.presion, T.eso, C.cyan],
    ]}
    tics={[0.6, T.rompieron, T.grietas]}
  />
);

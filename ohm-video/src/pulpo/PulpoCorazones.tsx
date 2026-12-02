import narracion from "../../guion/pulpo/narracion.json";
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
  Corazones,
  Frio,
  Gancho,
  Nadar,
  Sangre,
  T,
} from "./Escenas";

export const DURACION_PULPO_CORAZONES_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PulpoCorazones: React.FC = () => (
  <Short
    carpeta="pulpo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.pulpo, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.pulpo, hasta: T.branquias, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Corazones", desde: T.branquias, hasta: T.azul2, render: (t0) => <Corazones t0={t0} /> },
      { nombre: "Sangre", desde: T.azul2, hasta: T.fria, render: (t0) => <Sangre t0={t0} /> },
      { nombre: "Frio", desde: T.fria, hasta: T.caminar2, render: (t0) => <Frio t0={t0} /> },
      { nombre: "Nadar", desde: T.caminar2, hasta: T.eso, render: (t0) => <Nadar t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Cobre: sangre azul", T.cobre, T.fria, C.cyan],
      ["Al nadar, un corazón se detiene", T.detiene, T.eso, C.red],
    ]}
    tics={[0.6, T.cobre, T.detiene]}
  />
);

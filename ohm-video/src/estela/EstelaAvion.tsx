import narracion from "../../guion/estela/narracion.json";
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
  Duracion,
  Frio,
  Gancho,
  Motor,
  Nube,
  T,
} from "./Escenas";

export const DURACION_ESTELA_AVION_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const EstelaAvion: React.FC = () => (
  <Short
    carpeta="estela"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.avion, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.avion, hasta: T.humo, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Motor", desde: T.humo, hasta: T.diez, render: (t0) => <Motor t0={t0} /> },
      { nombre: "Frio", desde: T.diez, hasta: T.nube, render: (t0) => <Frio t0={t0} /> },
      { nombre: "Nube", desde: T.nube, hasta: T.duran2, render: (t0) => <Nube t0={t0} /> },
      { nombre: "Duracion", desde: T.duran2, hasta: T.eso, render: (t0) => <Duracion t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Vapor que se congela: hielo", T.cristales, T.nube, C.cyan],
      ["Aire húmedo: dura horas", T.horas2, T.eso, C.cyan],
    ]}
    tics={[0.6, T.cristales, T.horas2]}
  />
);

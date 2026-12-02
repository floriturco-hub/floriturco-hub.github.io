import narracion from "../../guion/rayodos/narracion.json";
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
  Falso,
  Gancho,
  Pararrayos,
  Rascacielos,
  Sullivan,
  T,
} from "./Escenas";

export const DURACION_RAYO_DOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const RayoDosVeces: React.FC = () => (
  <Short
    carpeta="rayodos"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.dichos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.dichos, hasta: T.falso, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Falso", desde: T.falso, hasta: T.empire, render: (t0) => <Falso t0={t0} /> },
      { nombre: "Rascacielos", desde: T.empire, hasta: T.eso, render: (t0) => <Rascacielos t0={t0} /> },
      { nombre: "Pararrayos", desde: T.eso, hasta: T.hombre2, render: (t0) => <Pararrayos t0={t0} /> },
      { nombre: "Sullivan", desde: T.hombre2, hasta: T.un2, render: (t0) => <Sullivan t0={t0} /> },
      { nombre: "Cierre", desde: T.un2, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Pararrayos", T.pararrayos, T.hombre2, C.cyan],
      ["7 rayos, 1 persona", T.siete2, T.un2, C.yellow],
    ]}
    tics={[0.6, T.falso, T.descarga]}
  />
);

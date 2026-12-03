import narracion from "../../guion/plagabaile/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Causa,
  Cierre,
  Contagio,
  Gancho,
  Santuario,
  T,
} from "./Escenas";

export const DURACION_PLAGABAILE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PlagaBaile: React.FC = () => (
  <Short
    carpeta="plagabaile"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.quinientos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.quinientos, hasta: T.mujer, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Contagio", desde: T.mujer, hasta: T.medicos, render: (t0) => <Contagio t0={t0} /> },
      { nombre: "Causa", desde: T.medicos, hasta: T.yp, render: (t0) => <Causa t0={t0} /> },
      { nombre: "Santuario", desde: T.yp, hasta: T.eso, render: (t0) => <Santuario t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["¡Fue peor!", T.musicos, T.psicologica, C.red],
      ["Histeria colectiva", T.psicologica, T.yp, C.purple],
    ]}
    tics={[0.6, T.decenas, T.santuario]}
  />
);

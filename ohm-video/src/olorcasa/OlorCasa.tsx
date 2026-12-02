import narracion from "../../guion/olorcasa/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Adaptacion,
  Bucle,
  Cambio,
  Cierre,
  Gancho,
  Perfume,
  Reset,
  T,
} from "./Escenas";

export const DURACION_OLOR_CASA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const OlorCasa: React.FC = () => (
  <Short
    carpeta="olorcasa"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.visita, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.visita, hasta: T.avisarte, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Cambio", desde: T.avisarte, hasta: T.adaptacion, render: (t0) => <Cambio t0={t0} /> },
      { nombre: "Adaptacion", desde: T.adaptacion, hasta: T.perfume, render: (t0) => <Adaptacion t0={t0} /> },
      { nombre: "Perfume", desde: T.perfume, hasta: T.resetearla, render: (t0) => <Perfume t0={t0} /> },
      { nombre: "Reset", desde: T.resetearla, hasta: T.eso, render: (t0) => <Reset t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Adaptación: avisa de lo nuevo", T.nuevo, T.perfume, C.purpleLight],
      ["Sal al aire libre y vuelve", T.entrar, T.eso, C.cyan],
    ]}
    tics={[0.6, T.adaptacion, T.peligro]}
  />
);

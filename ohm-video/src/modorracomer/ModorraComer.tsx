import narracion from "../../guion/modorracomer/narracion.json";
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
  Gancho,
  Mito,
  Reloj,
  Reposo,
  Triptofano,
  T,
} from "./Escenas";

export const DURACION_MODORRACOMER_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ModorraComer: React.FC = () => (
  <Short
    carpeta="modorracomer"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.terminas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.terminas, hasta: T.sangre, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Mito", desde: T.sangre, hasta: T.digestion, render: (t0) => <Mito t0={t0} /> },
      { nombre: "Reposo", desde: T.digestion, hasta: T.carbohidratos, render: (t0) => <Reposo t0={t0} /> },
      { nombre: "Triptofano", desde: T.carbohidratos, hasta: T.yp, render: (t0) => <Triptofano t0={t0} /> },
      { nombre: "Reloj", desde: T.yp, hasta: T.eso, render: (t0) => <Reloj t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["te pesan los párpados", T.terminas, T.sangre, C.orange],
      ["el mito de la sangre", T.sangre, T.digestion, C.red],
      ["modo reposo", T.digestion, T.carbohidratos, C.cyan],
      ["triptófano", T.carbohidratos, T.yp, C.purple],
      ["el reloj interno", T.yp, T.eso, C.yellow],
    ]}
    tics={[0.6, T.parpados, T.asi, T.reposo, T.serotonina, T.bajada]}
  />
);

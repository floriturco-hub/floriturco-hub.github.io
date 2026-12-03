import narracion from "../../guion/lagorosa/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bacterias,
  Banarse,
  Cierre,
  Dunaliella,
  Gancho,
  Hillier,
  Sal,
  T,
} from "./Escenas";

export const DURACION_LAGOROSA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LagoRosa: React.FC = () => (
  <Short
    carpeta="lagorosa"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.hillier, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Hillier", desde: T.hillier, hasta: T.agua, render: (t0) => <Hillier t0={t0} /> },
      { nombre: "Sal", desde: T.agua, hasta: T.salvo, render: (t0) => <Sal t0={t0} /> },
      { nombre: "Dunaliella", desde: T.salvo, hasta: T.bacterias, render: (t0) => <Dunaliella t0={t0} /> },
      { nombre: "Bacterias", desde: T.bacterias, hasta: T.yte, render: (t0) => <Bacterias t0={t0} /> },
      { nombre: "Banarse", desde: T.yte, hasta: T.eso, render: (t0) => <Banarse t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Alga + bacterias amantes de la sal", T.chicle, T.yte, C.yellow],
      ["Retba, Senegal: ahí sí te bañas", T.flotas, T.eso, C.cyan],
    ]}
    tics={[0.6, T.betacaroteno, T.chicle]}
  />
);

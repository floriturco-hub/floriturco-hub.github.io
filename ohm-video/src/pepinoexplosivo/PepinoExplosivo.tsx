import narracion from "../../guion/pepinoexplosivo/narracion.json";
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
  Disparo,
  Distancia,
  Gancho,
  Presion,
  Tallo,
  T,
} from "./Escenas";

export const DURACION_PEPINOEXPLOSIVO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PepinoExplosivo: React.FC = () => (
  <Short
    carpeta="pepinoexplosivo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.espana, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.espana, hasta: T.pepinillo, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Presion", desde: T.pepinillo, hasta: T.oxford, render: (t0) => <Presion t0={t0} /> },
      { nombre: "Tallo", desde: T.oxford, hasta: T.suelta, render: (t0) => <Tallo t0={t0} /> },
      { nombre: "Disparo", desde: T.suelta, hasta: T.yh, render: (t0) => <Disparo t0={t0} /> },
      { nombre: "Distancia", desde: T.yh, hasta: T.eso, render: (t0) => <Distancia t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Un fruto a presión", T.presion, T.oxford, C.yellow],
      ["El tallo apunta y dispara", T.arriba, T.suelta, C.cyan],
    ]}
    tics={[0.6, T.suelta, T.diez]}
  />
);

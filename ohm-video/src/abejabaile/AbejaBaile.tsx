import narracion from "../../guion/abejabaile/narracion.json";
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
  Danza,
  Gancho,
  Mapa,
  Sol,
  T,
} from "./Escenas";

export const DURACION_ABEJABAILE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AbejaBaile: React.FC = () => (
  <Short
    carpeta="abejabaile"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.una, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.una, hasta: T.danza, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Danza", desde: T.danza, hasta: T.angulo, render: (t0) => <Danza t0={t0} /> },
      { nombre: "Mapa", desde: T.angulo, hasta: T.yp, render: (t0) => <Mapa t0={t0} /> },
      { nombre: "Sol", desde: T.yp, hasta: T.eso, render: (t0) => <Sol t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Danza del meneo", T.danza, T.angulo, C.yellow],
      ["Mapa con el sol", T.angulo, T.siguen, C.orange],
    ]}
    tics={[0.6, T.ocho, T.direccion, T.girando]}
  />
);

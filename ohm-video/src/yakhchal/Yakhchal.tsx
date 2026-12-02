import narracion from "../../guion/yakhchal/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Canales,
  Cierre,
  Gancho,
  Pozo,
  Radia,
  Yakhchal,
  T,
} from "./Escenas";

export const DURACION_YAKHCHAL_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Yakhchal: React.FC = () => (
  <Short
    carpeta="yakhchal"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.persas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.persas, hasta: T.noches, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Canales", desde: T.noches, hasta: T.cero, render: (t0) => <Canales t0={t0} /> },
      { nombre: "Radia", desde: T.cero, hasta: T.guardaban2, render: (t0) => <Radia t0={t0} /> },
      { nombre: "Yakhchal", desde: T.guardaban2, hasta: T.pozo, render: (t0) => <Yakhchal t0={t0} /> },
      { nombre: "Pozo", desde: T.pozo, hasta: T.asi, render: (t0) => <Pozo t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["El agua irradia su calor al cielo", T.calor, T.guardaban2, C.orange],
      ["Paredes de 2 m que aíslan", T.aislaba, T.pozo, C.yellow],
    ]}
    tics={[0.6, T.congelaba, T.aislaba]}
  />
);

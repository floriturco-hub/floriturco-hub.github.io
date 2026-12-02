import narracion from "../../guion/cocalight/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Azucar,
  Bucle,
  Cierre,
  Disuelto,
  Gancho,
  Iguales,
  Light,
  T,
} from "./Escenas";

export const DURACION_COCA_LIGHT_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CocaLightFlota: React.FC = () => (
  <Short
    carpeta="cocalight"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.mete, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.mete, hasta: T.tamano, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Iguales", desde: T.tamano, hasta: T.diferencia, render: (t0) => <Iguales t0={t0} /> },
      { nombre: "Disuelto", desde: T.diferencia, hasta: T.edulcorantes, render: (t0) => <Disuelto t0={t0} /> },
      { nombre: "Light", desde: T.edulcorantes, hasta: T.cuanta, render: (t0) => <Light t0={t0} /> },
      { nombre: "Azucar", desde: T.cuanta, hasta: T.eso, render: (t0) => <Azucar t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Más densa que el agua", T.densa, T.edulcorantes, C.red],
      ["≈ 40 g de azúcar", T.gramos, T.eso, C.yellow],
    ]}
    tics={[0.6, T.hunde, T.flotar]}
  />
);

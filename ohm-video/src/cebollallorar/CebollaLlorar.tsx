import narracion from "../../guion/cebollallorar/narracion.json";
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
  Gas,
  Trampa,
  Truco,
  T,
} from "./Escenas";

export const DURACION_CEBOLLALLORAR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CebollaLlorar: React.FC = () => (
  <Short
    carpeta="cebollallorar"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cortar, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.cortar, hasta: T.trampa, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Trampa", desde: T.trampa, hasta: T.gas, render: (t0) => <Trampa t0={t0} /> },
      { nombre: "Gas", desde: T.gas, hasta: T.yp, render: (t0) => <Gas t0={t0} /> },
      { nombre: "Truco", desde: T.yp, hasta: T.eso, render: (t0) => <Truco t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Trampa química", T.trampa, T.gas, C.purple],
      ["Gas irritante", T.gas, T.yp, C.yellow],
    ]}
    tics={[0.6, T.mezclan, T.lagrimas]}
  />
);

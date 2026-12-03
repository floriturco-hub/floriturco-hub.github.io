import narracion from "../../guion/sillagas/narracion.json";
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
  Hunde,
  Sube,
  T,
} from "./Escenas";

export const DURACION_SILLAGAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SillaGas: React.FC = () => (
  <Short
    carpeta="sillagas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.oficina, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.oficina, hasta: T.cilindro, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Gas", desde: T.cilindro, hasta: T.sentado, render: (t0) => <Gas t0={t0} /> },
      { nombre: "Sube", desde: T.sentado, hasta: T.yp, render: (t0) => <Sube t0={t0} /> },
      { nombre: "Hunde", desde: T.yp, hasta: T.eso, render: (t0) => <Hunde t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Gas a presión", T.cilindro, T.sentado, C.cyan],
      ["Sello gastado", T.sello, T.eso, C.yellow],
    ]}
    tics={[0.6, T.valvula, T.sello]}
  />
);

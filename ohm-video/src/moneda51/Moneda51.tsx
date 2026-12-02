import narracion from "../../guion/moneda51/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bambolea,
  Bucle,
  Estudio,
  Gancho,
  IgNobel,
  Resultado,
  Truco,
  T,
} from "./Escenas";

export const DURACION_MONEDA51_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Moneda51: React.FC = () => (
  <Short
    carpeta="moneda51"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.siempre, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.siempre, hasta: T.en, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Estudio", desde: T.en, hasta: T.y, render: (t0) => <Estudio t0={t0} /> },
      { nombre: "Resultado", desde: T.y, hasta: T.razon, render: (t0) => <Resultado t0={t0} /> },
      { nombre: "Bambolea", desde: T.razon, hasta: T.estudio, render: (t0) => <Bambolea t0={t0} /> },
      { nombre: "IgNobel", desde: T.estudio, hasta: T.truco, render: (t0) => <IgNobel t0={t0} /> },
      { nombre: "Truco", desde: T.truco, hasta: T.fin, render: (t0) => <Truco t0={t0} /> },
    ]}
    etiquetas={[
      ["Sesgo: 50,8 %", T.veces2, T.razon, C.yellow],
      ["Precesión (bamboleo)", T.bambolea, T.estudio, C.orange],
    ]}
    tics={[0.6, T.en, T.bambolea]}
  />
);

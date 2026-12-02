import narracion from "../../guion/espinaca/narracion.json";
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
  Coma,
  Falsa,
  Gancho,
  Hierro,
  Otros,
  Tiras,
  T,
} from "./Escenas";

export const DURACION_ESPINACA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const EspinacaHierro: React.FC = () => (
  <Short
    carpeta="espinaca"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.dibujos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.dibujos, hasta: T.hierro, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Hierro", desde: T.hierro, hasta: T.carne, render: (t0) => <Hierro t0={t0} /> },
      { nombre: "Otros", desde: T.carne, hasta: T.historia, render: (t0) => <Otros t0={t0} /> },
      { nombre: "Coma", desde: T.historia, hasta: T.pero, render: (t0) => <Coma t0={t0} /> },
      { nombre: "Falsa", desde: T.pero, hasta: T.tiras, render: (t0) => <Falsa t0={t0} /> },
      { nombre: "Tiras", desde: T.tiras, hasta: T.la2, render: (t0) => <Tiras t0={t0} /> },
      { nombre: "Cierre", desde: T.la2, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Ácido oxálico", T.oxalico, T.carne, C.yellow],
      ["El mito del mito", T.falsa, T.tiras, C.red],
    ]}
    tics={[0.6, T.oxalico, T.falsa]}
  />
);

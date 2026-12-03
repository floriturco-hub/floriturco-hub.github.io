import narracion from "../../guion/guerraemus/narracion.json";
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
  Derrota,
  Gancho,
  Invasion,
  Vallas,
  T,
} from "./Escenas";

export const DURACION_GUERRAEMUS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const GuerraEmus: React.FC = () => (
  <Short
    carpeta="guerraemus"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.treinta, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.treinta, hasta: T.veinte, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Invasion", desde: T.veinte, hasta: T.cincuenta, render: (t0) => <Invasion t0={t0} /> },
      { nombre: "Derrota", desde: T.cincuenta, hasta: T.yp, render: (t0) => <Derrota t0={t0} /> },
      { nombre: "Vallas", desde: T.yp, hasta: T.eso, render: (t0) => <Vallas t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["50 km/h", T.cincuenta, T.balas, C.orange],
      ["Vallas", T.pagar, T.eso, C.yellow],
    ]}
    tics={[0.6, T.mayor, T.retiro]}
  />
);

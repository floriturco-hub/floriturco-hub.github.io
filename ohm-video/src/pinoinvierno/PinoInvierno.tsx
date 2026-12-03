import narracion from "../../guion/pinoinvierno/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Agujas,
  Bucle,
  Cierre,
  Gancho,
  Pierde,
  Trucos,
  T,
} from "./Escenas";

export const DURACION_PINOINVIERNO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PinoInvierno: React.FC = () => (
  <Short
    carpeta="pinoinvierno"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.invierno, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.invierno, hasta: T.agujas, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Agujas", desde: T.agujas, hasta: T.azucares, render: (t0) => <Agujas t0={t0} /> },
      { nombre: "Trucos", desde: T.azucares, hasta: T.yp, render: (t0) => <Trucos t0={t0} /> },
      { nombre: "Pierde", desde: T.yp, hasta: T.eso, render: (t0) => <Pierde t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Agujas con cera", T.agujas, T.azucares, C.yellow],
      ["Anticongelante", T.azucares, T.yp, C.cyan],
    ]}
    tics={[0.6, T.cera, T.poco]}
  />
);

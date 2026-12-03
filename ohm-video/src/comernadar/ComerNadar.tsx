import narracion from "../../guion/comernadar/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Alcohol,
  Bucle,
  Cierre,
  Datos,
  Gancho,
  Sangre,
  T,
} from "./Escenas";

export const DURACION_COMERNADAR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ComerNadar: React.FC = () => (
  <Short
    carpeta="comernadar"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.hora, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.hora, hasta: T.digestion, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Sangre", desde: T.digestion, hasta: T.cruz, render: (t0) => <Sangre t0={t0} /> },
      { nombre: "Datos", desde: T.cruz, hasta: T.yp, render: (t0) => <Datos t0={t0} /> },
      { nombre: "Alcohol", desde: T.yp, hasta: T.eso, render: (t0) => <Alcohol t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Sangre de sobra", T.estomago, T.cruz, C.red],
      ["El alcohol", T.alcohol, T.eso, C.yellow],
    ]}
    tics={[0.6, T.sobra, T.alcohol]}
  />
);

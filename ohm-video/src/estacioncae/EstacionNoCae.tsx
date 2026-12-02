import narracion from "../../guion/estacioncae/narracion.json";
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
  Curva,
  Flotan,
  Gancho,
  Gravedad,
  Motores,
  Velocidad,
  T,
} from "./Escenas";

export const DURACION_ESTACION_NO_CAE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const EstacionNoCae: React.FC = () => (
  <Short
    carpeta="estacioncae"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.pesa, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.pesa, hasta: T.gravedad, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Gravedad", desde: T.gravedad, hasta: T.cayendo, render: (t0) => <Gravedad t0={t0} /> },
      { nombre: "Curva", desde: T.cayendo, hasta: T.astronautas, render: (t0) => <Curva t0={t0} /> },
      { nombre: "Flotan", desde: T.astronautas, hasta: T.aire, render: (t0) => <Flotan t0={t0} /> },
      { nombre: "Motores", desde: T.aire, hasta: T.velocidad2, render: (t0) => <Motores t0={t0} /> },
      { nombre: "Velocidad", desde: T.velocidad2, hasta: T.eso, render: (t0) => <Velocidad t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Gravedad allí arriba: ~90 %", T.fuerte, T.cayendo, C.yellow],
      ["Cae de lado a 28.000 km/h", T.hora, T.eso, C.yellow],
    ]}
    tics={[0.6, T.nunca, T.hora]}
  />
);

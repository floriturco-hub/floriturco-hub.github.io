import narracion from "../../guion/platanoradiactivo/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Alarmas,
  Bucle,
  Cierre,
  Dosis,
  Gancho,
  Potasio,
  T,
} from "./Escenas";

export const DURACION_PLATANORADIACTIVO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PlatanoRadiactivo: React.FC = () => (
  <Short
    carpeta="platanoradiactivo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cada, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.cada, hasta: T.potasio, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Potasio", desde: T.potasio, hasta: T.recibes, render: (t0) => <Potasio t0={t0} /> },
      { nombre: "Dosis", desde: T.recibes, hasta: T.yp, render: (t0) => <Dosis t0={t0} /> },
      { nombre: "Alarmas", desde: T.yp, hasta: T.eso, render: (t0) => <Alarmas t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Potasio 40", T.potasio, T.recibes, C.yellow],
      ["Alarma en el puerto", T.camiones, T.eso, C.red],
    ]}
    tics={[0.6, T.naturaleza, T.cientificos, T.detectores]}
  />
);

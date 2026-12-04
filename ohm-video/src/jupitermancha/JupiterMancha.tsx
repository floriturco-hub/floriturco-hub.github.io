import narracion from "../../guion/jupitermancha/narracion.json";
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
  Edad,
  Encoge,
  Gancho,
  Gas,
  Remolino,
  T,
} from "./Escenas";

export const DURACION_JUPITERMANCHA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const JupiterMancha: React.FC = () => (
  <Short
    carpeta="jupitermancha"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.roja, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.roja, hasta: T.anticiclon, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Remolino", desde: T.anticiclon, hasta: T.doscientos, render: (t0) => <Remolino t0={t0} /> },
      { nombre: "Edad", desde: T.doscientos, hasta: T.tormentas, render: (t0) => <Edad t0={t0} /> },
      { nombre: "Gas", desde: T.tormentas, hasta: T.yp, render: (t0) => <Gas t0={t0} /> },
      { nombre: "Encoge", desde: T.yp, hasta: T.eso, render: (t0) => <Encoge t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["más grande que la Tierra", T.roja, T.anticiclon, C.red],
      ["un remolino gigante", T.anticiclon, T.doscientos, C.orange],
      ["siglos de tormenta", T.doscientos, T.tormentas, C.yellow],
      ["nada que la frene", T.tormentas, T.yp, C.cyan],
      ["se está encogiendo", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.tormenta, T.cuatrocientos, T.trescientos, T.siglos, T.cabe]}
  />
);

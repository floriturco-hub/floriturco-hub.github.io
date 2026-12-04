import narracion from "../../guion/estrellapolar/narracion.json";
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
  Eje,
  Gancho,
  Marinos,
  Vega,
  T,
} from "./Escenas";

export const DURACION_ESTRELLAPOLAR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const EstrellaPolar: React.FC = () => (
  <Short
    carpeta="estrellapolar"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.durante, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.durante, hasta: T.tierra, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Eje", desde: T.tierra, hasta: T.marineros, render: (t0) => <Eje t0={t0} /> },
      { nombre: "Marinos", desde: T.marineros, hasta: T.yp, render: (t0) => <Marinos t0={t0} /> },
      { nombre: "Vega", desde: T.yp, hasta: T.eso, render: (t0) => <Vega t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["todas giran menos una", T.durante, T.tierra, C.cyan],
      ["justo sobre el eje", T.tierra, T.marineros, C.yellow],
      ["la brújula del cielo", T.marineros, T.yp, C.orange],
      ["Vega será la próxima", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.giran, T.encima, T.norte, T.vega]}
  />
);

import narracion from "../../guion/maydaysos/narracion.json";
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
  NoSignifica,
  Origen,
  SOS,
  T,
} from "./Escenas";

export const DURACION_MAYDAYSOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MaydaySos: React.FC = () => (
  <Short
    carpeta="maydaysos"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.avion, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.avion, hasta: T.londres, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Origen", desde: T.londres, hasta: T.morse, render: (t0) => <Origen t0={t0} /> },
      { nombre: "SOS", desde: T.morse, hasta: T.yp, render: (t0) => <SOS t0={t0} /> },
      { nombre: "NoSignifica", desde: T.yp, hasta: T.eso, render: (t0) => <NoSignifica t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Del francés m'aidez", T.maidez, T.morse, C.yellow],
      ["SOS: fácil en Morse", T.puntos, T.eso, C.cyan],
    ]}
    tics={[0.6, T.maidez, T.facil]}
  />
);

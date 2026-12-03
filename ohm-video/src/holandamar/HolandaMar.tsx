import narracion from "../../guion/holandamar/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Barrera,
  Bombeo,
  Bucle,
  Cierre,
  Gancho,
  Polder,
  Tormenta,
  T,
} from "./Escenas";

export const DURACION_HOLANDAMAR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const HolandaMar: React.FC = () => (
  <Short
    carpeta="holandamar"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cuarta, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.cuarta, hasta: T.diques, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Polder", desde: T.diques, hasta: T.baja, render: (t0) => <Polder t0={t0} /> },
      { nombre: "Bombeo", desde: T.baja, hasta: T.anio, render: (t0) => <Bombeo t0={t0} /> },
      { nombre: "Tormenta", desde: T.anio, hasta: T.yp, render: (t0) => <Tormenta t0={t0} /> },
      { nombre: "Barrera", desde: T.yp, hasta: T.eso, render: (t0) => <Barrera t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Molinos que sacan el agua", T.molinos, T.baja, C.cyan],
      ["1953: se rompen los diques", T.tormenta, T.yp, C.yellow],
    ]}
    tics={[0.6, T.polderes, T.solos]}
  />
);

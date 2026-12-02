import narracion from "../../guion/nazare/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Canon,
  Cierre,
  Corriente,
  Gancho,
  Record,
  Suman,
  T,
} from "./Escenas";

export const DURACION_NAZARE_OLAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const NazareOlas: React.FC = () => (
  <Short
    carpeta="nazare"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.portugal, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.portugal, hasta: T.canon, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Canon", desde: T.canon, hasta: T.rapido, render: (t0) => <Canon t0={t0} /> },
      { nombre: "Suman", desde: T.rapido, hasta: T.corriente, render: (t0) => <Suman t0={t0} /> },
      { nombre: "Corriente", desde: T.corriente, hasta: T.record2, render: (t0) => <Corriente t0={t0} /> },
      { nombre: "Record", desde: T.record2, hasta: T.eso, render: (t0) => <Record t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Cañón submarino: las olas se suman", T.suman, T.corriente, C.cyan],
      ["Récord: 26 metros", T.veintiseis, T.eso, C.yellow],
    ]}
    tics={[0.6, T.playa, T.veintiseis]}
  />
);

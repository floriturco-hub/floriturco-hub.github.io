import narracion from "../../guion/pinagelatina/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bromelina,
  Bucle,
  Cierre,
  Gancho,
  Lata,
  Otras,
  RedEscena,
  T,
} from "./Escenas";

export const DURACION_PINA_GELATINA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PinaGelatina: React.FC = () => (
  <Short
    carpeta="pinagelatina"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.fresca, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.fresca, hasta: T.red, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "RedEscena", desde: T.red, hasta: T.bromelina, render: (t0) => <RedEscena t0={t0} /> },
      { nombre: "Bromelina", desde: T.bromelina, hasta: T.kiwi, render: (t0) => <Bromelina t0={t0} /> },
      { nombre: "Otras", desde: T.kiwi, hasta: T.lata2, render: (t0) => <Otras t0={t0} /> },
      { nombre: "Lata", desde: T.lata2, hasta: T.con2, render: (t0) => <Lata t0={t0} /> },
      { nombre: "Cierre", desde: T.con2, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Bromelina corta proteínas", T.bromelina, T.kiwi, C.yellow],
      ["El calor la destruye", T.destruye, T.con2, C.cyan],
    ]}
    tics={[0.6, T.trocitos, T.destruye]}
  />
);

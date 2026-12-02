import narracion from "../../guion/tintae/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bateria,
  Bucle,
  Capsulas,
  Cierre,
  Electrodo,
  Gancho,
  Particulas2,
  Refleja,
  T,
} from "./Escenas";

export const DURACION_TINTA_ELECTRONICA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TintaElectronica: React.FC = () => (
  <Short
    carpeta="tintae"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.lectores, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.lectores, hasta: T.propia, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Capsulas", desde: T.propia, hasta: T.blancas, render: (t0) => <Capsulas t0={t0} /> },
      { nombre: "Particulas2", desde: T.blancas, hasta: T.electrodo, render: (t0) => <Particulas2 t0={t0} /> },
      { nombre: "Electrodo", desde: T.electrodo, hasta: T.refleja, render: (t0) => <Electrodo t0={t0} /> },
      { nombre: "Refleja", desde: T.refleja, hasta: T.bateria2, render: (t0) => <Refleja t0={t0} /> },
      { nombre: "Bateria", desde: T.bateria2, hasta: T.eso, render: (t0) => <Bateria t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Partículas blancas y negras", T.negativa, T.electrodo, C.cyan],
      ["Solo gasta al pasar página", T.pagina, T.eso, C.yellow],
    ]}
    tics={[0.6, T.letras, T.pagina]}
  />
);

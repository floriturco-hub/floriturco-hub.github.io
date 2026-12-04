import narracion from "../../guion/jabonlimpia/narracion.json";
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
  Frotar,
  Gancho,
  Micelas,
  Molecula,
  Virus,
  T,
} from "./Escenas";

export const DURACION_JABONLIMPIA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const JabonLimpia: React.FC = () => (
  <Short
    carpeta="jabonlimpia"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.agua, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.agua, hasta: T.molecula, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Molecula", desde: T.molecula, hasta: T.frotarte, render: (t0) => <Molecula t0={t0} /> },
      { nombre: "Frotar", desde: T.frotarte, hasta: T.bolitas, render: (t0) => <Frotar t0={t0} /> },
      { nombre: "Micelas", desde: T.bolitas, hasta: T.yp, render: (t0) => <Micelas t0={t0} /> },
      { nombre: "Virus", desde: T.yp, hasta: T.eso, render: (t0) => <Virus t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["el agua sola no basta", T.agua, T.molecula, C.cyan],
      ["dos extremos", T.molecula, T.frotarte, C.yellow],
      ["atrapando la grasa", T.frotarte, T.bolitas, C.orange],
      ["micelas", T.bolitas, T.yp, C.purple],
      ["rompe la envoltura", T.yp, T.eso, C.red],
    ]}
    tics={[0.6, T.enseguida, T.cabeza, T.clavan, T.micelas, T.rompe]}
  />
);

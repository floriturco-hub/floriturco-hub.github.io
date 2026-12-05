import narracion from "../../guion/dientessensibles/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Unapunzada,
  E1Ladentina,
  E2Tubosalair,
  E3Taparocalm,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_DIENTESSENSIBLES_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const DientesSensibles: React.FC = () => (
  <Short
    carpeta="dientessensibles"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.frio, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Unapunzada", desde: T.frio, hasta: T.esmalte, render: (t0) => <E0Unapunzada t0={t0} /> },
      { nombre: "E1Ladentina", desde: T.esmalte, hasta: T.encia, render: (t0) => <E1Ladentina t0={t0} /> },
      { nombre: "E2Tubosalair", desde: T.encia, hasta: T.yp, render: (t0) => <E2Tubosalair t0={t0} /> },
      { nombre: "E3Taparocalm", desde: T.yp, hasta: T.eso, render: (t0) => <E3Taparocalm t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["una punzada", T.frio, T.esmalte, C.purpleLight],
      ["la dentina", T.esmalte, T.encia, C.yellow],
      ["tubos al aire", T.encia, T.yp, C.cyan],
      ["tapar o calmar", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.punzada, T.nervio, T.golpe, T.potasio]}
  />
);

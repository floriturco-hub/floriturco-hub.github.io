import narracion from "../../guion/polvopiel/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Pielmuerta,
  E1Sisoltamos,
  E2Vienedefue,
  E3Unpocodeto,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_POLVOPIEL_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PolvoPiel: React.FC = () => (
  <Short
    carpeta="polvopiel"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.escuchaste, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Pielmuerta", desde: T.escuchaste, hasta: T.millones, render: (t0) => <E0Pielmuerta t0={t0} /> },
      { nombre: "E1Sisoltamos", desde: T.millones, hasta: T.sesenta, render: (t0) => <E1Sisoltamos t0={t0} /> },
      { nombre: "E2Vienedefue", desde: T.sesenta, hasta: T.yp, render: (t0) => <E2Vienedefue t0={t0} /> },
      { nombre: "E3Unpocodeto", desde: T.yp, hasta: T.eso, render: (t0) => <E3Unpocodeto t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["¿piel muerta?", T.escuchaste, T.millones, C.purpleLight],
      ["sí soltamos piel", T.millones, T.sesenta, C.yellow],
      ["viene de fuera", T.sesenta, T.yp, C.cyan],
      ["un poco de todo", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.muerta, T.cientos, T.ventanas, T.algo]}
  />
);

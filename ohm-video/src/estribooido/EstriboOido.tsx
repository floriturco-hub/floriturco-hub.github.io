import narracion from "../../guion/estribooido/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E03milimetro,
  E1Elestribo,
  E2Unapalanca,
  E3Yanaceadul,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_ESTRIBOOIDO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const EstriboOido: React.FC = () => (
  <Short
    carpeta="estribooido"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.milimetros, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E03milimetro", desde: T.milimetros, hasta: T.estribo, render: (t0) => <E03milimetro t0={t0} /> },
      { nombre: "E1Elestribo", desde: T.estribo, hasta: T.palanca, render: (t0) => <E1Elestribo t0={t0} /> },
      { nombre: "E2Unapalanca", desde: T.palanca, hasta: T.yp, render: (t0) => <E2Unapalanca t0={t0} /> },
      { nombre: "E3Yanaceadul", desde: T.yp, hasta: T.eso, render: (t0) => <E3Yanaceadul t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["3 milímetros", T.milimetros, T.estribo, C.purple],
      ["el estribo", T.estribo, T.palanca, C.yellow],
      ["una palanca", T.palanca, T.yp, C.cyan],
      ["ya nace adulto", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.oido, T.martillo, T.coclea, T.crece]}
  />
);

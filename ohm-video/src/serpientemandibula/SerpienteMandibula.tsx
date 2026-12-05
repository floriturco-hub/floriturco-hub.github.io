import narracion from "../../guion/serpientemandibula/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Masancho,
  E1Nosedesenc,
  E2Cuerpoelas,
  E3Unesnorque,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_SERPIENTEMANDIBULA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SerpienteMandibula: React.FC = () => (
  <Short
    carpeta="serpientemandibula"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.piton, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Masancho", desde: T.piton, hasta: T.mito, render: (t0) => <E0Masancho t0={t0} /> },
      { nombre: "E1Nosedesenc", desde: T.mito, hasta: T.costillas, render: (t0) => <E1Nosedesenc t0={t0} /> },
      { nombre: "E2Cuerpoelas", desde: T.costillas, hasta: T.yp, render: (t0) => <E2Cuerpoelas t0={t0} /> },
      { nombre: "E3Unesnorque", desde: T.yp, hasta: T.eso, render: (t0) => <E3Unesnorque t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["más ancho", T.piton, T.mito, C.purpleLight],
      ["no se desencaja", T.mito, T.costillas, C.yellow],
      ["cuerpo elástico", T.costillas, T.yp, C.cyan],
      ["un esnórquel", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.ancho, T.ligamentos, T.caminara, T.buceo]}
  />
);

import narracion from "../../guion/mosquitozumbido/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Elpitido,
  E1Susalas,
  E2Teencuentr,
  E3Undueto,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_MOSQUITOZUMBIDO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MosquitoZumbido: React.FC = () => (
  <Short
    carpeta="mosquitozumbido"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.pitido, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Elpitido", desde: T.pitido, hasta: T.boca, render: (t0) => <E0Elpitido t0={t0} /> },
      { nombre: "E1Susalas", desde: T.boca, hasta: T.cara, render: (t0) => <E1Susalas t0={t0} /> },
      { nombre: "E2Teencuentr", desde: T.cara, hasta: T.yp, render: (t0) => <E2Teencuentr t0={t0} /> },
      { nombre: "E3Undueto", desde: T.yp, hasta: T.eso, render: (t0) => <E3Undueto t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["el pitido", T.pitido, T.boca, C.purpleLight],
      ["sus alas", T.boca, T.cara, C.yellow],
      ["te encuentra", T.cara, T.yp, C.cyan],
      ["un dueto", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.oscuridad, T.seiscientas, T.hembras, T.vuelo]}
  />
);

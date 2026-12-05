import narracion from "../../guion/espejoplata/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Unvidrio,
  E1Unacapadem,
  E2Electrones,
  E3Mercurio,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_ESPEJOPLATA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const EspejoPlata: React.FC = () => (
  <Short
    carpeta="espejoplata"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.vidrio, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Unvidrio", desde: T.vidrio, hasta: T.detras, render: (t0) => <E0Unvidrio t0={t0} /> },
      { nombre: "E1Unacapadem", desde: T.detras, hasta: T.electrones, render: (t0) => <E1Unacapadem t0={t0} /> },
      { nombre: "E2Electrones", desde: T.electrones, hasta: T.yp, render: (t0) => <E2Electrones t0={t0} /> },
      { nombre: "E3Mercurio", desde: T.yp, hasta: T.eso, render: (t0) => <E3Mercurio t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["un vidrio", T.vidrio, T.detras, C.purpleLight],
      ["una capa de metal", T.detras, T.electrones, C.yellow],
      ["electrones", T.electrones, T.yp, C.cyan],
      ["mercurio", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.imagen, T.millonesimas, T.aleman, T.vapores]}
  />
);

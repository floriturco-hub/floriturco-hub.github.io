import narracion from "../../guion/chernobil/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Laexplosio,
  E1Zonadeexcl,
  E2Sinhumanos,
  E3Hongosnegr,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_CHERNOBIL_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Chernobil: React.FC = () => (
  <Short
    carpeta="chernobil"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.reactor, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Laexplosio", desde: T.reactor, hasta: T.exclusion, render: (t0) => <E0Laexplosio t0={t0} /> },
      { nombre: "E1Zonadeexcl", desde: T.exclusion, hasta: T.radiacion, render: (t0) => <E1Zonadeexcl t0={t0} /> },
      { nombre: "E2Sinhumanos", desde: T.radiacion, hasta: T.yp, render: (t0) => <E2Sinhumanos t0={t0} /> },
      { nombre: "E3Hongosnegr", desde: T.yp, hasta: T.eso, render: (t0) => <E3Hongosnegr t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["la explosión", T.reactor, T.exclusion, C.purpleLight],
      ["zona de exclusión", T.exclusion, T.radiacion, C.yellow],
      ["sin humanos", T.radiacion, T.yp, C.cyan],
      ["hongos negros", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.ucrania, T.lobos, T.bosque, T.melanina]}
  />
);

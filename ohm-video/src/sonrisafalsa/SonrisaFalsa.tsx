import narracion from "../../guion/sonrisafalsa/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Aproposito,
  E1Duchenne,
  E2Unonoobede,
  E3Miralosojo,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_SONRISAFALSA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SonrisaFalsa: React.FC = () => (
  <Short
    carpeta="sonrisafalsa"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.foto, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Aproposito", desde: T.foto, hasta: T.duchenne, render: (t0) => <E0Aproposito t0={t0} /> },
      { nombre: "E1Duchenne", desde: T.duchenne, hasta: T.comisuras, render: (t0) => <E1Duchenne t0={t0} /> },
      { nombre: "E2Unonoobede", desde: T.comisuras, hasta: T.yp, render: (t0) => <E2Unonoobede t0={t0} /> },
      { nombre: "E3Miralosojo", desde: T.yp, hasta: T.eso, render: (t0) => <E3Miralosojo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["a propósito", T.foto, T.duchenne, C.purpleLight],
      ["Duchenne", T.duchenne, T.comisuras, C.yellow],
      ["uno no obedece", T.comisuras, T.yp, C.cyan],
      ["mira los ojos", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.fingir, T.dos, T.real, T.gallo]}
  />
);

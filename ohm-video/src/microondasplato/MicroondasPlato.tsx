import narracion from "../../guion/microondasplato/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Amanchas,
  E1Ondasquere,
  E2Puntosfijo,
  E3Elchocolat,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_MICROONDASPLATO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MicroondasPlato: React.FC = () => (
  <Short
    carpeta="microondasplato"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.helada, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Amanchas", desde: T.helada, hasta: T.rebotan, render: (t0) => <E0Amanchas t0={t0} /> },
      { nombre: "E1Ondasquere", desde: T.rebotan, hasta: T.quietos, render: (t0) => <E1Ondasquere t0={t0} /> },
      { nombre: "E2Puntosfijo", desde: T.quietos, hasta: T.yp, render: (t0) => <E2Puntosfijo t0={t0} /> },
      { nombre: "E3Elchocolat", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elchocolat t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["a manchas", T.helada, T.rebotan, C.purpleLight],
      ["ondas que rebotan", T.rebotan, T.quietos, C.yellow],
      ["puntos fijos", T.quietos, T.yp, C.cyan],
      ["el chocolate", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.quemada, T.cancelan, T.reparte, T.frecuencia]}
  />
);

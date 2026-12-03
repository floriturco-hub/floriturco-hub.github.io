import narracion from "../../guion/cielooscuro/narracion.json";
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
  Edad,
  Expande,
  Gancho,
  Paradoja,
  Poe,
  T,
} from "./Escenas";

export const DURACION_CIELOOSCURO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CieloOscuro: React.FC = () => (
  <Short
    carpeta="cielooscuro"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.siglos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.siglos, hasta: T.infinito, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Paradoja", desde: T.infinito, hasta: T.edad, render: (t0) => <Paradoja t0={t0} /> },
      { nombre: "Edad", desde: T.edad, hasta: T.expande, render: (t0) => <Edad t0={t0} /> },
      { nombre: "Expande", desde: T.expande, hasta: T.yp, render: (t0) => <Expande t0={t0} /> },
      { nombre: "Poe", desde: T.yp, hasta: T.eso, render: (t0) => <Poe t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Paradoja de Olbers", T.olbers, T.edad, C.yellow],
      ["Edad finita y universo en expansión", T.trece, T.yp, C.cyan],
    ]}
    tics={[0.6, T.cielo, T.poe]}
  />
);

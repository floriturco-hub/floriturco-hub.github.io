import narracion from "../../guion/perroladea/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Vozaguda,
  E1Ubicarelso,
  E2Vertelacar,
  E3Prestanate,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PERROLADEA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PerroLadea: React.FC = () => (
  <Short
    carpeta="perroladea"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.aguda, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Vozaguda", desde: T.aguda, hasta: T.ideas, render: (t0) => <E0Vozaguda t0={t0} /> },
      { nombre: "E1Ubicarelso", desde: T.ideas, hasta: T.hocico, render: (t0) => <E1Ubicarelso t0={t0} /> },
      { nombre: "E2Vertelacar", desde: T.hocico, hasta: T.yp, render: (t0) => <E2Vertelacar t0={t0} /> },
      { nombre: "E3Prestanate", desde: T.yp, hasta: T.eso, render: (t0) => <E3Prestanate t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["voz aguda", T.aguda, T.ideas, C.purpleLight],
      ["ubicar el sonido", T.ideas, T.hocico, C.yellow],
      ["verte la cara", T.hocico, T.yp, C.cyan],
      ["prestan atención", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.inclina, T.oreja, T.veintidos, T.atencion]}
  />
);

import narracion from "../../guion/ratarisa/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Chillidosd,
  E1Ultrasonid,
  E2Cosquillas,
  E3Pidenmas,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_RATARISA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const RataRisa: React.FC = () => (
  <Short
    carpeta="ratarisa"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.barriga, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Chillidosd", desde: T.barriga, hasta: T.panksepp, render: (t0) => <E0Chillidosd t0={t0} /> },
      { nombre: "E1Ultrasonid", desde: T.panksepp, hasta: T.juegan, render: (t0) => <E1Ultrasonid t0={t0} /> },
      { nombre: "E2Cosquillas", desde: T.juegan, hasta: T.yp, render: (t0) => <E2Cosquillas t0={t0} /> },
      { nombre: "E3Pidenmas", desde: T.yp, hasta: T.eso, render: (t0) => <E3Pidenmas t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["chillidos de alegría", T.barriga, T.panksepp, C.purpleLight],
      ["ultrasonidos", T.panksepp, T.juegan, C.yellow],
      ["cosquillas", T.juegan, T.yp, C.cyan],
      ["piden más", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.alegria, T.aparato, T.asustadas, T.saltan]}
  />
);

import narracion from "../../guion/tsunamivelocidad/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Enaltamar,
  E1Comonace,
  E2Unaviondea,
  E3Elvalle,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_TSUNAMIVELOCIDAD_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TsunamiVelocidad: React.FC = () => (
  <Short
    carpeta="tsunamivelocidad"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.barco, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Enaltamar", desde: T.barco, hasta: T.terremoto, render: (t0) => <E0Enaltamar t0={t0} /> },
      { nombre: "E1Comonace", desde: T.terremoto, hasta: T.metro, render: (t0) => <E1Comonace t0={t0} /> },
      { nombre: "E2Unaviondea", desde: T.metro, hasta: T.yp, render: (t0) => <E2Unaviondea t0={t0} /> },
      { nombre: "E3Elvalle", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elvalle t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["en alta mar", T.barco, T.terremoto, C.purpleLight],
      ["cómo nace", T.terremoto, T.metro, C.yellow],
      ["un avión de agua", T.metro, T.yp, C.cyan],
      ["el valle", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.notarlo, T.columna, T.decenas, T.alto]}
  />
);

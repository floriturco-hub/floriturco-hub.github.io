import narracion from "../../guion/titanicinsumergible/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Nidios,
  E116comparti,
  E2Porarriba,
  E3Laprensa,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_TITANICINSUMERGIBLE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TitanicInsumergible: React.FC = () => (
  <Short
    carpeta="titanicinsumergible"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.frase, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Nidios", desde: T.frase, hasta: T.dieciseis, render: (t0) => <E0Nidios t0={t0} /> },
      { nombre: "E116comparti", desde: T.dieciseis, hasta: T.mamparos, render: (t0) => <E116comparti t0={t0} /> },
      { nombre: "E2Porarriba", desde: T.mamparos, hasta: T.yp, render: (t0) => <E2Porarriba t0={t0} /> },
      { nombre: "E3Laprensa", desde: T.yp, hasta: T.eso, render: (t0) => <E3Laprensa t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["ni Dios", T.frase, T.dieciseis, C.purpleLight],
      ["16 compartimentos", T.dieciseis, T.mamparos, C.yellow],
      ["por arriba", T.mamparos, T.yp, C.cyan],
      ["la prensa", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.dios, T.cinco, T.mitad, T.leyenda]}
  />
);

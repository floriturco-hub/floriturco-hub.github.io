import narracion from "../../guion/osohiberna/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E05meses,
  E1Acamaralen,
  E2Recicla,
  E3Astronauta,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_OSOHIBERNA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const OsoHiberna: React.FC = () => (
  <Short
    carpeta="osohiberna"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.hibernacion, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E05meses", desde: T.hibernacion, hasta: T.corazon, render: (t0) => <E05meses t0={t0} /> },
      { nombre: "E1Acamaralen", desde: T.corazon, hasta: T.urea, render: (t0) => <E1Acamaralen t0={t0} /> },
      { nombre: "E2Recicla", desde: T.urea, hasta: T.yp, render: (t0) => <E2Recicla t0={t0} /> },
      { nombre: "E3Astronauta", desde: T.yp, hasta: T.eso, render: (t0) => <E3Astronauta t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["5 meses", T.hibernacion, T.corazon, C.purpleLight],
      ["a cámara lenta", T.corazon, T.urea, C.yellow],
      ["recicla", T.urea, T.yp, C.cyan],
      ["astronautas", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.cinco, T.grasa, T.musculo, T.largos]}
  />
);

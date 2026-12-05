import narracion from "../../guion/dinosaurioplumas/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Escamas,
  E1Fosilescon,
  E2Elvelocirr,
  E3Lasaves,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_DINOSAURIOPLUMAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const DinosaurioPlumas: React.FC = () => (
  <Short
    carpeta="dinosaurioplumas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.peliculas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Escamas", desde: T.peliculas, hasta: T.noventa, render: (t0) => <E0Escamas t0={t0} /> },
      { nombre: "E1Fosilescon", desde: T.noventa, hasta: T.velocirraptor, render: (t0) => <E1Fosilescon t0={t0} /> },
      { nombre: "E2Elvelocirr", desde: T.velocirraptor, hasta: T.yp, render: (t0) => <E2Elvelocirr t0={t0} /> },
      { nombre: "E3Lasaves", desde: T.yp, hasta: T.eso, render: (t0) => <E3Lasaves t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["¿escamas?", T.peliculas, T.noventa, C.purpleLight],
      ["fósiles con plumas", T.noventa, T.velocirraptor, C.yellow],
      ["el velocirraptor", T.velocirraptor, T.yp, C.cyan],
      ["las aves", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.escamosa, T.plumas, T.pareja, T.tiranosaurio]}
  />
);

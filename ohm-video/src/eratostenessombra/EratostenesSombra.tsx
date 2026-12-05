import narracion from "../../guion/eratostenessombra/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Sinsalirde,
  E1Elpozo,
  E2Lasombra,
  E3Casiexacto,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_ERATOSTENESSOMBRA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const EratostenesSombra: React.FC = () => (
  <Short
    carpeta="eratostenessombra"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.griego, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Sinsalirde", desde: T.griego, hasta: T.eratostenes, render: (t0) => <E0Sinsalirde t0={t0} /> },
      { nombre: "E1Elpozo", desde: T.eratostenes, hasta: T.alejandria, render: (t0) => <E1Elpozo t0={t0} /> },
      { nombre: "E2Lasombra", desde: T.alejandria, hasta: T.yp, render: (t0) => <E2Lasombra t0={t0} /> },
      { nombre: "E3Casiexacto", desde: T.yp, hasta: T.eso, render: (t0) => <E3Casiexacto t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["sin salir de Egipto", T.griego, T.eratostenes, C.purpleLight],
      ["el pozo", T.eratostenes, T.alejandria, C.yellow],
      ["la sombra", T.alejandria, T.yp, C.cyan],
      ["casi exacto", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.egipto, T.pozo, T.veces, T.quince]}
  />
);

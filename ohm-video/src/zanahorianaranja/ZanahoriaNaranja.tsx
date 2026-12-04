import narracion from "../../guion/zanahorianaranja/narracion.json";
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
  Color,
  Europa,
  Gancho,
  Mito,
  Origen,
  T,
} from "./Escenas";

export const DURACION_ZANAHORIANARANJA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ZanahoriaNaranja: React.FC = () => (
  <Short
    carpeta="zanahorianaranja"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.primeras, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.primeras, hasta: T.cultivo, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Origen", desde: T.cultivo, hasta: T.selecciono, render: (t0) => <Origen t0={t0} /> },
      { nombre: "Europa", desde: T.selecciono, hasta: T.betacaroteno, render: (t0) => <Europa t0={t0} /> },
      { nombre: "Color", desde: T.betacaroteno, hasta: T.yp, render: (t0) => <Color t0={t0} /> },
      { nombre: "Mito", desde: T.yp, hasta: T.eso, render: (t0) => <Mito t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["moradas y amarillas", T.primeras, T.cultivo, C.purple],
      ["el origen", T.cultivo, T.selecciono, C.yellow],
      ["la naranja europea", T.selecciono, T.betacaroteno, C.orange],
      ["el color", T.betacaroteno, T.yp, C.cyan],
      ["el mito de Orange", T.yp, T.eso, C.red],
    ]}
    tics={[0.6, T.moradas, T.afganistan, T.dulces, T.vitamina, T.pruebas]}
  />
);

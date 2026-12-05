import narracion from "../../guion/rayotemperatura/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E030000grado,
  E1Cincosoles,
  E2Uncanalfin,
  E3Fulguritas,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_RAYOTEMPERATURA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const RayoTemperatura: React.FC = () => (
  <Short
    carpeta="rayotemperatura"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.fraccion, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E030000grado", desde: T.fraccion, hasta: T.superficie, render: (t0) => <E030000grado t0={t0} /> },
      { nombre: "E1Cincosoles", desde: T.superficie, hasta: T.corriente, render: (t0) => <E1Cincosoles t0={t0} /> },
      { nombre: "E2Uncanalfin", desde: T.corriente, hasta: T.yp, render: (t0) => <E2Uncanalfin t0={t0} /> },
      { nombre: "E3Fulguritas", desde: T.yp, hasta: T.eso, render: (t0) => <E3Fulguritas t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["30.000 grados", T.fraccion, T.superficie, C.purpleLight],
      ["cinco soles", T.superficie, T.corriente, C.yellow],
      ["un canal fino", T.corriente, T.yp, C.cyan],
      ["fulguritas", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.treinta, T.cinco, T.trueno, T.fulguritas]}
  />
);

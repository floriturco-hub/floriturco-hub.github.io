import narracion from "../../guion/salmonrio/narracion.json";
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
  Gancho,
  Iman,
  Olor,
  Vuelve,
  T,
} from "./Escenas";

export const DURACION_SALMONRIO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SalmonRio: React.FC = () => (
  <Short
    carpeta="salmonrio"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.salmon, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.salmon, hasta: T.joven, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Olor", desde: T.joven, hasta: T.anos, render: (t0) => <Olor t0={t0} /> },
      { nombre: "Vuelve", desde: T.anos, hasta: T.ym, render: (t0) => <Vuelve t0={t0} /> },
      { nombre: "Iman", desde: T.ym, hasta: T.eso, render: (t0) => <Iman t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Reconoce el olor de su río", T.reconoce, T.ym, C.cyan],
      ["Usa el campo magnético", T.magnetico, T.eso, C.yellow],
    ]}
    tics={[0.6, T.olor, T.magnetico]}
  />
);

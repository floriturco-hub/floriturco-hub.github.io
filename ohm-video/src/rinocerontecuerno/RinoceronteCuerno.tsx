import narracion from "../../guion/rinocerontecuerno/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Parecehues,
  E1Queratina,
  E2Crece,
  E3Unas,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_RINOCERONTECUERNO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const RinoceronteCuerno: React.FC = () => (
  <Short
    carpeta="rinocerontecuerno"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.roca, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Parecehues", desde: T.roca, hasta: T.queratina, render: (t0) => <E0Parecehues t0={t0} /> },
      { nombre: "E1Queratina", desde: T.queratina, hasta: T.craneo, render: (t0) => <E1Queratina t0={t0} /> },
      { nombre: "E2Crece", desde: T.craneo, hasta: T.yp, render: (t0) => <E2Crece t0={t0} /> },
      { nombre: "E3Unas", desde: T.yp, hasta: T.eso, render: (t0) => <E3Unas t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["parece hueso", T.roca, T.queratina, C.purpleLight],
      ["queratina", T.queratina, T.craneo, C.yellow],
      ["crece", T.craneo, T.yp, C.cyan],
      ["uñas", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.cazan, T.fibras, T.escarbar, T.extingue]}
  />
);

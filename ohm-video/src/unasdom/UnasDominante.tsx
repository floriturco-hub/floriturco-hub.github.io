import narracion from "../../guion/unasdom/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bean,
  Bucle,
  Cierre,
  Dominante,
  Gancho,
  Pies,
  Razon,
  T,
} from "./Escenas";

export const DURACION_UNAS_DOMINANTE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const UnasDominante: React.FC = () => (
  <Short
    carpeta="unasdom"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.manos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.manos, hasta: T.medico, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Dominante", desde: T.medico, hasta: T.pies, render: (t0) => <Dominante t0={t0} /> },
      { nombre: "Pies", desde: T.pies, hasta: T.explicacion, render: (t0) => <Pies t0={t0} /> },
      { nombre: "Razon", desde: T.explicacion, hasta: T.medico2, render: (t0) => <Razon t0={t0} /> },
      { nombre: "Bean", desde: T.medico2, hasta: T.eso, render: (t0) => <Bean t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Mano dominante: crecen más rápido", T.dominante, T.pies, C.yellow],
      ["Más uso = más sangre en la raíz", T.raiz, T.medico2, C.red],
    ]}
    tics={[0.6, T.largos, T.nobel]}
  />
);

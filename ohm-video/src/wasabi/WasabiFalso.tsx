import narracion from "../../guion/wasabi/narracion.json";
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
  Falso,
  Gancho,
  Nariz,
  Ralla,
  Real,
  T,
} from "./Escenas";

export const DURACION_WASABI_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const WasabiFalso: React.FC = () => (
  <Short
    carpeta="wasabi"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.probablemente, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.probablemente, hasta: T.pasta, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Falso", desde: T.pasta, hasta: T.autentico, render: (t0) => <Falso t0={t0} /> },
      { nombre: "Real", desde: T.autentico, hasta: T.ralla, render: (t0) => <Real t0={t0} /> },
      { nombre: "Ralla", desde: T.ralla, hasta: T.sube, render: (t0) => <Ralla t0={t0} /> },
      { nombre: "Nariz", desde: T.sube, hasta: T.queda, render: (t0) => <Nariz t0={t0} /> },
      { nombre: "Cierre", desde: T.queda, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Rábano + colorante", T.colorante, T.autentico, C.yellow],
    ]}
    tics={[0.6, T.probablemente, T.ralla]}
  />
);

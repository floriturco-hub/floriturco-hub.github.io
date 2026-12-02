import narracion from "../../guion/apio/narracion.json";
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
  Digerir,
  Ganas,
  Gancho,
  Masticar,
  Tallo,
  T,
} from "./Escenas";

export const DURACION_APIO_CALORIAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ApioCalorias: React.FC = () => (
  <Short
    carpeta="apio"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.masticarlo, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.masticarlo, hasta: T.tallo, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Tallo", desde: T.tallo, hasta: T.digerir, render: (t0) => <Tallo t0={t0} /> },
      { nombre: "Digerir", desde: T.digerir, hasta: T.ganas, render: (t0) => <Digerir t0={t0} /> },
      { nombre: "Ganas", desde: T.ganas, hasta: T.masticarlo2, render: (t0) => <Ganas t0={t0} /> },
      { nombre: "Masticar", desde: T.masticarlo2, hasta: T.apio2, render: (t0) => <Masticar t0={t0} /> },
      { nombre: "Cierre", desde: T.apio2, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Digerir gasta ~10 %", T.diez, T.ganas, C.orange],
      ["Masticar: ~11 kcal por hora", T.once, T.apio2, C.yellow],
    ]}
    tics={[0.6, T.ningun, T.llega]}
  />
);

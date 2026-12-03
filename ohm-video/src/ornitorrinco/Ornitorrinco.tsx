import narracion from "../../guion/ornitorrinco/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Broma,
  Bucle,
  Cierre,
  Espolon,
  Gancho,
  Pico,
  T,
} from "./Escenas";

export const DURACION_ORNITORRINCO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Ornitorrinco: React.FC = () => (
  <Short
    carpeta="ornitorrinco"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.pico, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.pico, hasta: T.disecado, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Broma", desde: T.disecado, hasta: T.pezones, render: (t0) => <Broma t0={t0} /> },
      { nombre: "Pico", desde: T.pezones, hasta: T.yp, render: (t0) => <Pico t0={t0} /> },
      { nombre: "Espolon", desde: T.yp, hasta: T.eso, render: (t0) => <Espolon t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["¿UNA BROMA?", T.disecado, T.real, C.yellow],
      ["MAMÍFERO RARO", T.mamifero, T.pezones, C.orange],
      ["PICO ELÉCTRICO", T.blando, T.yp, C.cyan],
      ["ESPOLÓN", T.yp, T.eso, C.red],
    ]}
    tics={[0.6, T.real, T.electricas, T.espolon]}
  />
);

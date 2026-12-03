import narracion from "../../guion/nutriasmanos/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bolsa,
  Bucle,
  Cierre,
  Corriente,
  Gancho,
  Pelaje,
  T,
} from "./Escenas";

export const DURACION_NUTRIASMANOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const NutriasManos: React.FC = () => (
  <Short
    carpeta="nutriasmanos"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.marinas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.marinas, hasta: T.california, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Corriente", desde: T.california, hasta: T.grasa, render: (t0) => <Corriente t0={t0} /> },
      { nombre: "Pelaje", desde: T.grasa, hasta: T.yp, render: (t0) => <Pelaje t0={t0} /> },
      { nombre: "Bolsa", desde: T.yp, hasta: T.eso, render: (t0) => <Bolsa t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Agarradas para no separarse", T.agarran, T.grasa, C.cyan],
      ["Su piedra, bajo el brazo", T.piedra, T.eso, C.yellow],
    ]}
    tics={[0.6, T.cien, T.conchas]}
  />
);

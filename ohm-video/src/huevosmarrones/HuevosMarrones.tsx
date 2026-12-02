import narracion from "../../guion/huevosmarrones/narracion.json";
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
  Iguales,
  Oreja,
  Precio,
  Raza,
  T,
} from "./Escenas";

export const DURACION_HUEVOS_MARRONES_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const HuevosMarrones: React.FC = () => (
  <Short
    carpeta="huevosmarrones"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.pagan, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.pagan, hasta: T.color, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Raza", desde: T.color, hasta: T.nutrientes, render: (t0) => <Raza t0={t0} /> },
      { nombre: "Iguales", desde: T.nutrientes, hasta: T.cuestan, render: (t0) => <Iguales t0={t0} /> },
      { nombre: "Precio", desde: T.cuestan, hasta: T.oreja2, render: (t0) => <Precio t0={t0} /> },
      { nombre: "Oreja", desde: T.oreja2, hasta: T.huevos3, render: (t0) => <Oreja t0={t0} /> },
      { nombre: "Cierre", desde: T.huevos3, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["El color depende de la raza", T.raza, T.nutrientes, C.yellow],
      ["Orejuela roja: huevo marrón", T.roja, T.huevos3, C.yellow],
    ]}
    tics={[0.6, T.iguales, T.roja]}
  />
);

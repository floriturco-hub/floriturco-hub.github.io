import narracion from "../../guion/pezmemoria/narracion.json";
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
  Palanca,
  Reconocen,
  Sonido,
  Truco,
  T,
} from "./Escenas";

export const DURACION_PEZ_MEMORIA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PezMemoria: React.FC = () => (
  <Short
    carpeta="pezmemoria"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.dorado, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.dorado, hasta: T.experimentos, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Palanca", desde: T.experimentos, hasta: T.sonido, render: (t0) => <Palanca t0={t0} /> },
      { nombre: "Sonido", desde: T.sonido, hasta: T.formas, render: (t0) => <Sonido t0={t0} /> },
      { nombre: "Reconocen", desde: T.formas, hasta: T.truco2, render: (t0) => <Reconocen t0={t0} /> },
      { nombre: "Truco", desde: T.truco2, hasta: T.pez2, render: (t0) => <Truco t0={t0} /> },
      { nombre: "Cierre", desde: T.pez2, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Recordaban meses después", T.meses, T.formas, C.cyan],
      ["Peces que manejan un acuario", T.acuario, T.pez2, C.yellow],
    ]}
    tics={[0.6, T.justo, T.objetivo]}
  />
);

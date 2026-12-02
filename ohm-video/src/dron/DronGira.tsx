import narracion from "../../guion/dron/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Avanza,
  Bucle,
  Cancelan,
  Cierre,
  Empuja,
  Gancho,
  Gira,
  Par,
  T,
} from "./Escenas";

export const DURACION_DRON_GIRA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const DronGira: React.FC = () => (
  <Short
    carpeta="dron"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.avion, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.avion, hasta: T.empuja, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Empuja", desde: T.empuja, hasta: T.contrario, render: (t0) => <Empuja t0={t0} /> },
      { nombre: "Par", desde: T.contrario, hasta: T.vueltas, render: (t0) => <Par t0={t0} /> },
      { nombre: "Cancelan", desde: T.vueltas, hasta: T.avanzar, render: (t0) => <Cancelan t0={t0} /> },
      { nombre: "Avanza", desde: T.avanzar, hasta: T.girar2, render: (t0) => <Avanza t0={t0} /> },
      { nombre: "Gira", desde: T.girar2, hasta: T.asi, render: (t0) => <Gira t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["2 hélices en cada sentido", T.vueltas, T.avanzar, C.cyan],
      ["Girar: unas aceleran, otras frenan", T.acelera, T.asi, C.yellow],
    ]}
    tics={[0.6, T.cancelan, T.desequilibrio]}
  />
);

import narracion from "../../guion/arrozrecalentado/narracion.json";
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
  Esporas,
  Gancho,
  Microondas,
  Multiplican,
  Regla,
  Sindrome,
  T,
} from "./Escenas";

export const DURACION_ARROZ_RECALENTADO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ArrozRecalentado: React.FC = () => (
  <Short
    carpeta="arrozrecalentado"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cocinaste, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.cocinaste, hasta: T.crudo, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Esporas", desde: T.crudo, hasta: T.horas, render: (t0) => <Esporas t0={t0} /> },
      { nombre: "Multiplican", desde: T.horas, hasta: T.destruyen, render: (t0) => <Multiplican t0={t0} /> },
      { nombre: "Microondas", desde: T.destruyen, hasta: T.sindrome, render: (t0) => <Microondas t0={t0} /> },
      { nombre: "Sindrome", desde: T.sindrome, hasta: T.regla2, render: (t0) => <Sindrome t0={t0} /> },
      { nombre: "Regla", desde: T.regla2, hasta: T.si, render: (t0) => <Regla t0={t0} /> },
      { nombre: "Cierre", desde: T.si, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Las esporas aguantan la cocción", T.coccion, T.horas, C.yellow],
      ["Nevera antes de 1 hora", T.hora2, T.si, C.cyan],
    ]}
    tics={[0.6, T.toxinas, T.hora2]}
  />
);

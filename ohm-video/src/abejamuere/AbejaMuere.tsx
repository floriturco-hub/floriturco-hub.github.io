import narracion from "../../guion/abejamuere/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Alarma,
  Arranca,
  Avispa,
  Bucle,
  Cierre,
  Gancho,
  Insectos,
  Puas,
  T,
} from "./Escenas";

export const DURACION_ABEJA_MUERE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AbejaMuere: React.FC = () => (
  <Short
    carpeta="abejamuere"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.aguijon, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.aguijon, hasta: T.obrera, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Puas", desde: T.obrera, hasta: T.irse, render: (t0) => <Puas t0={t0} /> },
      { nombre: "Arranca", desde: T.irse, hasta: T.bombeando, render: (t0) => <Arranca t0={t0} /> },
      { nombre: "Alarma", desde: T.bombeando, hasta: T.avispas, render: (t0) => <Alarma t0={t0} /> },
      { nombre: "Avispa", desde: T.avispas, hasta: T.insectos, render: (t0) => <Avispa t0={t0} /> },
      { nombre: "Insectos", desde: T.insectos, hasta: T.eso, render: (t0) => <Insectos t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Púas que se traban", T.traban, T.irse, C.yellow],
      ["Caparazón duro: no se traba", T.caparazon, T.eso, C.cyan],
    ]}
    tics={[0.6, T.traban, T.arranca]}
  />
);

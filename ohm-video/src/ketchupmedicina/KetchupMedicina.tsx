import narracion from "../../guion/ketchupmedicina/narracion.json";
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
  Medico,
  Palabra,
  Pildoras,
  T,
} from "./Escenas";

export const DURACION_KETCHUPMEDICINA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const KetchupMedicina: React.FC = () => (
  <Short
    carpeta="ketchupmedicina"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.decada, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.decada, hasta: T.medico, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Medico", desde: T.medico, hasta: T.pildoras, render: (t0) => <Medico t0={t0} /> },
      { nombre: "Pildoras", desde: T.pildoras, hasta: T.yp, render: (t0) => <Pildoras t0={t0} /> },
      { nombre: "Palabra", desde: T.yp, hasta: T.eso, render: (t0) => <Palabra t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["ketchup en pastillas", T.decada, T.medico, C.red],
      ["el médico de Ohio", T.medico, T.pildoras, C.yellow],
      ["la fiebre del tomate", T.pildoras, T.yp, C.orange],
      ["el origen de la palabra", T.yp, T.eso, C.cyan],
    ]}
    tics={[0.6, T.pastillas, T.curaba, T.falsificaciones, T.pescado]}
  />
);

import narracion from "../../guion/semaforoespira/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Campo,
  Cierre,
  Consejo,
  Espira,
  Gancho,
  Motos,
  T,
} from "./Escenas";

export const DURACION_SEMAFORO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SemaforoSensor: React.FC = () => (
  <Short
    carpeta="semaforoespira"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cruces, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.cruces, hasta: T.asfalto, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Espira", desde: T.asfalto, hasta: T.corriente, render: (t0) => <Espira t0={t0} /> },
      { nombre: "Campo", desde: T.corriente, hasta: T.motos2, render: (t0) => <Campo t0={t0} /> },
      { nombre: "Motos", desde: T.motos2, hasta: T.conviene, render: (t0) => <Motos t0={t0} /> },
      { nombre: "Consejo", desde: T.conviene, hasta: T.asi, render: (t0) => <Consejo t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Espira inductiva", T.espira, T.corriente, C.yellow],
      ["Campo magnético", T.campo, T.motos2, C.cyan],
    ]}
    tics={[0.6, T.avisa, T.detecta]}
  />
);

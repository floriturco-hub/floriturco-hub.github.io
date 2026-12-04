import narracion from "../../guion/mariposasestomago/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Alarma,
  Bano,
  Bucle,
  Cierre,
  Gancho,
  Neuronas,
  Sangre,
  T,
} from "./Escenas";

export const DURACION_MARIPOSASESTOMAGO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MariposasEstomago: React.FC = () => (
  <Short
    carpeta="mariposasestomago"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.pones, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.pones, hasta: T.lucha, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Alarma", desde: T.lucha, hasta: T.desvia, render: (t0) => <Alarma t0={t0} /> },
      { nombre: "Sangre", desde: T.desvia, hasta: T.intestino, render: (t0) => <Sangre t0={t0} /> },
      { nombre: "Neuronas", desde: T.intestino, hasta: T.yp, render: (t0) => <Neuronas t0={t0} /> },
      { nombre: "Bano", desde: T.yp, hasta: T.eso, render: (t0) => <Bano t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["nervios y cosquilleo", T.pones, T.lucha, C.purple],
      ["lucha o huida", T.lucha, T.desvia, C.red],
      ["sangre fuera del estómago", T.desvia, T.intestino, C.orange],
      ["el segundo cerebro", T.intestino, T.yp, C.cyan],
      ["¿y las ganas de ir al baño?", T.yp, T.eso, C.yellow],
    ]}
    tics={[0.6, T.cosquilleo, T.adrenalina, T.aleteo, T.neuronas]}
  />
);

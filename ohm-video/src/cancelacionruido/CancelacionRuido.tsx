import narracion from "../../guion/cancelacionruido/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cancela,
  Cierre,
  Gancho,
  Onda,
  Opuesta,
  Voces,
  T,
} from "./Escenas";

export const DURACION_CANCELACIONRUIDO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CancelacionRuido: React.FC = () => (
  <Short
    carpeta="cancelacionruido"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.audifonos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.audifonos, hasta: T.sonido, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Onda", desde: T.sonido, hasta: T.cancelacion, render: (t0) => <Onda t0={t0} /> },
      { nombre: "Opuesta", desde: T.cancelacion, hasta: T.altavoz, render: (t0) => <Opuesta t0={t0} /> },
      { nombre: "Cancela", desde: T.altavoz, hasta: T.yp, render: (t0) => <Cancela t0={t0} /> },
      { nombre: "Voces", desde: T.yp, hasta: T.eso, render: (t0) => <Voces t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["silencio sin tapar", T.audifonos, T.sonido, C.purple],
      ["una onda de presión", T.sonido, T.cancelacion, C.cyan],
      ["la onda opuesta", T.cancelacion, T.altavoz, C.yellow],
      ["se cancelan", T.altavoz, T.yp, C.orange],
      ["graves sí, voces no tanto", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.rugido, T.sube, T.opuesta, T.cancelan, T.agudas]}
  />
);

import narracion from "../../guion/emojiorigen/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Telefonosj,
  E1Kurita,
  E2Dibujoylet,
  E3Elmuseo,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_EMOJIORIGEN_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const EmojiOrigen: React.FC = () => (
  <Short
    carpeta="emojiorigen"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.diario, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Telefonosj", desde: T.diario, hasta: T.noventa, render: (t0) => <E0Telefonosj t0={t0} /> },
      { nombre: "E1Kurita", desde: T.noventa, hasta: T.palabra, render: (t0) => <E1Kurita t0={t0} /> },
      { nombre: "E2Dibujoylet", desde: T.palabra, hasta: T.yp, render: (t0) => <E2Dibujoylet t0={t0} /> },
      { nombre: "E3Elmuseo", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elmuseo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["teléfonos japoneses", T.diario, T.noventa, C.purpleLight],
      ["Kurita", T.noventa, T.palabra, C.yellow],
      ["dibujo y letra", T.palabra, T.yp, C.cyan],
      ["el museo", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.japoneses, T.doce, T.casualidad, T.nueva]}
  />
);

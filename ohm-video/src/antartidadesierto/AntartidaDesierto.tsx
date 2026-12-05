import narracion from "../../guion/antartidadesierto/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Noeselsaha,
  E1Pocalluvia,
  E2Elmasgrand,
  E3Vallesseco,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_ANTARTIDADESIERTO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AntartidaDesierto: React.FC = () => (
  <Short
    carpeta="antartidadesierto"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.sahara, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Noeselsaha", desde: T.sahara, hasta: T.antartida, render: (t0) => <E0Noeselsaha t0={t0} /> },
      { nombre: "E1Pocalluvia", desde: T.antartida, hasta: T.interior, render: (t0) => <E1Pocalluvia t0={t0} /> },
      { nombre: "E2Elmasgrand", desde: T.interior, hasta: T.yp, render: (t0) => <E2Elmasgrand t0={t0} /> },
      { nombre: "E3Vallesseco", desde: T.yp, hasta: T.eso, render: (t0) => <E3Vallesseco t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["no es el Sahara", T.sahara, T.antartida, C.purpleLight],
      ["poca lluvia", T.antartida, T.interior, C.yellow],
      ["el más grande", T.interior, T.yp, C.cyan],
      ["Valles Secos", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.famoso, T.doscientos, T.australia, T.dos]}
  />
);

import narracion from "../../guion/loboluna/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Alalunalle,
  E1Noeslaluna,
  E2Paracomuni,
  E3Megafono,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_LOBOLUNA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LoboLuna: React.FC = () => (
  <Short
    carpeta="loboluna"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.dibujos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Alalunalle", desde: T.dibujos, hasta: T.estudios, render: (t0) => <E0Alalunalle t0={t0} /> },
      { nombre: "E1Noeslaluna", desde: T.estudios, hasta: T.cazar, render: (t0) => <E1Noeslaluna t0={t0} /> },
      { nombre: "E2Paracomuni", desde: T.cazar, hasta: T.yp, render: (t0) => <E2Paracomuni t0={t0} /> },
      { nombre: "E3Megafono", desde: T.yp, hasta: T.eso, render: (t0) => <E3Megafono t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["a la luna llena", T.dibujos, T.estudios, C.purpleLight],
      ["no es la luna", T.estudios, T.cazar, C.yellow],
      ["para comunicarse", T.cazar, T.yp, C.cyan],
      ["megáfono", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.llena, T.manada, T.diez, T.colinas]}
  />
);

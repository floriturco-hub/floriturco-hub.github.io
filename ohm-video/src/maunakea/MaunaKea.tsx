import narracion from "../../guion/maunakea/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Sobreelmar,
  E1Desdelabas,
  E2Masdediezm,
  E3Chimborazo,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_MAUNAKEA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MaunaKea: React.FC = () => (
  <Short
    carpeta="maunakea"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.nivel, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Sobreelmar", desde: T.nivel, hasta: T.base, render: (t0) => <E0Sobreelmar t0={t0} /> },
      { nombre: "E1Desdelabas", desde: T.base, hasta: T.diez, render: (t0) => <E1Desdelabas t0={t0} /> },
      { nombre: "E2Masdediezm", desde: T.diez, hasta: T.yp, render: (t0) => <E2Masdediezm t0={t0} /> },
      { nombre: "E3Chimborazo", desde: T.yp, hasta: T.eso, render: (t0) => <E3Chimborazo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["sobre el mar", T.nivel, T.base, C.purpleLight],
      ["desde la base", T.base, T.diez, C.yellow],
      ["más de diez mil", T.diez, T.yp, C.cyan],
      ["Chimborazo", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.cincuenta, T.profundidad, T.telescopios, T.estrellas]}
  />
);

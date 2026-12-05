import narracion from "../../guion/microondasinventor/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Unaccident,
  E1Percyspenc,
  E2Palomitas,
  E3Ungigante,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_MICROONDASINVENTOR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MicroondasInventor: React.FC = () => (
  <Short
    carpeta="microondasinventor"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.accidente, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Unaccident", desde: T.accidente, hasta: T.spencer, render: (t0) => <E0Unaccident t0={t0} /> },
      { nombre: "E1Percyspenc", desde: T.spencer, hasta: T.maiz, render: (t0) => <E1Percyspenc t0={t0} /> },
      { nombre: "E2Palomitas", desde: T.maiz, hasta: T.yp, render: (t0) => <E2Palomitas t0={t0} /> },
      { nombre: "E3Ungigante", desde: T.yp, hasta: T.eso, render: (t0) => <E3Ungigante t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["un accidente", T.accidente, T.spencer, C.purpleLight],
      ["Percy Spencer", T.spencer, T.maiz, C.yellow],
      ["palomitas", T.maiz, T.yp, C.cyan],
      ["un gigante", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.chocolate, T.bolsillo, T.agua, T.refrigerador]}
  />
);

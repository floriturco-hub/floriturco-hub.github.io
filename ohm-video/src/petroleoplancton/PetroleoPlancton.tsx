import narracion from "../../guion/petroleoplancton/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Restosdedi,
  E1Seresdimin,
  E2Millonesde,
  E3Planctonma,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PETROLEOPLANCTON_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PetroleoPlancton: React.FC = () => (
  <Short
    carpeta="petroleoplancton"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.anuncios, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Restosdedi", desde: T.anuncios, hasta: T.diminutos, render: (t0) => <E0Restosdedi t0={t0} /> },
      { nombre: "E1Seresdimin", desde: T.diminutos, hasta: T.millones, render: (t0) => <E1Seresdimin t0={t0} /> },
      { nombre: "E2Millonesde", desde: T.millones, hasta: T.yp, render: (t0) => <E2Millonesde t0={t0} /> },
      { nombre: "E3Planctonma", desde: T.yp, hasta: T.eso, render: (t0) => <E3Planctonma t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["restos de dinosaurio", T.anuncios, T.diminutos, C.purpleLight],
      ["seres diminutos", T.diminutos, T.millones, C.yellow],
      ["millones de años", T.millones, T.yp, C.cyan],
      ["plancton marino", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.restos, T.pudrirse, T.antiguos, T.aportaron]}
  />
);

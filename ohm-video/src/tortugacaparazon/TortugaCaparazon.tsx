import narracion from "../../guion/tortugacaparazon/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Comounacha,
  E1Suesquelet,
  E2Queratina,
  E3Siente,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_TORTUGACAPARAZON_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TortugaCaparazon: React.FC = () => (
  <Short
    carpeta="tortugacaparazon"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.dibujos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Comounacha", desde: T.dibujos, hasta: T.casa, render: (t0) => <E0Comounacha t0={t0} /> },
      { nombre: "E1Suesquelet", desde: T.casa, hasta: T.escamas, render: (t0) => <E1Suesquelet t0={t0} /> },
      { nombre: "E2Queratina", desde: T.escamas, hasta: T.yp, render: (t0) => <E2Queratina t0={t0} /> },
      { nombre: "E3Siente", desde: T.yp, hasta: T.eso, render: (t0) => <E3Siente t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["como una chaqueta", T.dibujos, T.casa, C.purpleLight],
      ["su esqueleto", T.casa, T.escamas, C.yellow],
      ["queratina", T.escamas, T.yp, C.cyan],
      ["siente", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.chaqueta, T.columna, T.arrancarte, T.caricias]}
  />
);

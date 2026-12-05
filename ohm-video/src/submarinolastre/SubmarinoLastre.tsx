import narracion from "../../guion/submarinolastre/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Untubodeac,
  E1Tanquesdel,
  E2Airecompri,
  E3Elpez,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_SUBMARINOLASTRE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SubmarinoLastre: React.FC = () => (
  <Short
    carpeta="submarinolastre"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.acero, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Untubodeac", desde: T.acero, hasta: T.casco, render: (t0) => <E0Untubodeac t0={t0} /> },
      { nombre: "E1Tanquesdel", desde: T.casco, hasta: T.comprimido, render: (t0) => <E1Tanquesdel t0={t0} /> },
      { nombre: "E2Airecompri", desde: T.comprimido, hasta: T.yp, render: (t0) => <E2Airecompri t0={t0} /> },
      { nombre: "E3Elpez", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elpez t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["un tubo de acero", T.acero, T.casco, C.purpleLight],
      ["tanques de lastre", T.casco, T.comprimido, C.yellow],
      ["aire comprimido", T.comprimido, T.yp, C.cyan],
      ["el pez", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.toneladas, T.hunde, T.equilibran, T.vejiga]}
  />
);

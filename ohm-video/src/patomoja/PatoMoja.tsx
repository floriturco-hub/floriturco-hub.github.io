import narracion from "../../guion/patomoja/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Elaguaresb,
  E1Aceite,
  E2Barbasdimi,
  E3Eljabon,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PATOMOJA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PatoMoja: React.FC = () => (
  <Short
    carpeta="patomoja"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.sumerge, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Elaguaresb", desde: T.sumerge, hasta: T.aceite, render: (t0) => <E0Elaguaresb t0={t0} /> },
      { nombre: "E1Aceite", desde: T.aceite, hasta: T.barbas, render: (t0) => <E1Aceite t0={t0} /> },
      { nombre: "E2Barbasdimi", desde: T.barbas, hasta: T.yp, render: (t0) => <E2Barbasdimi t0={t0} /> },
      { nombre: "E3Eljabon", desde: T.yp, hasta: T.eso, render: (t0) => <E3Eljabon t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["el agua resbala", T.sumerge, T.aceite, C.purpleLight],
      ["¿aceite?", T.aceite, T.barbas, C.yellow],
      ["barbas diminutas", T.barbas, T.yp, C.cyan],
      ["el jabón", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.gotas, T.forma, T.calientes, T.hundirse]}
  />
);

import narracion from "../../guion/jirafalengua/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Lenguaoscu,
  E1Protectors,
  E2Unamano,
  E3Espinas,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_JIRAFALENGUA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const JirafaLengua: React.FC = () => (
  <Short
    carpeta="jirafalengua"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.metro, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Lenguaoscu", desde: T.metro, hasta: T.doce, render: (t0) => <E0Lenguaoscu t0={t0} /> },
      { nombre: "E1Protectors", desde: T.doce, hasta: T.prensil, render: (t0) => <E1Protectors t0={t0} /> },
      { nombre: "E2Unamano", desde: T.prensil, hasta: T.yp, render: (t0) => <E2Unamano t0={t0} /> },
      { nombre: "E3Espinas", desde: T.yp, hasta: T.eso, render: (t0) => <E3Espinas t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["lengua oscura", T.metro, T.doce, C.purpleLight],
      ["protector solar", T.doce, T.prensil, C.yellow],
      ["una mano", T.prensil, T.yp, C.cyan],
      ["espinas", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.morado, T.quemaduras, T.saliva, T.envuelve]}
  />
);

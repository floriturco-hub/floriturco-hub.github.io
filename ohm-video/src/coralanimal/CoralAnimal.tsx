import narracion from "../../guion/coralanimal/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Arbustodep,
  E1Esunanimal,
  E2Arrecifes,
  E3Blanqueami,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_CORALANIMAL_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CoralAnimal: React.FC = () => (
  <Short
    carpeta="coralanimal"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.arbusto, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Arbustodep", desde: T.arbusto, hasta: T.animal, render: (t0) => <E0Arbustodep t0={t0} /> },
      { nombre: "E1Esunanimal", desde: T.animal, hasta: T.esqueleto, render: (t0) => <E1Esunanimal t0={t0} /> },
      { nombre: "E2Arrecifes", desde: T.esqueleto, hasta: T.yp, render: (t0) => <E2Arrecifes t0={t0} /> },
      { nombre: "E3Blanqueami", desde: T.yp, hasta: T.eso, render: (t0) => <E3Blanqueami t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["arbusto de piedra", T.arbusto, T.animal, C.purpleLight],
      ["es un animal", T.animal, T.esqueleto, C.yellow],
      ["arrecifes", T.esqueleto, T.yp, C.cyan],
      ["blanqueamiento", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.piedra, T.plancton, T.algas, T.hambre]}
  />
);

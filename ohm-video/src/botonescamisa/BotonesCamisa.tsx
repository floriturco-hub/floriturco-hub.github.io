import narracion from "../../guion/botonescamisa/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cierre,
  Costumbre,
  Criadas,
  Espadas,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_BOTONESCAMISA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const BotonesCamisa: React.FC = () => (
  <Short
    carpeta="botonescamisa"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.camisas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.camisas, hasta: T.prueba, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Criadas", desde: T.prueba, hasta: T.diestra, render: (t0) => <Criadas t0={t0} /> },
      { nombre: "Costumbre", desde: T.diestra, hasta: T.yp, render: (t0) => <Costumbre t0={t0} /> },
      { nombre: "Espadas", desde: T.yp, hasta: T.eso, render: (t0) => <Espadas t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Teoría de las criadas", T.conocida, T.yp, C.purple],
      ["Teoría de las espadas", T.desenvainaban, T.eso, C.yellow],
    ]}
    tics={[0.6, T.criadas, T.enganchaba]}
  />
);

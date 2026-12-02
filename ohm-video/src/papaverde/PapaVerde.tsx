import narracion from "../../guion/papaverde/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Alarma,
  Bucle,
  Cierre,
  Clorofila,
  Gancho,
  Pelar,
  Sintomas,
  Solanina,
  T,
} from "./Escenas";

export const DURACION_PAPA_VERDE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PapaVerde: React.FC = () => (
  <Short
    carpeta="papaverde"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.ventana, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.ventana, hasta: T.clorofila, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Clorofila", desde: T.clorofila, hasta: T.dano, render: (t0) => <Clorofila t0={t0} /> },
      { nombre: "Alarma", desde: T.dano, hasta: T.solanina, render: (t0) => <Alarma t0={t0} /> },
      { nombre: "Solanina", desde: T.solanina, hasta: T.cantidad, render: (t0) => <Solanina t0={t0} /> },
      { nombre: "Sintomas", desde: T.cantidad, hasta: T.pelar2, render: (t0) => <Sintomas t0={t0} /> },
      { nombre: "Pelar", desde: T.pelar2, hasta: T.eso, render: (t0) => <Pelar t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Solanina: amarga y tóxica", T.solanina, T.cantidad, C.red],
      ["Pela todo lo verde", T.quita, T.eso, C.yellow],
    ]}
    tics={[0.6, T.alarma, T.tirala]}
  />
);

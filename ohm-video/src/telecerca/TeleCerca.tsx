import narracion from "../../guion/telecerca/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Tequedaras,
  E1Solocansa,
  E2Miopia,
  E3Rayosx,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_TELECERCA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TeleCerca: React.FC = () => (
  <Short
    carpeta="telecerca"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.vida, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Tequedaras", desde: T.vida, hasta: T.dana, render: (t0) => <E0Tequedaras t0={t0} /> },
      { nombre: "E1Solocansa", desde: T.dana, hasta: T.ninos, render: (t0) => <E1Solocansa t0={t0} /> },
      { nombre: "E2Miopia", desde: T.ninos, hasta: T.yp, render: (t0) => <E2Miopia t0={t0} /> },
      { nombre: "E3Rayosx", desde: T.yp, hasta: T.eso, render: (t0) => <E3Rayosx t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["te quedarás ciego", T.vida, T.dana, C.purpleLight],
      ["solo cansa", T.dana, T.ninos, C.yellow],
      ["miopía", T.ninos, T.yp, C.cyan],
      ["rayos X", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.ciego, T.descansar, T.miopia, T.distancia]}
  />
);

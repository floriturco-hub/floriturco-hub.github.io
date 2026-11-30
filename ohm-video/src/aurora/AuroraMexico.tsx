import narracion from "../../guion/aurora/narracion.json";
import { duracionShort, palabrasDe, Short, SIN_LOGO } from "../components/Short";
import { C } from "../theme";
import { Alturas, Bucle, Campo, Choque, Cierre, Erupcion, Gancho, Lejos, T, Tormenta, Viaje } from "./Escenas";

export const DURACION_AURORA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10) y calidad alta (Efectos.tsx): primer video con el nuevo acabado.
export const AuroraMexico: React.FC = () => (
  <Short
    carpeta="aurora"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.mayo, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.mayo, hasta: T.todo, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Erupcion", desde: T.todo, hasta: T.menos, render: (t0) => <Erupcion t0={t0} /> },
      { nombre: "Viaje", desde: T.menos, hasta: T.campo, render: (t0) => <Viaje t0={t0} /> },
      { nombre: "Campo", desde: T.campo, hasta: T.pero, render: (t0) => <Campo t0={t0} /> },
      { nombre: "Tormenta", desde: T.pero, hasta: T.chocar, render: (t0) => <Tormenta t0={t0} /> },
      { nombre: "Choque", desde: T.chocar, hasta: T.verde, render: (t0) => <Choque t0={t0} /> },
      { nombre: "Alturas", desde: T.verde, hasta: T.como, render: (t0) => <Alturas t0={t0} /> },
      { nombre: "Lejos", desde: T.como, hasta: T.porEso, render: (t0) => <Lejos t0={t0} /> },
      { nombre: "Cierre", desde: T.porEso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Viento solar", T.particulas, T.tierra, C.yellow],
      ["Campo magnético", T.campo, T.alla, C.cyan],
      ["Oxígeno", T.oxigeno, T.verde, C.yellow],
    ]}
    tics={[0.6, T.explosion, T.fuerte, T.brillar]}
  />
);

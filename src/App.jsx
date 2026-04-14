import { useState, useEffect } from "react";

export default function App() {
  const [step, setStep] = useState(1);
  const [pantalla, setPantalla] = useState("wizard");

  const [data, setData] = useState({
    nombre: "",
    tipo: "Ecommerce",
    tamaño: "1-5",
    pais: "",
  });

  const totalSteps = 3;

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleChange = (campo, valor) => {
    setData({ ...data, [campo]: valor });
  };

  // 🔥 Cargar datos guardados
  useEffect(() => {
    const saved = localStorage.getItem("empresa");
    if (saved) setData(JSON.parse(saved));
  }, []);

  // 🔥 Guardar automáticamente
  useEffect(() => {
    localStorage.setItem("empresa", JSON.stringify(data));
  }, [data]);

  return (
    <div className="min-h-screen bg-gray-950 text-white">

      {/* ================= WIZARD ================= */}
      {pantalla === "wizard" && (
        <div className="flex items-center justify-center min-h-screen px-6">
          <div className="w-full max-w-xl bg-gray-900 p-8 rounded-2xl">

            {/* PROGRESO */}
            <div className="mb-6">
              <div className="flex justify-between text-sm text-gray-400 mb-2">
                <span>Paso {step} de {totalSteps}</span>
                <span>{Math.round((step / totalSteps) * 100)}%</span>
              </div>
              <div className="w-full bg-gray-700 h-2 rounded-full">
                <div
                  className="bg-indigo-600 h-2 rounded-full"
                  style={{ width: `${(step / totalSteps) * 100}%` }}
                />
              </div>
            </div>

            {/* PASO 1 */}
            {step === 1 && (
              <>
                <h2 className="text-2xl mb-6">Información básica</h2>

                <input
                  placeholder="Nombre del negocio"
                  value={data.nombre}
                  onChange={(e) => handleChange("nombre", e.target.value)}
                  className="w-full mb-4 p-3 bg-gray-800 rounded"
                />

                <select
                  value={data.tipo}
                  onChange={(e) => handleChange("tipo", e.target.value)}
                  className="w-full mb-6 p-3 bg-gray-800 rounded"
                >
                  <option>Ecommerce</option>
                  <option>Servicios</option>
                  <option>Restaurante</option>
                </select>

                <button
                  onClick={nextStep}
                  className="w-full bg-indigo-600 py-3 rounded"
                >
                  Siguiente
                </button>
              </>
            )}

            {/* PASO 2 */}
            {step === 2 && (
              <>
                <h2 className="text-2xl mb-6">Detalles</h2>

                <select
                  value={data.tamaño}
                  onChange={(e) => handleChange("tamaño", e.target.value)}
                  className="w-full mb-4 p-3 bg-gray-800 rounded"
                >
                  <option value="1-5">1-5 empleados</option>
                  <option value="6-20">6-20 empleados</option>
                </select>

                <input
                  placeholder="País"
                  value={data.pais}
                  onChange={(e) => handleChange("pais", e.target.value)}
                  className="w-full mb-6 p-3 bg-gray-800 rounded"
                />

                <div className="flex gap-4">
                  <button
                    onClick={prevStep}
                    className="w-1/2 bg-gray-700 py-3 rounded"
                  >
                    Volver
                  </button>

                  <button
                    onClick={nextStep}
                    className="w-1/2 bg-indigo-600 py-3 rounded"
                  >
                    Siguiente
                  </button>
                </div>
              </>
            )}

            {/* PASO 3 */}
            {step === 3 && (
              <>
                <h2 className="text-2xl mb-6">Resumen</h2>

                <div className="bg-gray-800 p-4 rounded mb-6">
                  <p><b>Nombre:</b> {data.nombre}</p>
                  <p><b>Tipo:</b> {data.tipo}</p>
                  <p><b>Tamaño:</b> {data.tamaño}</p>
                  <p><b>País:</b> {data.pais}</p>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={prevStep}
                    className="w-1/2 bg-gray-700 py-3 rounded"
                  >
                    Volver
                  </button>

                  <button
                    onClick={() => setPantalla("dashboard")}
                    className="w-1/2 bg-green-600 py-3 rounded"
                  >
                    Crear Empresa
                  </button>
                </div>
              </>
            )}

          </div>
        </div>
      )}

      {/* ================= DASHBOARD ================= */}
      {pantalla === "dashboard" && (
        <div className="flex">

          {/* SIDEBAR */}
          <div className="w-64 bg-gray-900 p-6 min-h-screen">
            <h2 className="text-xl font-bold mb-6">Business Builder</h2>

            <ul className="space-y-4 text-gray-300">
              <li>Dashboard</li>
              <li>Clientes</li>
              <li>Tareas</li>
              <li>Reportes</li>
            </ul>
          </div>

          {/* CONTENIDO */}
          <div className="flex-1 p-8">

            <h1 className="text-3xl font-bold mb-6">
              Bienvenido, {data.nombre}
            </h1>

            {/* CARDS */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="bg-gray-900 p-6 rounded">
                <p className="text-gray-400">Ventas</p>
                <h2 className="text-2xl">$0</h2>
              </div>

              <div className="bg-gray-900 p-6 rounded">
                <p className="text-gray-400">Clientes</p>
                <h2 className="text-2xl">0</h2>
              </div>

              <div className="bg-gray-900 p-6 rounded">
                <p className="text-gray-400">Tareas</p>
                <h2 className="text-2xl">0</h2>
              </div>
            </div>

            {/* INFO EMPRESA */}
            <div className="bg-gray-900 p-6 rounded">
              <h2 className="text-xl mb-4">Información de la empresa</h2>
              <p>Tipo: {data.tipo}</p>
              <p>Tamaño: {data.tamaño}</p>
              <p>País: {data.pais}</p>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
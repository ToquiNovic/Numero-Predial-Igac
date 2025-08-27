import { NumeroPredialForm } from "./components";
import { Button } from "./components/ui/button";
import { Toaster } from "sonner";
import { useState } from "react";
import { Cover } from "@/components/ui/cover";

function App() {
  const [validateTrigger, setValidateTrigger] = useState(false);
  const [clearTrigger, setClearTrigger] = useState(false);

  const handleCopy = () => {
    setValidateTrigger(true);
  };

  const handleClear = () => {
    setClearTrigger(true);
    setValidateTrigger(true);
  };

  return (
    <div className="w-full min-h-screen flex flex-col overflow-hidden">
      {/* contenido principal */}
      <div className="flex-1 flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-4xl">
          <h1 className="text-2xl font-bold mb-4 text-center">
            Formulario de Número Predial Nacional
          </h1>
          <p className="mb-6 text-center text-sm max-w-2xl">
            Ingrese cada segmento del número predial en los campos
            correspondientes:
          </p>
          <div className="card">
            <NumeroPredialForm
              validateTrigger={validateTrigger}
              setValidateTrigger={setValidateTrigger}
              clearTrigger={clearTrigger}
              setClearTrigger={setClearTrigger}
            />
          </div>
          <div className="flex gap-4 mt-6 justify-center">
            <Button onClick={handleCopy}>Copiar</Button>
            <Button variant="outline" onClick={handleClear}>
              Limpiar
            </Button>
          </div>
        </div>
      </div>

      {/* footer con cover */}
      <footer className="w-full">
        <h1 className="text-2xl md:text-2xl lg:text-4xl font-semibold max-w-7xl mx-auto text-center mt-6 relative z-20 py-6 bg-clip-text text-transparent bg-gradient-to-b from-neutral-800 via-neutral-700 to-neutral-700 dark:from-neutral-800 dark:via-white dark:to-white">
          <Cover className="w-full">🫰🏽</Cover>
        </h1>
      </footer>

      <Toaster richColors />
    </div>
  );
}

export default App;

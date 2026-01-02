import { useEffect, useState } from "react";
import { useMicrophone } from "../hooks/useMicrophone";

export default function Room() {
  const [ws, setWs] = useState<WebSocket | null>(null);
  const mic = useMicrophone(ws);
  const [subtitle, setSubtitle] = useState("");

  useEffect(() => {
    const socket = new WebSocket("ws://localhost:8000/ws");

    socket.onopen = () => {
      console.log("WS conectado");
      setWs(socket);
    };

    socket.onmessage = (e) => {
      setSubtitle(prev =>{
        if (e.data.length < prev.length){
          return e.data;
        }
        return prev + " " + e.data
      });
    };

    socket.onerror = (e) => {
      console.error("WS error", e);
    };

    return () => {
      socket.close();
    };
  }, []);

  return (
    <div className="h-screen bg-gray-900 text-white flex flex-col">
      {/* Zona de video */}
      <div className="flex-1 flex items-center justify-center">
        <div className="w-3/4 h-3/4 bg-black rounded-xl flex items-center justify-center">
          <span className="text-gray-400">video aquí</span>
        </div>
      </div>

      <div className="absolute bottom-28 text-xl bg-black/60 px-4 py-2 rounded-lg">
  {subtitle}
</div>


      {/* Barra inferior */}
      <div className="h-20 bg-gray-800 flex items-center justify-center gap-6">
        <button className="bg-red-600 px-4 py-2 rounded-lg">
          Salir
        </button>

        <button
          className="bg-gray-700 px-4 py-2 rounded-lg"
          onClick={mic.start}
        >
          Mic ON
        </button>

        <button className="bg-gray-700 px-4 py-2 rounded-lg">
          Cámara
        </button>
      </div>
    </div>
  );
}

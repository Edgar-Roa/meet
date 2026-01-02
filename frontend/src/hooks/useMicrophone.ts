import { useRef } from "react";

export function useMicrophone(ws:WebSocket | null){
    const mediaRecorder = useRef<MediaRecorder | null>(null);

    const start = async () =>{
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true});

        mediaRecorder.current = new MediaRecorder(stream);

        mediaRecorder.current.ondataavailable = (event) =>{
            if (ws && ws.readyState === WebSocket.OPEN){
                ws.send(event.data);
            }
        };

        mediaRecorder.current.start(1000);
    };

    const stop = () => {
        mediaRecorder.current?.stop();
    };

    return {start,stop};
}
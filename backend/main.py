from fastapi import FastAPI, WebSocket
from faster_whisper import WhisperModel
import tempfile
import os

app = FastAPI()

model = WhisperModel("base", compute_type="int8")

@app.websocket("/ws")
async def ws_endpoint(ws: WebSocket):
    await ws.accept()
    print("Cliente conectado")
    
    audio_chunks = []

    while True:
        data = await ws.receive_bytes()
        print("Bytes recibidos:", len(data))
        audio_chunks.append(data)

        if len(audio_chunks) >= 3:
            with tempfile.NamedTemporaryFile(delete=False, suffix=".webm") as f:
                for chunk in audio_chunks:
                    f.write(chunk)
                audio_path = f.name

                segments,_ = model.transcribe(
                    audio_path,
                    vad_filter=True
                )

                text = " ".join(seg.text for seg in segments).strip()
                
                if text:
                    await ws.send_text(text)
                    print("Texto:", text)

                os.remove(audio_path)
                audio_chunks.clear() 

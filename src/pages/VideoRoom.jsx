import { useEffect } from "react";
import { useParams } from "react-router-dom";

export default function VideoRoom() {
  const { roomId } = useParams();

  useEffect(() => {
    const domain = "meet.jit.si";
    const options = {
      roomName: roomId || "E-SAARTHI-DEMO-ROOM",
      width: "100%",
      height: 600,
      parentNode: document.getElementById("jitsi-container"),
      configOverwrite: {
        prejoinPageEnabled: false,
      },
    };

    // Load Jitsi script dynamically
    const script = document.createElement("script");
    script.src = "https://meet.jit.si/external_api.js";
    script.async = true;
    script.onload = () => {
      new window.JitsiMeetExternalAPI(domain, options);
    };
    document.body.appendChild(script);
  }, [roomId]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-4">
        Video Consultation Room
      </h1>

      <div
        id="jitsi-container"
        className="bg-black rounded-lg overflow-hidden"
      ></div>
    </div>
  );
}

import { useEffect, useRef } from "react";
import { createApp } from "vue";
import OfficeViewer from "./OfficeViewer";
export default function App() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const app = createApp(OfficeViewer);
    app.mount(host.current!);
    return () => app.unmount();
  }, []);
  return <div ref={host} />;
}

import './App.css'
import { useState } from "react";
import { Desktop } from "./desktop/Desktop";
import { LockScreen } from "./desktop/LockScreen";

function App() {
    const [isLocked, setIsLocked] = useState(true);

    if (isLocked) {
        return <LockScreen onUnlock={() => setIsLocked(false)} />;
    }

    return <Desktop onLock={() => setIsLocked(true)} />;
}

export default App

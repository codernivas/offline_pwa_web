import React, { useEffect, useState } from "react"
import OfflineAuditForm from "./components/OfflineAuditForm"
import OfflineAuditTable from "./components/OfflineAuditTable"

function App() {
  const [refresh, setRefresh] = useState(0)
  const [browserTZ, setBrowserTZ] = useState("") // fallback

  useEffect(() => {
    // Fetch timezone based on IP (not system settings)
    fetch("https://ipapi.co/json/")
      .then((res) => res.json())
      .then((data) => {
        console.log("GeoIP Timezone:", data.timezone)
        setBrowserTZ(data.timezone)
      })
      .catch((err) => {
        console.error("Failed to get timezone from IP", err)
      })
  }, [])
  console.log("browserTZ", browserTZ)
  const handleRefresh = () => setRefresh((r) => r + 1)

  return (
    <div style={{ padding: 24 }}>
      <OfflineAuditForm onSaved={handleRefresh} primaryTimeZone={browserTZ} />
      <hr />
      <OfflineAuditTable refresh={refresh} />
    </div>
  )
}

export default App

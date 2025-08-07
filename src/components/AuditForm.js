import React, { useState } from "react"
import { addAudit } from "../utils/db"

const AuditForm = () => {
  const [formData, setFormData] = useState({ name: "", comment: "" })

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }
  const fetchIPLocation = async () => {
    const response = await fetch("https://ipapi.co/json/")
    const data = await response.json()
    return {
      ip: data.ip,
      city: data.city,
      region: data.region,
      country: data.country_name,
      timezone: data.timezone,
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const location = await fetchIPLocation()

const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
const timezoneVpn = location.timezone;
  const localTime = new Date().toLocaleString('sv-SE', { timeZone: timezoneVpn }).replace(' ', 'T');


    const auditEntry = {
      ...formData,
      timezone, // ✅ stores the VPN/browser timezone
      browserTimeZone:location.timezone,
      localTime,
      ipLocation: location, // full VPN-based location info
      createdAt: new Date().toISOString(),
    }

    try {
    await addAudit(auditEntry);
    alert(`Data saved.\nTimezone: ${timezone}\nLocal Time: ${localTime}`);
    alert(`Data saved.\nTimezone: ${timezoneVpn}\nLocal Time: ${localTime}`);
    setFormData({ name: '', comment: '' });
  } catch (err) {
    console.error('Failed to save to IDB:', err);
  }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>Name:</label>
      <input
        name="name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <label>Comment:</label>
      <input
        name="comment"
        value={formData.comment}
        onChange={handleChange}
        required
      />

      <button type="submit">Submit</button>
    </form>
  )
}

export default AuditForm

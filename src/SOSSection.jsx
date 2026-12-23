
import { useState } from 'react'
import './SOSSection.css'

function SOSSection() {
  const [contacts, setContacts] = useState(['', '', ''])
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('')

  const updateContact = (index, value) => {
    setContacts(prev =>
      prev.map((contact, i) => i === index ? value : contact)
    )
  }

  const getLocation = () => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('GPS is not supported by this browser.'))
        return
      }

      navigator.geolocation.getCurrentPosition(
        position => resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        }),
        () => reject(new Error('Please allow location access.'))
      )
    })
  }

  const handleLevel1 = async () => {
    const savedContacts = contacts
      .map(contact => contact.trim())
      .filter(Boolean)

    if (savedContacts.length === 0) {
      setStatus('Please enter at least one emergency contact.')
      return
    }

    try {
      setStatus('Getting your location...')

      const currentLocation = await getLocation()

      const mapLink = `https://www.google.com/maps?q=${currentLocation.latitude},${currentLocation.longitude}`

      const emergencyMessage =
        `SAFESTEP ALERT: I am feeling unsafe. Please contact me. My current location: ${mapLink}`

      setMessage(emergencyMessage)
      setStatus('Your emergency message is ready.')

      // On mobile, try to open the SMS application.
      if (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
        const smsLink = `sms:${savedContacts.join(',')}?body=${encodeURIComponent(emergencyMessage)}`
        window.location.href = smsLink
      }

    } catch (error) {
      setStatus(error.message)
    }
  }

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message)
      setStatus('Message copied successfully!')
    } catch {
      setStatus('Copy failed. Please select and copy the message manually.')
    }
  }

  const handleLevel2 = () => {
    window.location.href = 'tel:112'
  }

  return (
    <section className="sos-section" id="sos">
      <div className="sos-container">
        <h2>Emergency SOS</h2>
        <p>Your safety matters. Choose the assistance you need.</p>

        <div className="sos-level level-one">
          <h3>LEVEL 1 – I AM FEELING UNSAFE</h3>
          <p>Prepare an alert and your location for trusted contacts.</p>

          <h4>Emergency Contacts</h4>

          {contacts.map((contact, index) => (
            <input
              key={index}
              type="tel"
              placeholder={`Contact ${index + 1} phone number`}
              value={contact}
              onChange={e => updateContact(index, e.target.value)}
            />
          ))}

          <button className="level-one-button" onClick={handleLevel1}>
            GENERATE SOS MESSAGE
          </button>

          {message && (
            <div className="message-preview">
              <h4>Emergency Message Preview</h4>
              <p>{message}</p>

              <button onClick={copyMessage}>
                COPY MESSAGE
              </button>
            </div>
          )}
        </div>

        <div className="sos-level level-two">
          <h3>LEVEL 2 – URGENT EMERGENCY</h3>
          <p>For immediate emergency assistance.</p>

          <button className="level-two-button" onClick={handleLevel2}>
            CALL EMERGENCY NUMBER 112
          </button>
        </div>

        {status && <p className="sos-status">{status}</p>}

        <p className="sos-note">
          Demo notice: Messages are not automatically sent.
          Please verify the message and send it yourself.
        </p>
      </div>
    </section>
  )
}

export default SOSSection

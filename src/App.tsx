import { useState, useEffect } from 'react'

type Language = 'de' | 'en' | 'tl'
type Tab = 'home' | 'menu' | 'reservation' | 'bitictionary'

function App() {
  const [language, setLanguage] = useState<Language>('en')
  const [activeTab, setActiveTab] = useState<Tab>('home')
  const [blockHeight, setBlockHeight] = useState<number | null>(null)
  const [btcPrice, setBtcPrice] = useState<any>(null)
  const [priceHistory, setPriceHistory] = useState<number[]>([])
  const [searchTerm, setSearchTerm] = useState('')

  // Reservierung
  const [reservation, setReservation] = useState({ date: '', time: '', people: '2', name: '', phone: '' })
  const [reservationStep, setReservationStep] = useState<'form' | 'choice' | 'sent'>('form')

  // Menu Accordion
  const [openCategory, setOpenCategory] = useState<'drinks' | 'food' | null>('drinks')

  // === BITICTIONARY ===
  const bitictionary = [
    { 
      term: "Bitcoin", 
      de: "Die erste dezentrale digitale Währung • Begrenzt auf 21 Millionen • Dezentral und pseudonym • Von Satoshi Nakamoto 2009 geschaffen.", 
      en: "The first decentralized digital currency • Capped at 21 million • Decentralized and pseudonymous • Created by Satoshi Nakamoto in 2009.", 
      tl: "Ang unang desentralisadong digital na pera • Limitado sa 21 milyong coins • Desentralisado at pseudonym • Ginawa ni Satoshi Nakamoto noong 2009." 
    }
  ]

  const filteredTerms = bitictionary
    .filter(item => 
      item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item[language].toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => a.term.localeCompare(b.term))

  // Daten laden
  useEffect(() => {
    const fetchData = async () => {
      try {
        const blockRes = await fetch('https://mempool.space/api/blocks/tip/height')
        if (blockRes.ok) setBlockHeight(parseInt(await blockRes.text()))

        const priceRes = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd,eur,php')
        if (priceRes.ok) {
          const data = await priceRes.json()
          setBtcPrice(data.bitcoin)
        }

        const historyRes = await fetch(
          'https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=365&interval=daily'
        )
        if (historyRes.ok) {
          const historyData = await historyRes.json()
          const prices = historyData.prices.map((item: [number, number]) => item[1])
          setPriceHistory(prices)
        }
      } catch (e) {
        console.error("API Fehler:", e)
      }
    }

    fetchData()
    const interval = setInterval(fetchData, 300000)
    return () => clearInterval(interval)
  }, [])

  const t = {
    de: { title: "RA₿₿ITHOLE", subtitle: "Zamboanga City • Philippinen", home: "Willkommen im RA₿₿ITHOLE!", menu: "Menü", reservation: "Tisch reservieren", bitictionary: "Bitictionary", send: "Reservierung absenden", drinks: "Getränke", food: "Essen", success: "✅ Reservierung erhalten! Wir melden uns bald bei dir.", newReservation: "Neue Reservierung", howToReceive: "Wie möchtest du die Reservierung erhalten?", whatsapp: "Per WhatsApp senden", email: "Per E-Mail senden" },
    en: { title: "RA₿₿ITHOLE", subtitle: "Zamboanga City • Philippines", home: "Welcome to the RA₿₿ITHOLE!", menu: "Menu", reservation: "Reserve Table", bitictionary: "Bitictionary", send: "Send Reservation", drinks: "Drinks", food: "Food", success: "✅ Reservation received! We'll contact you soon.", newReservation: "New Reservation", howToReceive: "How would you like to receive the reservation?", whatsapp: "Send via WhatsApp", email: "Send via Email" },
    tl: { title: "RA₿₿ITHOLE", subtitle: "Lungsod ng Zamboanga • Pilipinas", home: "Maligayang pagdating sa RA₿₿ITHOLE!", menu: "Menu", reservation: "Magpareserba ng Mesa", bitictionary: "Bitictionary", send: "Ipadala ang Reservasyon", drinks: "Inumin", food: "Pagkain", success: "✅ Natanggap ang reservasyon! Makontak ka namin sa lalong madaling panahon.", newReservation: "Bagong Reservasyon", howToReceive: "Paano mo gustong matanggap ang reservasyon?", whatsapp: "Ipadala sa WhatsApp", email: "Ipadala sa Email" }
  }[language]

  const calculateSats = (phpPrice: number) => {
    if (!btcPrice?.php || btcPrice.php === 0) return '~0';
    const sats = Math.round((phpPrice / btcPrice.php) * 100000000);
    return sats.toLocaleString();
  }

  const generateChartPoints = () => {
    if (priceHistory.length < 5) return "20,65 520,65";
    const max = Math.max(...priceHistory);
    const min = Math.min(...priceHistory);
    const range = max - min || 1;

    const points = priceHistory.map((price, index) => {
      const x = 20 + (index / (priceHistory.length - 1)) * 480;
      const y = 70 - ((price - min) / range) * 55;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');
    return points;
  }

  const menuDrinks = [
    { name: "Mango Shake", pricePhp: 130, emoji: "🥭" },
    { name: "Calamansi Juice", pricePhp: 90, emoji: "🍋" },
    { name: "Buko Juice", pricePhp: 110, emoji: "🥥" },
    { name: "Sago't Gulaman", pricePhp: 85, emoji: "🧋" },
  ]

  const menuFood = [
    { name: "Adobo Bowl", pricePhp: 320, emoji: "🍲" },
    { name: "Sinigang na Baboy", pricePhp: 280, emoji: "🍲" },
    { name: "Lechon Kawali", pricePhp: 350, emoji: "🥩" },
    { name: "Halo-Halo", pricePhp: 180, emoji: "🍧" },
  ]

  const handleReservationSubmit = (e: any) => {
    e.preventDefault()
    setReservationStep('choice')
  }

  const handleSendWhatsApp = () => {
    const text = encodeURIComponent(`Bagong Reservasyon RA₿₿ITHOLE\n\nPangalan: ${reservation.name}\nPetsa: ${reservation.date}\nOras: ${reservation.time}\nBilang ng Tao: ${reservation.people}\nTelepono: ${reservation.phone}`);
    window.open(`https://wa.me/639561581292?text=${text}`, '_blank');
    setReservationStep('sent');
  }

  const handleSendEmail = () => {
    const subject = encodeURIComponent('Bagong Reservasyon RA₿₿ITHOLE');
    const body = encodeURIComponent(`Pangalan: ${reservation.name}\nPetsa: ${reservation.date}\nOras: ${reservation.time}\nBilang ng Tao: ${reservation.people}\nTelepono: ${reservation.phone}\n\nMangyaring kumpirmahin.`);
    window.open(`mailto:bitcointime.app@gmail.com?subject=${subject}&body=${body}`, '_blank');
    setReservationStep('sent');
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(to bottom, #0a0a0a 0%, #0a0a0a 35%, #3A0D54 100%)',
      color: '#E2A126', 
      paddingBottom: '80px',
      display: 'flex',
      justifyContent: 'center'
    }}>
      <div style={{ width: '100%', maxWidth: '620px', margin: '0 auto', padding: '0 1rem' }}>
        
        <div style={{ maxWidth: '460px', margin: '0 auto' }}>

          {/* Hero Bild */}
          <img src="/rabbithole-hero.png" alt="RA₿₿ITHOLE" style={{ width: '100%', height: '260px', objectFit: 'cover', borderRadius: '0 0 20px 20px' }} />

          {/* Sprachen */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', margin: '1.5rem 0' }}>
            {(['de','en','tl'] as const).map(l => (
              <button key={l} onClick={() => setLanguage(l)} 
                style={{ padding: '6px 14px', borderRadius: '9999px', background: language === l ? '#E2A126' : '#5C2A7A', color: language === l ? '#0a0a0a' : '#FFD26A', border: '2px solid #FFD26A' }}>
                {l === 'de' && '🇩🇪'} {l === 'en' && '🇬🇧'} {l === 'tl' && '🇵🇭'}
              </button>
            ))}
          </div>

          {/* Logo + Kontakt mit Glow auf den ₿ */}
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3.8rem', marginBottom: '0.2rem' }}>🐰</div>
            <h1 style={{ fontSize: '2.65rem', fontWeight: 'bold', margin: '0 0 0.4rem 0', letterSpacing: '2px' }}>
              <span style={{ color: '#ffffff' }}>RA</span>
              <span style={{ color: '#FF9F1C', textShadow: '0 0 15px #FF9F1C, 0 0 25px #FF9F1C' }}>₿</span>
              <span style={{ color: '#FF9F1C', textShadow: '0 0 15px #FF9F1C, 0 0 25px #FF9F1C' }}>₿</span>
              <span style={{ color: '#ffffff' }}>ITHOLE</span>
            </h1>
            <p style={{ color: '#FFD26A', fontSize: '1.15rem', marginBottom: '1.2rem' }}>{t.subtitle}</p>

            <div style={{ fontSize: '1rem', color: '#FFD26A', lineHeight: '1.65' }}>
              <p style={{ cursor: 'pointer', marginBottom: '4px' }} onClick={() => window.open('https://maps.google.com/?q=Billiard+Drive+9+Baliwasan+Zamboanga+City', '_blank')}>📍 Billiard Drive 9, Baliwasan, Zamboanga City</p>
              <p style={{ cursor: 'pointer', marginBottom: '4px' }} onClick={() => window.open('tel:+639561581292')}>📞 +63 956 158 1292</p>
              <p style={{ cursor: 'pointer' }} onClick={() => window.open('https://x.com/BitcoinZeit', '_blank')}>𝕏 @BitcoinZeit</p>
            </div>
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', background: '#5C2A7A', borderRadius: '9999px', padding: '4px', margin: '2.2rem 0' }}>
            {['home', 'menu', 'reservation', 'bitictionary'].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab as Tab)}
                style={{ flex: 1, padding: '12px', borderRadius: '9999px', fontWeight: '600', background: activeTab === tab ? '#E2A126' : 'transparent', color: activeTab === tab ? '#0a0a0a' : '#FFD26A', border: activeTab === tab ? 'none' : '2px solid #FFD26A' }}>
                {tab === 'home' && (language === 'de' ? 'Home' : language === 'en' ? 'Home' : 'Tahanan')}
                {tab === 'menu' && t.menu}
                {tab === 'reservation' && t.reservation}
                {tab === 'bitictionary' && t.bitictionary}
              </button>
            ))}
          </div>

          {/* Menu */}
          {activeTab === 'menu' && (
            <div style={{ background: '#4A1F6B', padding: '1.5rem', borderRadius: '16px' }}>
              <h3 style={{ color: '#FFD26A', marginBottom: '1.5rem' }}>{t.menu}</h3>

              <div onClick={() => setOpenCategory(openCategory === 'drinks' ? null : 'drinks')} style={{ cursor: 'pointer', padding: '12px', background: '#3A0D54', borderRadius: '12px', marginBottom: '8px', border: '1px solid #E2A126' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                  <span>{t.drinks}</span>
                  <span>{openCategory === 'drinks' ? '−' : '+'}</span>
                </div>
                {openCategory === 'drinks' && menuDrinks.map((item, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: i !== menuDrinks.length-1 ? '1px solid #7A4A9E' : 'none' }}>
                    <div><span style={{ marginRight: '10px' }}>{item.emoji}</span>{item.name}</div>
                    <div style={{ textAlign: 'right' }}>
                      <div>{item.pricePhp.toLocaleString()} PHP</div>
                      <div style={{ color: '#FFD26A' }}>~{calculateSats(item.pricePhp)} Sats</div>
                    </div>
                  </div>
                ))}
              </div>

              <div onClick={() => setOpenCategory(openCategory === 'food' ? null : 'food')} style={{ cursor: 'pointer', padding: '12px', background: '#3A0D54', borderRadius: '12px', border: '1px solid #E2A126' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                  <span>{t.food}</span>
                  <span>{openCategory === 'food' ? '−' : '+'}</span>
                </div>
                {openCategory === 'food' && menuFood.map((item, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: i !== menuFood.length-1 ? '1px solid #7A4A9E' : 'none' }}>
                    <div><span style={{ marginRight: '10px' }}>{item.emoji}</span>{item.name}</div>
                    <div style={{ textAlign: 'right' }}>
                      <div>{item.pricePhp.toLocaleString()} PHP</div>
                      <div style={{ color: '#FFD26A' }}>~{calculateSats(item.pricePhp)} Sats</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Reservation */}
          {activeTab === 'reservation' && (
            <div style={{ background: '#4A1F6B', padding: '1.8rem', borderRadius: '20px', border: '1px solid #E2A126' }}>
              <h2 style={{ color: '#FFD26A', textAlign: 'center', marginBottom: '1.5rem' }}>{t.reservation}</h2>
              
              {reservationStep === 'sent' ? (
                <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                  <p style={{ fontSize: '1.4rem', color: '#4ade80' }}>{t.success}</p>
                  <button onClick={() => { setReservationStep('form'); setReservation({ date: '', time: '', people: '2', name: '', phone: '' }); }} style={{ marginTop: '2rem', color: '#FFD26A', background: 'none', border: 'none' }}>
                    {t.newReservation}
                  </button>
                </div>
              ) : reservationStep === 'choice' ? (
                <div style={{ textAlign: 'center' }}>
                  <p style={{ marginBottom: '1.5rem', color: '#FFD26A', fontSize: '1.1rem' }}>{t.howToReceive}</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <button onClick={handleSendWhatsApp} style={{ background: '#25D366', color: 'white', padding: '16px', borderRadius: '9999px', fontWeight: 'bold', border: 'none' }}>📱 {t.whatsapp}</button>
                    <button onClick={handleSendEmail} style={{ background: '#E2A126', color: '#0a0a0a', padding: '16px', borderRadius: '9999px', fontWeight: 'bold', border: 'none' }}>✉️ {t.email}</button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleReservationSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <input type="date" value={reservation.date} onChange={e => setReservation({...reservation, date: e.target.value})} required style={{ padding: '12px', borderRadius: '12px', background: '#3A0D54', color: '#E2A126', border: '1px solid #FFD26A' }} />
                  <input type="time" value={reservation.time} onChange={e => setReservation({...reservation, time: e.target.value})} required style={{ padding: '12px', borderRadius: '12px', background: '#3A0D54', color: '#E2A126', border: '1px solid #FFD26A' }} />
                  <select value={reservation.people} onChange={e => setReservation({...reservation, people: e.target.value})} style={{ padding: '12px', borderRadius: '12px', background: '#3A0D54', color: '#E2A126', border: '1px solid #FFD26A' }}>
                    <option value="1">{language === 'de' ? '1 Person' : language === 'en' ? '1 Person' : '1 Tao'}</option>
                    <option value="2">{language === 'de' ? '2 Personen' : language === 'en' ? '2 People' : '2 Tao'}</option>
                    <option value="3">{language === 'de' ? '3 Personen' : language === 'en' ? '3 People' : '3 Tao'}</option>
                    <option value="4">{language === 'de' ? '4 Personen' : language === 'en' ? '4 People' : '4 Tao'}</option>
                    <option value="5">{language === 'de' ? '5+ Personen' : language === 'en' ? '5+ People' : '5+ Tao'}</option>
                  </select>
                  <input type="text" placeholder={language === 'de' ? "Dein Name" : language === 'en' ? "Your Name" : "Iyong Pangalan"} value={reservation.name} onChange={e => setReservation({...reservation, name: e.target.value})} required style={{ padding: '12px', borderRadius: '12px', background: '#3A0D54', color: '#E2A126', border: '1px solid #FFD26A' }} />
                  <input type="tel" placeholder={language === 'de' ? "Telefonnummer" : language === 'en' ? "Phone Number" : "Numero ng Telepono"} value={reservation.phone} onChange={e => setReservation({...reservation, phone: e.target.value})} required style={{ padding: '12px', borderRadius: '12px', background: '#3A0D54', color: '#E2A126', border: '1px solid #FFD26A' }} />
                  <button type="submit" style={{ background: '#E2A126', color: '#0a0a0a', padding: '16px', borderRadius: '9999px', fontWeight: 'bold' }}>{t.send}</button>
                </form>
              )}
            </div>
          )}

          {/* Bitictionary */}
          {activeTab === 'bitictionary' && (
            <div style={{ background: '#4A1F6B', padding: '1.5rem', borderRadius: '16px', border: '1px solid #E2A126' }}>
              <h3 style={{ color: '#FFD26A', marginBottom: '1rem' }}>{t.bitictionary}</h3>
              <input type="text" placeholder={language === 'de' ? "Suchen..." : language === 'en' ? "Search..." : "Maghanap..."} value={searchTerm} onChange={e => setSearchTerm(e.target.value)} style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', background: '#3A0D54', color: '#E2A126', border: '1px solid #FFD26A', marginBottom: '1.5rem', fontSize: '1rem', boxSizing: 'border-box' }} />
              {filteredTerms.length === 0 ? (
                <p style={{ textAlign: 'center', color: '#FFD26A', padding: '3rem 1rem' }}>Walang nahanap na termino.</p>
              ) : (
                filteredTerms.map((item, i) => (
                  <div key={i} style={{ background: '#3A0D54', padding: '1.25rem', borderRadius: '12px', marginBottom: '1rem', border: '1px solid #E2A126' }}>
                    <h4 style={{ color: '#FFD26A', margin: '0 0 0.8rem 0' }}>{item.term}</h4>
                    <p style={{ color: '#E2A126', lineHeight: '1.55', whiteSpace: 'pre-line' }}>{item[language]}</p>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Home */}
          {activeTab === 'home' && (
            <div style={{ textAlign: 'center', padding: '4rem 1rem', color: '#E2A126', fontSize: '1.45rem', lineHeight: '1.4' }}>
              {t.home}
            </div>
          )}

          {/* Live Daten */}
          <div style={{ marginTop: '2.5rem', background: '#4A1F6B', padding: '16px', borderRadius: '16px', textAlign: 'center', border: '1px solid #E2A126', boxShadow: '0 0 20px rgba(255, 159, 28, 0.25)' }}>
            <div style={{ color: '#FFD26A' }}>
              Block Height: <span style={{ color: '#FF9F1C', fontWeight: 'bold' }}>{blockHeight ? `#${blockHeight.toLocaleString()}` : 'Naglo-load...'}</span>
            </div>
            <div style={{ marginTop: '8px', color: '#FF9F1C', fontWeight: '600' }}>
              BTC: {btcPrice ? `$${btcPrice.usd.toLocaleString()} • €${btcPrice.eur.toLocaleString()} • ₱${(btcPrice.php/1000000).toFixed(2)}M` : 'Naglo-load...'}
            </div>

            <div style={{ margin: '16px 0 10px 0', minHeight: '80px' }}>
              {priceHistory.length > 5 ? (
                <svg width="100%" height="80" viewBox="0 0 520 80" style={{ filter: 'drop-shadow(0 4px 12px #FF9F1C)' }}>
                  <polyline points={generateChartPoints()} fill="none" stroke="#FF9F1C" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
                  <polyline points={generateChartPoints()} fill="none" stroke="#FFD26A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.75" />
                </svg>
              ) : (
                <div style={{ height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFD26A' }}>
                  Lade Bitcoin-Historie...
                </div>
              )}
            </div>
            <div style={{ fontSize: '0.85rem', color: '#FFD26A' }}>1-Year Bitcoin Journey ↑</div>
          </div>

          {/* Copyright */}
          <div style={{ textAlign: 'center', marginTop: '3rem', color: '#9F7AC4', fontSize: '0.85rem' }}>
            Copyright © <span style={{ color: '#FF9F1C', cursor: 'pointer' }} onClick={() => window.open('https://x.com/BitcoinZeit', '_blank')}>BitcoinZeit</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
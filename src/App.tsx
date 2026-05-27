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
    { term: "Bitcoin", de: "Die erste dezentrale digitale Währung • Begrenzt auf 21 Millionen • Dezentral und pseudonym • Von Satoshi Nakamoto 2009 geschaffen.", en: "The first decentralized digital currency • Capped at 21 million • Decentralized and pseudonymous • Created by Satoshi Nakamoto in 2009.", tl: "Ang unang desentralisadong digital na pera • Limitado sa 21 milyong coins • Desentralisado at pseudonym • Ginawa ni Satoshi Nakamoto noong 2009." },
    { term: "Blockchain", de: "Öffentliche, unveränderliche Kette von Blöcken • Jeder Block enthält Transaktionen • Sehr schwer zu manipulieren.", en: "Public, immutable chain of blocks • Each block contains transactions • Extremely difficult to manipulate.", tl: "Pampublikong, hindi mababago na kadena ng mga bloke • Bawat bloke ay naglalaman ng mga transaksyon • Napakahirap manipulahin." },
    { term: "Whitepaper", de: "Das Bitcoin Whitepaper von Satoshi Nakamoto (2008) • Beschreibt das Grundkonzept von Bitcoin • Titel: 'Bitcoin: A Peer-to-Peer Electronic Cash System'.", en: "Bitcoin Whitepaper by Satoshi Nakamoto (2008) • Describes the core concept of Bitcoin • Title: 'Bitcoin: A Peer-to-Peer Electronic Cash System'.", tl: "Whitepaper ng Bitcoin ni Satoshi Nakamoto (2008) • Naglalarawan ng pangunahing konsepto ng Bitcoin • Pamagat: 'Bitcoin: A Peer-to-Peer Electronic Cash System'." },
    { term: "Satoshi Nakamoto", de: "Pseudonym des Bitcoin-Erfinders • Identität bis heute unbekannt • Veröffentlichte Whitepaper 2008 und Genesis Block 2009.", en: "Pseudonym of Bitcoin's creator • Identity still unknown • Published Whitepaper in 2008 and Genesis Block in 2009.", tl: "Bansag ng tagapagtatag ng Bitcoin • Hindi pa rin alam ang tunay na pagkakakilanlan • Inilabas ang Whitepaper noong 2008 at Genesis Block noong 2009." },
    { term: "Satoshi", de: "Kleinste Einheit von Bitcoin • 1 BTC = 100.000.000 Satoshis • Benannt nach dem Erfinder.", en: "Smallest unit of Bitcoin • 1 BTC = 100,000,000 Satoshis • Named after the creator.", tl: "Pinakamaliit na yunit ng Bitcoin • 1 BTC = 100,000,000 Satoshis • Pinangalanan sa tagapagtatag." },
    { term: "Lightning Network", de: "Layer-2 für schnelle & günstige Zahlungen • Transaktionen in Sekunden • Sehr niedrige Gebühren.", en: "Layer-2 for fast & cheap payments • Transactions in seconds • Very low fees.", tl: "Layer-2 para sa mabilis at murang mga pagbabayad • Mga transaksyon sa ilang segundo • Napakababa ng bayad." },
    { term: "Wallet", de: "Digitale Geldbörse • Speichert Private Keys • Hot / Cold Varianten.", en: "Digital wallet • Stores private keys • Hot / Cold variants.", tl: "Digital na wallet • Nag-iimbak ng Private Keys • May Hot / Cold na uri." },
    { term: "Private Key", de: "Geheimer Schlüssel • Niemals teilen • Verlust = Verlust der Bitcoin.", en: "Secret key • Never share • Loss = loss of coins.", tl: "Lihim na susi • Huwag kailanman ibahagi • Mawala = mawawala ang Bitcoin." },
    { term: "Public Key", de: "Öffentliche Adresse • Kann geteilt werden • Zum Empfangen.", en: "Public address • Can be shared • For receiving.", tl: "Pampublikong address • Maaaring ibahagi • Para sa pagtanggap." },
    { term: "Halving", de: "Alle 210.000 Blöcke (~4 Jahre) halbiert sich die Mining-Belohnung • Macht Bitcoin knapper.", en: "Every 210,000 blocks (~4 years) mining reward is halved • Makes Bitcoin scarcer.", tl: "Bawat 210,000 bloke (~4 taon) ang reward sa pagmimina ay nahahati • Ginagawa nitong mas bihira ang Bitcoin." },
    { term: "HODL", de: "Langfristig halten statt verkaufen • Aus Tippfehler entstanden • Bitcoiner-Philosophie.", en: "Hold long-term instead of selling • From a typo • Bitcoin philosophy.", tl: "Hawakan nang matagal sa halip na ibenta • Mula sa typo • Pilosopiya ng mga Bitcoiner." },
    { term: "Fiat", de: "Staatliches Geld (Euro, VND...) • Kommt vom lateinischen 'fiat' = 'es werde gemacht' • Kann beliebig vermehrt werden.", en: "Government money (Euro, VND...) • From Latin 'fiat' = 'let it be done' • Can be printed indefinitely.", tl: "Pera ng gobyerno (Euro, PHP...) • Mula sa Latin na 'fiat' = 'mangyari' • Maaaring i-print nang walang limitasyon." },
    { term: "Mining", de: "Rechenleistung für neue Blöcke • Sichert das Netzwerk • Belohnung in BTC.", en: "Computing power for new blocks • Secures the network • Rewarded in BTC.", tl: "Paggamit ng computing power para sa mga bagong bloke • Pinoprotektahan ang network • Gantimpala sa BTC." },
    { term: "Bitaxe 601 Miner", de: "Kleiner, energieeffizienter Solo-Miner • Ideal für Zuhause • Gut für Einsteiger.", en: "Small, energy-efficient solo miner • Great for home use • Good for beginners.", tl: "Maliit at matipid sa kuryente na solo miner • Mainam para sa bahay • Mabuti para sa mga baguhan." },
    { term: "Fullnode", de: "Vollständiger Bitcoin-Knoten • Speichert die komplette Blockchain • Erhöht Dezentralisierung und eigene Sicherheit.", en: "Full Bitcoin node • Stores the entire blockchain • Increases decentralization and your own security.", tl: "Buong Bitcoin node • Nag-iimbak ng buong blockchain • Nagpapataas ng desentralisasyon at sariling seguridad." },
    { term: "Blocktrainer Terminal", de: "Hardware-Terminal vom Blocktrainer • Zeigt Echtzeit-Infos, Mempool, Preis etc. • Perfekt für Cafés.", en: "Hardware terminal from Blocktrainer • Shows real-time info, mempool, price etc. • Perfect for cafés.", tl: "Hardware terminal mula sa Blocktrainer • Nagpapakita ng real-time na impormasyon, mempool, presyo atbp. • Perpekto para sa mga café." },
    { term: "Mempool", de: "Warteschlange unbestätigter Transaktionen • Zeigt aktuelle Gebühren • https://mempool.blocktrainer.de", en: "Waiting area for unconfirmed transactions • Shows current fees • https://mempool.blocktrainer.de", tl: "Pila ng mga hindi pa nakumpirmang transaksyon • Nagpapakita ng kasalukuyang bayad • https://mempool.blocktrainer.de" },
    { term: "The Bitcoin Standard", de: "Buch von Saifedean Ammous • Erklärt Bitcoin als gesundes Geld • Sehr empfohlen.", en: "Book by Saifedean Ammous • Explains Bitcoin as sound money • Highly recommended.", tl: "Aklat ni Saifedean Ammous • Nagpapaliwanag ng Bitcoin bilang tunay na pera • Lubos na inirerekomenda." },
    { term: "Hal Finney", de: "Erster Mensch, der eine Bitcoin-Transaktion von Satoshi erhielt (2009) • Früher Cypherpunk und Bitcoin-Entwickler.", en: "First person to receive a Bitcoin transaction from Satoshi (2009) • Early cypherpunk and Bitcoin developer.", tl: "Unang tao na nakatanggap ng Bitcoin transaksyon mula kay Satoshi (2009) • Maagang Cypherpunk at Bitcoin developer." },
    { term: "Cantillon-Effekt", de: "Neues Geld erreicht zuerst Banken und Reiche • Diese profitieren, bevor die Inflation alle trifft.", en: "New money reaches banks and rich first • They benefit before inflation hits everyone.", tl: "Ang bagong pera ay unang nakakarating sa mga bangko at mayayaman • Sila ang nakikinabang bago maapektuhan ng inflation ang lahat." },
    { term: "Block Reward", de: "Belohnung für den Miner eines Blocks • Besteht aus neu geschaffenen BTC + Transaktionsgebühren.", en: "Reward for the miner of a block • New BTC + transaction fees.", tl: "Gantimpala para sa minero ng isang bloke • Binubuo ng bagong BTC + bayad sa transaksyon." },
    { term: "FOMO", de: "Fear Of Missing Out • Angst, eine starke Kursbewegung zu verpassen.", en: "Fear Of Missing Out • Fear of missing a big price move.", tl: "Takot na mawalan ng pagkakataon • Takot na makaligtaan ang malaking galaw ng presyo." },
    { term: "Time Preference", de: "Hohe Zeitpräferenz = sofortige Belohnung • Niedrige Zeitpräferenz = langfristiges Denken (Bitcoin fördert das).", en: "High time preference = immediate reward • Low time preference = long-term thinking (Bitcoin encourages this).", tl: "Mataas na time preference = agad na gantimpala • Mababa = pangmatagalang pag-iisip (Bitcoin ay nagpo-promote nito)." },
    { term: "FUD", de: "Fear, Uncertainty, Doubt • Absichtliche Panikmache gegen Bitcoin.", en: "Fear, Uncertainty, Doubt • Deliberate panic against Bitcoin.", tl: "Takot, Kawalan ng Katiyakan, Pag-aalinlangan • Sinadyang pagpapakalat ng takot laban sa Bitcoin." },
    { term: "Proof of Work (PoW)", de: "Konsensmechanismus • Miner lösen Rechenaufgaben • Macht Bitcoin extrem sicher.", en: "Consensus mechanism • Miners solve computational puzzles • Makes Bitcoin extremely secure.", tl: "Mekanismo ng konsensus • Ang mga minero ay naglutas ng mga computational puzzle • Ginagawa nitong lubos na ligtas ang Bitcoin." },
    { term: "Genesis Block", de: "Erster Block der Bitcoin-Blockchain • 3. Januar 2009 • Enthält Nachricht über Bankenrettung.", en: "First block of the Bitcoin blockchain • January 3, 2009 • Contains message about bank bailouts.", tl: "Unang bloke ng Bitcoin blockchain • Enero 3, 2009 • Naglalaman ng mensahe tungkol sa pagliligtas ng mga bangko." },
    { term: "2140", de: "Ca. im Jahr 2140 wird der letzte Bitcoin gemined • Danach nur noch Transaktionsgebühren.", en: "Around year 2140 the last Bitcoin will be mined • After that only transaction fees.", tl: "Sa paligid ng taong 2140 ang huling Bitcoin ay ma-mine • Pagkatapos nito ay mga bayad sa transaksyon na lang." },
    { term: "Don’t Trust, Verify", de: "Bitcoin-Motto • Überprüfe alles selbst statt blind zu vertrauen.", en: "Bitcoin motto • Verify everything yourself instead of trusting blindly.", tl: "Motto ng Bitcoin • Suriin ang lahat sa sarili sa halip na magtiwala nang bulag." },
    { term: "Passphrase", de: "Zusätzliche Sicherung zur Seed Phrase • Erhöht die Sicherheit enorm • Auch '25. Wort' genannt.", en: "Additional protection for Seed Phrase • Greatly increases security • Also called '25th word'.", tl: "Karagdagang proteksyon sa Seed Phrase • Lubos na nagpapataas ng seguridad • Kilala rin bilang '25th word'." },
    { term: "Hard Fork", de: "Nicht rückwärtskompatible Änderung der Regeln • Beispiel: Bitcoin Cash (2017) spaltete sich von Bitcoin ab.", en: "Non-backwards compatible rule change • Example: Bitcoin Cash (2017) split from Bitcoin.", tl: "Hindi backward compatible na pagbabago sa mga patakaran • Halimbawa: Bitcoin Cash (2017) ay naghiwalay mula sa Bitcoin." },
    { term: "Soft Fork", de: "Rückwärtskompatible Änderung • Alte Nodes akzeptieren neue Blöcke • z.B. SegWit.", en: "Backwards compatible change • Old nodes accept new blocks • e.g. SegWit.", tl: "Backward compatible na pagbabago • Mga lumang node ay tumatanggap pa rin ng mga bagong bloke • Hal. SegWit." },
    { term: "51% Attack", de: "Angriff, bei dem eine Gruppe mehr als 50% der Hashrate kontrolliert • Sehr teuer und bei Bitcoin extrem unwahrscheinlich.", en: "Attack where a group controls over 50% of hashrate • Very expensive and extremely unlikely on Bitcoin.", tl: "Atake kung saan kontrolado ng isang grupo ang mahigit 50% ng hashrate • Napakamahal at lubhang hindi malamang sa Bitcoin." },
    { term: "Lindy Effect", de: "Je länger etwas existiert, desto wahrscheinlicher überlebt es weiter • Bitcoin wird mit der Zeit stärker.", en: "The longer something exists, the more likely it will continue to exist • Bitcoin gets stronger over time.", tl: "Mas matagal ang pag-iral, mas malamang na patuloy itong mabubuhay • Ang Bitcoin ay lumalakas sa paglipas ng panahon." },
    { term: "Metcalfe's Law", de: "Netzwerkeffekt: Der Wert eines Netzwerks steigt quadratisch mit der Anzahl der Nutzer.", en: "Network effect: Value of a network grows quadratically with the number of users.", tl: "Epekto ng network: Ang halaga ng network ay tumataas nang quadratic sa bilang ng mga gumagamit." },
    { term: "The Problem Bitcoin Solves", de: "Doppelausgaben-Problem • Vertrauen in Dritte (Banken) • Inflation durch Gelddrucken.", en: "Double-spending problem • Trust in third parties (banks) • Inflation through money printing.", tl: "Problema ng double-spending • Pagtiwala sa third party (mga bangko) • Inflation dahil sa pag-print ng pera." },
    { term: "Hot Wallet", de: "Mit dem Internet verbundene Wallet • Bequem, aber weniger sicher.", en: "Wallet connected to the internet • Convenient but less secure.", tl: "Wallet na konektado sa internet • Maginhawa pero hindi gaanong ligtas." },
    { term: "Cold Wallet", de: "Offline Wallet (Hardware oder Paper) • Sehr sicher für große Beträge.", en: "Offline wallet (hardware or paper) • Very secure for large amounts.", tl: "Offline wallet (hardware o papel) • Napakaligtas para sa malalaking halaga." },
    { term: "SHA-256", de: "Kryptografische Hash-Funktion, die Bitcoin verwendet • Sehr sicher.", en: "Cryptographic hash function used by Bitcoin • Extremely secure.", tl: "Kryptograpikong hash function na ginagamit ng Bitcoin • Lubhang ligtas." },
    { term: "Hashrate", de: "Gesamte Rechenleistung des Bitcoin-Netzwerks • Maß für die Sicherheit.", en: "Total computing power of the Bitcoin network • Measure of security.", tl: "Kabuuang computing power ng Bitcoin network • Sukatan ng seguridad." },
    { term: "Merkle Root", de: "Hash aller Transaktionen in einem Block • Ermöglicht effiziente Überprüfung.", en: "Hash of all transactions in a block • Allows efficient verification.", tl: "Hash ng lahat ng transaksyon sa isang bloke • Nagbibigay-daan sa mabilis na pag-verify." },
    { term: "Elliptic Curve", de: "Mathematische Kurve, auf der die Kryptografie von Bitcoin basiert (ECDSA).", en: "Mathematical curve on which Bitcoin's cryptography is based (ECDSA).", tl: "Mathematical curve kung saan nakabase ang cryptography ng Bitcoin (ECDSA)." },
    { term: "Orphan Block", de: "Gültiger Block, der nicht in die längste Kette aufgenommen wurde.", en: "Valid block that was not included in the longest chain.", tl: "Validong bloke na hindi kasama sa pinakamahabang chain." },
    { term: "Seed Phrase", de: "12–24 Wörter Backup • Wiederherstellung auf jedem Gerät.", en: "12–24 word backup • Recover on any device.", tl: "12–24 salitang backup • Maaring maibalik sa anumang device." },
    { term: "Difficulty", de: "Automatisch angepasste Mining-Schwierigkeit alle 2016 Blöcke, ca. 14 Tage.", en: "Automatically adjusted mining difficulty every 2016 blocks, approx. 14 days.", tl: "Awtomatikong inaayos na mining difficulty bawat 2016 bloke, humigit-kumulang 14 araw." },
    { term: "UTXO (Unspent Transaction Output)", de: "Nicht ausgegebene Guthaben • Wie einzelne Münzen.", en: "Unspent funds • Like individual coins.", tl: "Hindi pa nagastos na pondo • Parang mga indibidwal na barya." },
    { term: "SegWit", de: "Upgrade für mehr Transaktionen pro Block.", en: "Upgrade for more transactions per block.", tl: "Upgrade para sa mas maraming transaksyon bawat bloke." },
    { term: "Taproot", de: "2021 Upgrade • Mehr Privatsphäre & Smart Contracts.", en: "2021 upgrade • Better privacy & smart contracts.", tl: "Upgrade noong 2021 • Mas magandang privacy at smart contracts." },
    { term: "DIP", de: "Preisrückgang • Gute Kaufgelegenheit.", en: "Price drop • Good buying opportunity.", tl: "Bagsak ng presyo • Magandang pagkakataon para bumili." },
    { term: "DYOR", de: "Do Your Own Research – eigene Recherche machen.", en: "Do Your Own Research.", tl: "Gawin ang sariling pananaliksik." }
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
            <div style={{ fontSize: '0.85rem', color: '#FFD26A' }}>1-Year Bitcoin Journey</div>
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
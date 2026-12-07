"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  BluetoothConnected,
  Bedtime,
  DirectionsRun,
  Language,
  RestaurantMenu,
  AutoAwesome,
  Bookmark,
  Terminal,
  Description,
  WbSunny,
  Sensors,
  NotificationsActive,
} from "@mui/icons-material"
import styles from "../app/page.module.css"

export function HeroWorkspaceVisual() {
  return (
    <div className={styles.heroVisual} aria-hidden="true">
      <div className={styles.heroGlowBlue} />
      <div className={styles.heroGlowCyan} />

      <motion.div
        className={styles.workspaceCard}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className={styles.workspaceBar}>
          <div className={styles.windowDots}>
            <span />
            <span />
            <span />
          </div>
          <span className={styles.workspaceFile}>iot-ble-gateway.ts</span>
          <span className={styles.liveChip}>
            <i /> BLE · LIVE
          </span>
        </div>

        <pre className={styles.codeBlock}>
          <code>
            <span className={styles.codeKeyword}>const</span>{" "}
            <span className={styles.codeVar}>stream</span> ={" "}
            <span className={styles.codeFn}>connectBLE</span>({`{\n`}
            {"  "}device: <span className={styles.codeStr}>&quot;SKG-NODE-04&quot;</span>,{`\n`}
            {"  "}persist: <span className={styles.codeStr}>&quot;RealmDB&quot;</span>,{`\n`}
            {"  "}cache: <span className={styles.codeStr}>&quot;Redis&quot;</span>,{`\n`}
            {"  "}onPacket: (<span className={styles.codeVar}>pkt</span>) =&gt;{" "}
            <span className={styles.codeFn}>syncAPI</span>(pkt){`\n`}
            {`}`})
          </code>
        </pre>

        <div className={styles.telemetryStrip}>
          <div>
            <small>MOBILE</small>
            <strong>React Native + Expo</strong>
          </div>
          <div>
            <small>WEB</small>
            <strong>Next.js + TypeScript</strong>
          </div>
          <div>
            <small>BACKEND</small>
            <strong>Node · Postgres · Redis</strong>
          </div>
        </div>
      </motion.div>

      <motion.div
        className={styles.floatingChipTop}
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.25, duration: 0.5 }}
      >
        <BluetoothConnected fontSize="small" />
        <div>
          <span>BLE GATT Link</span>
          <small>Paired · Local Sync</small>
        </div>
      </motion.div>

      <motion.div
        className={styles.floatingChipBottom}
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.35, duration: 0.5 }}
      >
        <Sensors fontSize="small" />
        <div>
          <span>Full-Stack Pipeline</span>
          <small>Mobile · API · Cloud</small>
        </div>
      </motion.div>
    </div>
  )
}

const PHONE_SCREENS = [
  {
    id: "discover",
    label: "Discover",
    icon: RestaurantMenu,
    heading: "Regional Indian Classics",
    cards: [
      { title: "Masala Dosa", meta: "South Indian · 25 min", tag: "AI Pick" },
      { title: "Paneer Tikka", meta: "North Indian · 30 min", tag: "Popular" },
      { title: "Bisi Bele Bath", meta: "Karnataka · 35 min", tag: "Offline Ready" },
    ],
  },
  {
    id: "ai-kitchen",
    label: "AI Kitchen",
    icon: AutoAwesome,
    heading: "Generate From Ingredients",
    cards: [
      { title: "Pantry: Tomato, Onion, Rice", meta: "Groq + Perplexity", tag: "Prompt" },
      { title: "Spiced Tomato Pulao", meta: "Step-by-step · 20 min", tag: "Generated" },
      { title: "Ask Cooking Assistant", meta: "Live chat endpoint", tag: "AI Chat" },
    ],
  },
  {
    id: "saved",
    label: "Favourites",
    icon: Bookmark,
    heading: "Saved & Offline Recipes",
    cards: [
      { title: "Hyderabadi Veg Biryani", meta: "Synced via Supabase", tag: "Saved" },
      { title: "Filter Coffee", meta: "Cached for offline", tag: "Offline" },
      { title: "Dal Tadka", meta: "Quick 15 min meal", tag: "Saved" },
    ],
  },
]

export function FeaturedPhoneMockup() {
  const [activeTab, setActiveTab] = useState("discover")
  const screen = PHONE_SCREENS.find((s) => s.id === activeTab) || PHONE_SCREENS[0]

  return (
    <div className={styles.phoneWrap}>
      <div className={styles.phoneFrame} aria-label="Indian AI Recipes Android app preview">
        <div className={styles.phoneSpeaker} />
        <div className={styles.phoneScreen}>
          <div className={styles.phoneStatus}>
            <span>Indian AI Recipes</span>
            <span className={styles.phoneBadge}>ANDROID</span>
          </div>

          <p className={styles.phoneHeading}>{screen.heading}</p>

          <div className={styles.phoneCards}>
            {screen.cards.map((card) => (
              <div key={card.title} className={styles.phoneCard}>
                <div>
                  <strong>{card.title}</strong>
                  <small>{card.meta}</small>
                </div>
                <span>{card.tag}</span>
              </div>
            ))}
          </div>

          <div className={styles.phoneTabs} role="tablist" aria-label="App preview screens">
            {PHONE_SCREENS.map((tab) => {
              const Icon = tab.icon
              const isActive = tab.id === activeTab
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={isActive ? styles.phoneTabActive : styles.phoneTab}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <Icon fontSize="inherit" />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export function ProjectPreview({ type }) {
  switch (type) {
    case "ble":
      return (
        <div className={styles.mockupBox} aria-hidden="true">
          <div className={styles.mockupRow}>
            <BluetoothConnected fontSize="small" className={styles.iconCyan} />
            <span>BLE Device · Paired</span>
            <span className={styles.mockupPill}>Realm + Redis</span>
          </div>
          <div className={styles.signalBars}>
            <i style={{ height: "35%" }} />
            <i style={{ height: "55%" }} />
            <i style={{ height: "75%" }} />
            <i style={{ height: "95%" }} />
          </div>
        </div>
      )
    case "liv":
      return (
        <div className={styles.mockupBox} aria-hidden="true">
          <div className={styles.mockupSplit}>
            <div className={styles.miniMetric}>
              <Bedtime fontSize="small" className={styles.iconBlue} />
              <span>Sleep Module</span>
            </div>
            <div className={styles.miniMetric}>
              <DirectionsRun fontSize="small" className={styles.iconCyan} />
              <span>Activity Sync</span>
            </div>
          </div>
          <span className={styles.mockupSub}>Link / Unlink Flow · REST API</span>
        </div>
      )
    case "web":
      return (
        <div className={styles.mockupBox} aria-hidden="true">
          <div className={styles.mockupRow}>
            <Language fontSize="small" className={styles.iconBlue} />
            <span>Next.js · Material UI</span>
            <span className={styles.mockupPill}>Responsive</span>
          </div>
          <div className={styles.wireLines}>
            <span style={{ width: "85%" }} />
            <span style={{ width: "60%" }} />
          </div>
        </div>
      )
    case "recipes-app":
      return (
        <div className={styles.mockupBox} aria-hidden="true">
          <div className={styles.mockupRow}>
            <RestaurantMenu fontSize="small" className={styles.iconCyan} />
            <span>AI Kitchen · Offline Ready</span>
          </div>
          <span className={styles.mockupSub}>React Native · Expo · APK Build</span>
        </div>
      )
    case "recipes-api":
      return (
        <div className={styles.mockupBox} aria-hidden="true">
          <div className={styles.mockupRow}>
            <Terminal fontSize="small" className={styles.iconBlue} />
            <span>POST /api/ai/generate</span>
          </div>
          <span className={styles.mockupSub}>Express 5 · Supabase PostgreSQL</span>
        </div>
      )
    case "resume":
      return (
        <div className={styles.mockupBox} aria-hidden="true">
          <div className={styles.mockupRow}>
            <Description fontSize="small" className={styles.iconCyan} />
            <span>ATS Match &amp; Insights</span>
            <span className={styles.mockupPill}>PDF / DOCX</span>
          </div>
          <div className={styles.wireLines}>
            <span style={{ width: "92%" }} />
            <span style={{ width: "74%" }} />
          </div>
        </div>
      )
    case "dragon":
      return (
        <div className={styles.mockupBox} aria-hidden="true">
          <div className={styles.mockupRow}>
            <AutoAwesome fontSize="small" className={styles.iconCyan} />
            <span>3D Scroll Transformation</span>
          </div>
          <span className={styles.mockupSub}>Canvas · Constellation Lore · Live</span>
        </div>
      )
    case "weather":
      return (
        <div className={styles.mockupBox} aria-hidden="true">
          <div className={styles.mockupRow}>
            <WbSunny fontSize="small" className={styles.iconBlue} />
            <span>Bengaluru · Forecast UI</span>
          </div>
          <span className={styles.mockupSub}>React · Vite · Live Weather</span>
        </div>
      )
    case "iot":
      return (
        <div className={styles.mockupBox} aria-hidden="true">
          <div className={styles.mockupRow}>
            <NotificationsActive fontSize="small" className={styles.iconCyan} />
            <span>Live Telemetry &amp; Alerts</span>
            <span className={styles.mockupPill}>Socket.IO</span>
          </div>
          <span className={styles.mockupSub}>MongoDB · Redis · Docker</span>
        </div>
      )
    default:
      return null
  }
}

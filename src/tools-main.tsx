import { StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import './index.css'
import { InvoiceTool } from './pages/tools/InvoiceTool'
import { ReminderTool } from './pages/tools/ReminderTool'
import { TrackerTool } from './pages/tools/TrackerTool'
import { PunchCardTool } from './pages/tools/PunchCardTool'
import { MeasureSheetTool } from './pages/tools/MeasureSheetTool'
import { PriceTool } from './pages/tools/PriceTool'
import { captureAttribution } from './lib/attribution'

// gm-cz1.28: classify the arrival on EVERY page entry, as src/main.tsx does for home, before React renders.
captureAttribution()

// gm-c9g.2: shared entry for the free tools under /tools/<slug>/.
const slug = location.pathname.replace(/^\/tools\//, '').replace(/\/$/, '')
const el = slug === 'invoice-generator' ? <InvoiceTool /> : slug === 'payment-reminder' ? <ReminderTool /> : slug === 'client-session-tracker' ? <TrackerTool /> : slug === 'session-punch-card' ? <PunchCardTool /> : slug === 'client-measurement-sheet' ? <MeasureSheetTool /> : slug === 'session-price-calculator' ? <PriceTool /> : null
if (el) hydrateRoot(document.getElementById('root')!, <StrictMode>{el}</StrictMode>)

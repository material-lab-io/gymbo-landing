import { StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import './index.css'
import { InvoiceTool } from './pages/tools/InvoiceTool'
import { ReminderTool } from './pages/tools/ReminderTool'
import { TrackerTool } from './pages/tools/TrackerTool'

// gm-c9g.2: shared entry for the free tools under /tools/<slug>/.
const slug = location.pathname.replace(/^\/tools\//, '').replace(/\/$/, '')
const el = slug === 'invoice-generator' ? <InvoiceTool /> : slug === 'payment-reminder' ? <ReminderTool /> : slug === 'client-session-tracker' ? <TrackerTool /> : null
if (el) hydrateRoot(document.getElementById('root')!, <StrictMode>{el}</StrictMode>)

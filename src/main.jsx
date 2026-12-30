import React from 'react'
import ReactDOM from 'react-dom/client'
import './app.css' // before Root, so the template styles come after it
import Root from './auth/Root.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(<Root />)

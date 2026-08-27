import { Router } from '@solidjs/router'
import { render } from 'solid-js/web'

import './styles/global.css'

const root = document.querySelector('app')

if (!root) {
  throw new Error('Application root is missing')
}

render(() => (
  <Router>
    {/* <Route path="/" component={App} /> */}
  </Router>
), root)

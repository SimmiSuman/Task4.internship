import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
import * as serviceWorkerRegistration from './serviceWorkerRegistration'; // PWA registration

ReactDOM.render(<App />, document.getElementById('root'));
serviceWorkerRegistration.register(); // Enable PWA


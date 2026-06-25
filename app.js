import navbar from './components/navbar.js';
import sidebar from './components/sidebar.js';
import hero from './components/hero.js';

function app(){
    return React.createElement('div',{id: 'app'},navbar(),sidebar(), hero())
}
export default app;
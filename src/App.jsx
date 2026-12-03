import React from 'react';
import Sidebar from './components/Sidebar';
import Player from './components/Player';
import Display from './components/Display';

const App = () => (
  <div className="flex h-screen flex-col overflow-hidden bg-black">
    <div className="flex min-h-0 flex-1">
      <Sidebar />
      <Display />
    </div>
    <Player />
  </div>
);

export default App;

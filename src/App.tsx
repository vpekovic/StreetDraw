import React from 'react';
import MapView from './components/MapView';
import PolygonControls from './components/PolygonControls';

const App: React.FC = () => {
  return (
    <div>
      <h1>OpenStreetMap Polygon Drawer</h1>
      <PolygonControls />
      <MapView />
    </div>
  );
};

export default App;
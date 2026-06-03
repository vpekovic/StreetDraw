import React, { useState } from 'react';

const PolygonControls: React.FC<{ onSave: (coordinates: number[][]) => void }> = ({ onSave }) => {
    const [color, setColor] = useState('#000000');

    const handleColorChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setColor(event.target.value);
    };

    const handleSave = () => {
        const coordinates = [[/* Add logic to get polygon coordinates */]];
        onSave(coordinates);
    };

    return (
        <div>
            <label>
                Polygon Outline Color:
                <input type="color" value={color} onChange={handleColorChange} />
            </label>
            <button onClick={handleSave}>Save Polygon</button>
        </div>
    );
};

export default PolygonControls;
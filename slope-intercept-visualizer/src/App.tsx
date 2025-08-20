import React, { useState } from 'react';
import LineGraph from './components/LineGraph';
import './styles/App.css';

const App: React.FC = () => {
    const [slope, setSlope] = useState<number>(0);
    const [intercept, setIntercept] = useState<number>(0);

    const handleSlopeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSlope(Number(event.target.value));
    };

    const handleInterceptChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setIntercept(Number(event.target.value));
    };

    return (
        <div className="app">
            <h1>Slope-Intercept Visualizer</h1>
            <div className="input-container">
                <label>
                    Slope:
                    <input type="number" value={slope} onChange={handleSlopeChange} />
                </label>
                <label>
                    Intercept:
                    <input type="number" value={intercept} onChange={handleInterceptChange} />
                </label>
            </div>
            <LineGraph slope={slope} intercept={intercept} />
        </div>
    );
};

export default App;
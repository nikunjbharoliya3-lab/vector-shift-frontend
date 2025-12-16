// timerNode.js
// Timer/Delay Node - demonstrates BaseNode with numeric input

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const TimerNode = ({ id, data }) => {
    const [delay, setDelay] = useState(data?.delay || 1000);
    const [unit, setUnit] = useState(data?.unit || 'ms');

    return (
        <BaseNode
            id={id}
            title="Timer"
            icon="⏱️"
            inputs={[{ id: 'trigger' }]}
            outputs={[{ id: 'output' }]}
        >
            <div className="node-field">
                <label>Delay</label>
                <input
                    type="number"
                    value={delay}
                    onChange={(e) => setDelay(Number(e.target.value))}
                    min="0"
                />
            </div>
            <div className="node-field">
                <label>Unit</label>
                <select value={unit} onChange={(e) => setUnit(e.target.value)}>
                    <option value="ms">Milliseconds</option>
                    <option value="s">Seconds</option>
                    <option value="m">Minutes</option>
                </select>
            </div>
        </BaseNode>
    );
};

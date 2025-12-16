// apiNode.js
// API Request Node - demonstrates BaseNode with multiple fields

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const ApiNode = ({ id, data }) => {
    const [url, setUrl] = useState(data?.url || 'https://api.example.com');
    const [method, setMethod] = useState(data?.method || 'GET');

    return (
        <BaseNode
            id={id}
            title="API Request"
            icon="🌐"
            inputs={[
                { id: 'headers' },
                { id: 'body' }
            ]}
            outputs={[{ id: 'response' }]}
        >
            <div className="node-field">
                <label>URL</label>
                <input
                    type="text"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://..."
                />
            </div>
            <div className="node-field">
                <label>Method</label>
                <select value={method} onChange={(e) => setMethod(e.target.value)}>
                    <option value="GET">GET</option>
                    <option value="POST">POST</option>
                    <option value="PUT">PUT</option>
                    <option value="DELETE">DELETE</option>
                </select>
            </div>
        </BaseNode>
    );
};

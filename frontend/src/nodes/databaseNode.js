// databaseNode.js
// Database Query Node - demonstrates BaseNode with connection settings

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const DatabaseNode = ({ id, data }) => {
    const [dbType, setDbType] = useState(data?.dbType || 'PostgreSQL');
    const [query, setQuery] = useState(data?.query || 'SELECT * FROM');

    return (
        <BaseNode
            id={id}
            title="Database"
            icon="🗄️"
            inputs={[{ id: 'params' }]}
            outputs={[{ id: 'results' }]}
        >
            <div className="node-field">
                <label>Database</label>
                <select value={dbType} onChange={(e) => setDbType(e.target.value)}>
                    <option value="PostgreSQL">PostgreSQL</option>
                    <option value="MySQL">MySQL</option>
                    <option value="MongoDB">MongoDB</option>
                    <option value="SQLite">SQLite</option>
                </select>
            </div>
            <div className="node-field">
                <label>Query</label>
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="SQL query..."
                />
            </div>
        </BaseNode>
    );
};

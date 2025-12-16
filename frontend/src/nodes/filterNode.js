// filterNode.js
// Filter/Transform Node - demonstrates BaseNode with condition input

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const FilterNode = ({ id, data }) => {
    const [condition, setCondition] = useState(data?.condition || '');
    const [operator, setOperator] = useState(data?.operator || 'equals');

    return (
        <BaseNode
            id={id}
            title="Filter"
            icon="🔍"
            inputs={[{ id: 'input' }]}
            outputs={[
                { id: 'passed' },
                { id: 'rejected' }
            ]}
        >
            <div className="node-field">
                <label>Operator</label>
                <select value={operator} onChange={(e) => setOperator(e.target.value)}>
                    <option value="equals">Equals</option>
                    <option value="contains">Contains</option>
                    <option value="startsWith">Starts With</option>
                    <option value="endsWith">Ends With</option>
                    <option value="greaterThan">Greater Than</option>
                    <option value="lessThan">Less Than</option>
                </select>
            </div>
            <div className="node-field">
                <label>Value</label>
                <input
                    type="text"
                    value={condition}
                    onChange={(e) => setCondition(e.target.value)}
                    placeholder="Filter value..."
                />
            </div>
        </BaseNode>
    );
};

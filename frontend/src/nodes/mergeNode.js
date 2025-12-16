// mergeNode.js
// Merge Node - demonstrates BaseNode with multiple inputs merging to one output

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const MergeNode = ({ id, data }) => {
    const [mergeType, setMergeType] = useState(data?.mergeType || 'concat');

    return (
        <BaseNode
            id={id}
            title="Merge"
            icon="🔀"
            inputs={[
                { id: 'input1' },
                { id: 'input2' },
                { id: 'input3' }
            ]}
            outputs={[{ id: 'merged' }]}
        >
            <div className="node-field">
                <label>Merge Type</label>
                <select value={mergeType} onChange={(e) => setMergeType(e.target.value)}>
                    <option value="concat">Concatenate</option>
                    <option value="array">Array</option>
                    <option value="object">Object</option>
                    <option value="sum">Sum</option>
                </select>
            </div>
            <p className="node-description">Merges 3 inputs into 1 output</p>
        </BaseNode>
    );
};

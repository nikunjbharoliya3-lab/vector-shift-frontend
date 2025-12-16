// textNode.js
// Part 3: Text Node with dynamic sizing and variable handle detection

import { useState, useEffect, useRef } from 'react';
import { BaseNode } from './BaseNode';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const [nodeSize, setNodeSize] = useState({ width: 250, height: 120 });
  const textareaRef = useRef(null);

  // Extract variables from text ({{ variableName }} pattern)
  useEffect(() => {
    // Pattern: {{ followed by optional whitespace, valid JS identifier, optional whitespace, }}
    const variablePattern = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const matches = [...currText.matchAll(variablePattern)];
    const uniqueVars = [...new Set(matches.map(m => m[1]))];
    setVariables(uniqueVars);
  }, [currText]);

  // Dynamic sizing based on content
  useEffect(() => {
    if (textareaRef.current) {
      const lines = currText.split('\n').length;
      const maxLineLength = Math.max(...currText.split('\n').map(l => l.length));

      // Calculate dimensions
      const minWidth = 250;
      const minHeight = 120;
      const charWidth = 8;
      const lineHeight = 24;

      const calculatedWidth = Math.max(minWidth, Math.min(400, maxLineLength * charWidth + 60));
      const calculatedHeight = Math.max(minHeight, lines * lineHeight + 80);

      setNodeSize({ width: calculatedWidth, height: calculatedHeight });
    }
  }, [currText]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };


  return (
    <BaseNode
      id={id}
      title="Text"
      icon="📝"
      className="text-node"
      style={{
        width: nodeSize.width,
        minHeight: nodeSize.height
      }}
      inputs={variables.map(v => ({ id: v }))}
      outputs={[{ id: 'output' }]}
    >
      <div className="node-field">
        <label>Text</label>
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={handleTextChange}
          className="text-node-textarea"
          placeholder="Enter text... Use {{ variableName }} for variables"
        />
      </div>
      {variables.length > 0 && (
        <div className="variable-badges">
          {variables.map(v => (
            <span key={v} className="variable-badge">{v}</span>
          ))}
        </div>
      )}
    </BaseNode>
  );
};

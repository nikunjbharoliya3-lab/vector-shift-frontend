// llmNode.js

import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      title="LLM"
      icon="🤖"
      inputs={[
        { id: 'system' },
        { id: 'prompt' }
      ]}
      outputs={[{ id: 'response' }]}
    >
      <p className="node-description">This is a LLM node.</p>
    </BaseNode>
  );
};

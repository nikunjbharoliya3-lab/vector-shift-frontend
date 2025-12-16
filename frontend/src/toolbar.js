// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {

    return (
        <div className="pipeline-toolbar">
            <div className="toolbar-header">
                <h1 className="toolbar-title">⚡ VectorShift Pipeline</h1>
            </div>
            <div className="toolbar-nodes">
                <DraggableNode type='customInput' label='Input' icon='📥' />
                <DraggableNode type='customOutput' label='Output' icon='📤' />
                <DraggableNode type='text' label='Text' icon='📝' />
                <DraggableNode type='llm' label='LLM' icon='🤖' />
                <DraggableNode type='api' label='API' icon='🌐' />
                <DraggableNode type='database' label='Database' icon='🗄️' />
                <DraggableNode type='filter' label='Filter' icon='🔍' />
                <DraggableNode type='merge' label='Merge' icon='🔀' />
                <DraggableNode type='timer' label='Timer' icon='⏱️' />
            </div>
        </div>
    );
};

// ui.js
// Displays the interactive pipeline builder canvas

import { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap, useNodesState, useEdgesState } from 'reactflow';
import { useReactFlow } from 'reactflow';
import { InputNode } from './nodes/inputNode';
import { OutputNode } from './nodes/outputNode';
import { TextNode } from './nodes/textNode';
import { LLMNode } from './nodes/llmNode';
import { ApiNode } from './nodes/apiNode';
import { DatabaseNode } from './nodes/databaseNode';
import { FilterNode } from './nodes/filterNode';
import { MergeNode } from './nodes/mergeNode';
import { TimerNode } from './nodes/timerNode';

import 'reactflow/dist/style.css';

const gridSize = 20;
const proOptions = { hideAttribution: true };

const nodeTypes = {
    customInput: InputNode,
    customOutput: OutputNode,
    text: TextNode,
    llm: LLMNode,
    api: ApiNode,
    database: DatabaseNode,
    filter: FilterNode,
    merge: MergeNode,
    timer: TimerNode
};

const selector = (state) => ({
    nodes: state.nodes,
    edges: state.edges,
    onNodesChange: state.onNodesChange,
    onEdgesChange: state.onEdgesChange,
    onConnect: state.onConnect,
});

export const PipelineUI = () => {
    const reactFlowWrapper = useRef(null);
    const [nodes, setNodes, onNodesChange] = useNodesState([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);
    const [reactFlowInstance, setReactFlowInstance] = useState(null);
    const { screenToFlowPosition } = useReactFlow();

    const getInitNodeData = (nodeID, type) => {
        let nodeData = { id: nodeID, nodeType: `${type}` };
        return nodeData;
    };

    const onDrop = useCallback(
        (event) => {
            event.preventDefault();

            const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
            if (event?.dataTransfer?.getData('application/reactflow')) {
                const appData = JSON.parse(event.dataTransfer.getData('application/reactflow'));
                const type = appData?.nodeType;

                // check if the dropped element is valid
                if (typeof type === 'undefined' || !type) {
                    return;
                }

                const position = {
                    x: event.clientX - reactFlowBounds.left,
                    y: event.clientY - reactFlowBounds.top,
                };

                // Use screenToFlowPosition if available (newer reactflow), or manual calc
                // manual calc is safer if version is mixed
                const newNode = {
                    id: `node_${nodes.length + 1}_${Date.now()}`,
                    type,
                    position,
                    data: getInitNodeData(`node_${nodes.length + 1}`, type),
                };

                setNodes((nds) => nds.concat(newNode));
            }
        },
        [nodes, setNodes]
    );

    const onDragOver = useCallback((event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    // Handle connections
    const onConnect = useCallback((params) => {
        setEdges((eds) => {
            // Basic connection logic - can be enhanced
            return [...eds, { ...params, id: `e${params.source}-${params.target}_${Date.now()}` }]
        });
    }, [setEdges]);


    return (
        <div ref={reactFlowWrapper} className="reactflow-wrapper">
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onDrop={onDrop}
                onDragOver={onDragOver}
                onInit={setReactFlowInstance}
                nodeTypes={nodeTypes}
                proOptions={proOptions}
                snapGrid={[gridSize, gridSize]}
                connectionLineType="smoothstep"
            >
                <Background color="#6366f1" gap={gridSize} size={1} style={{ opacity: 0.1 }} />
                <Controls className="flow-controls" />
                <MiniMap className="flow-minimap"
                    nodeStrokeColor={(n) => {
                        if (n.type === 'customInput') return '#6366f1';
                        if (n.type === 'customOutput') return '#ec4899';
                        if (n.type === 'text') return '#f59e0b';
                        return '#64748b';
                    }}
                    nodeColor={(n) => {
                        return '#1e293b';
                    }}
                />
            </ReactFlow>
        </div>
    );
}

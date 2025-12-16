// submit.js
// Submit button to parse the pipeline

import { useReactFlow } from 'reactflow';
import { useState } from 'react';

export const SubmitButton = () => {
    const { getNodes, getEdges } = useReactFlow();
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleSubmit = async () => {
        const nodes = getNodes();
        const edges = getEdges();

        setIsLoading(true);

        try {
            // Prepare data for backend
            const payload = {
                nodes: nodes.map(node => ({ id: node.id, ...node.data })),
                edges: edges.map(edge => ({ source: edge.source, target: edge.target }))
            };

            const response = await fetch('http://127.0.0.1:8000/pipelines/parse', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });

            const data = await response.json();
            setResult(data);
            setIsModalOpen(true);

        } catch (error) {
            console.error('Error submitting pipeline:', error);
            alert('Failed to submit pipeline. Is the backend running?');
        } finally {
            setIsLoading(false);
        }
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setResult(null);
    };

    return (
        <div className="submit-section">
            <button
                className="submit-button"
                onClick={handleSubmit}
                disabled={isLoading}
            >
                <span className="submit-button-icon">{isLoading ? '⏳' : '🚀'}</span>
                {isLoading ? 'Submitting...' : 'Submit Pipeline'}
            </button>

            {isModalOpen && result && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <span className="modal-icon">📊</span>
                            <h2 className="modal-title">Pipeline Analysis</h2>
                        </div>

                        <div className="dag-status-container">
                            <div className={`dag-status ${result.is_dag ? 'is-dag' : 'not-dag'}`}>
                                {result.is_dag ? '✅ Pipeline is a Valid DAG' : '❌ Cyclic Dependencies Detected'}
                            </div>
                        </div>

                        <div className="modal-stats">
                            <div className="stat-card">
                                <div className="stat-value">{result.num_nodes}</div>
                                <div className="stat-label">Nodes</div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-value">{result.num_edges}</div>
                                <div className="stat-label">Edges</div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-value">{result.is_dag ? 'Yes' : 'No'}</div>
                                <div className="stat-label">Is DAG</div>
                            </div>
                        </div>

                        <button className="modal-close-btn" onClick={closeModal}>
                            Close Analysis
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

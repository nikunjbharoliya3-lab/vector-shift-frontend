from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any
from collections import defaultdict, deque

app = FastAPI()

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class PipelineData(BaseModel):
    nodes: List[Dict[str, Any]]
    edges: List[Dict[str, Any]]


def is_dag(nodes: List[Dict], edges: List[Dict]) -> bool:
    """
    Check if the graph forms a Directed Acyclic Graph (DAG) using Kahn's algorithm.
    Returns True if the graph is a DAG, False if it contains cycles.
    """
    if not nodes:
        return True
    
    # Build adjacency list and in-degree count
    # Extract node IDs from the nodes list
    node_ids = set(node.get('id') for node in nodes if node.get('id'))
    
    if not node_ids:
        return True
    
    # Build graph from edges
    in_degree = defaultdict(int)
    adjacency = defaultdict(list)
    
    # Initialize all nodes with 0 in-degree
    for node_id in node_ids:
        in_degree[node_id] = 0
    
    # Process edges
    for edge in edges:
        source = edge.get('source')
        target = edge.get('target')
        
        if source and target and source in node_ids and target in node_ids:
            adjacency[source].append(target)
            in_degree[target] += 1
    
    # Kahn's algorithm for topological sort
    # Start with nodes that have no incoming edges
    queue = deque([node_id for node_id in node_ids if in_degree[node_id] == 0])
    visited_count = 0
    
    while queue:
        current = queue.popleft()
        visited_count += 1
        
        for neighbor in adjacency[current]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)
    
    # If we visited all nodes, it's a DAG
    # If not, there's a cycle
    return visited_count == len(node_ids)


@app.get('/')
def read_root():
    return {'Ping': 'Pong'}


@app.post('/pipelines/parse')
def parse_pipeline(pipeline: PipelineData):
    """
    Parse the pipeline and return analysis:
    - num_nodes: Number of nodes in the pipeline
    - num_edges: Number of edges (connections) in the pipeline  
    - is_dag: Whether the pipeline forms a valid DAG
    """
    nodes = pipeline.nodes
    edges = pipeline.edges
    
    num_nodes = len(nodes)
    num_edges = len(edges)
    is_dag_result = is_dag(nodes, edges)
    
    return {
        'num_nodes': num_nodes,
        'num_edges': num_edges,
        'is_dag': is_dag_result
    }

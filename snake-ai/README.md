# Snake AI - Genetic Algorithm + Neural Network

AI agent that learns to play Snake using genetic algorithms and neural networks.

## Overview
- **Course:** COSC343 - Artificial Intelligence
- **Tech:** Python, NumPy
- **Approach:** Genetic algorithm evolves neural network weights over generations

## Features
- Neural network-based decision making
- Genetic algorithm for training (selection, crossover, mutation)
- Pygame visualization
- Trained agent achieves ~158 avg score vs random agent

## Usage
```bash
pip install -r requirements.txt
python snakes.py          # Run simulation
python vis_pygame.py      # Visualize gameplay
```

## Files
- `my_agent.py` - Neural network agent implementation
- `snakes.py` - Game logic and GA training loop
- `vis_pygame.py` - Pygame visualization
- `saved/` - Trained model weights

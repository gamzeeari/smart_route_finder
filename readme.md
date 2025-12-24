# 🚀 Muğla SmartNav: AI-Powered Path Finder

### 📌 Project Overview
[cite_start]Muğla SmartNav is a web-based map application designed to compute and visualize the shortest path between user-selected points in Muğla, Turkey[cite: 2, 9]. [cite_start]Utilizing **Dijkstra's Algorithm**, the system processes real-world road networks to provide accurate routing, distance calculation, and turn-by-turn directions[cite: 4, 13, 15].

### 🛠️ Technologies & Libraries
* [cite_start]**Frontend:** HTML5, CSS3 (Modern Glassmorphism UI), and JavaScript[cite: 18, 42, 43, 44].
* [cite_start]**Map Engine:** Leaflet.js for interactive map visualization[cite: 19, 24].
* [cite_start]**Routing Engine:** OSRM (Open Source Routing Machine) implementing Dijkstra's Algorithm on OpenStreetMap data[cite: 20, 29].

### 🚀 Key Features
* [cite_start]**Interactive Node Selection:** Users can click on the map to set a start point, multiple intermediate waypoints, and a final destination[cite: 11, 27].
* [cite_start]**Real-Road Routing:** Unlike Euclidean distance, this app calculates paths based on actual road geometry and weighted edges (distance/time)[cite: 12, 31].
* [cite_start]**Dynamic Visualization:** Paths are rendered using colored polylines, with automatic map fitting[cite: 14, 33].
* [cite_start]**Live Statistics:** Instant display of total distance in kilometers and estimated travel time in minutes[cite: 15, 34].
* [cite_start]**Navigation Log:** Detailed turn-by-turn instructions for the computed route[cite: 34].

### 💻 Installation & Setup
1. [cite_start]Clone this repository to your local machine[cite: 88].
2. No complex installation is required. [cite_start]Simply open `index.html` in a modern web browser[cite: 42].
3. For the best experience, using a local development server (like VS Code Live Server) is recommended to handle API requests smoothly.
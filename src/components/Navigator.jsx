import { useEffect } from 'react'
import './Navigator.css'
import campusMapImage from '../assets/campus1.jpeg'

function Navigator() {
  useEffect(() => {
    // Campus Graph Data with pathfinding
    const campusGraph = {
      nodes: {
        'reception': { x: 80, y: 63, name: 'Reception' },
        'library': { x: 67, y: 53, name: 'Central Library' },
        'ab1': { x: 39, y: 60, name: 'Academic Block 1' },
        'ab2': { x: 40, y: 25, name: 'Academic Block 2' },
        'ab3': { x: 30, y: 36, name: 'Academic Block 3' },
        'ab5': { x: 65, y: 33, name: 'Academic Block 5' },
        'bblock': { x: 34, y: 16, name: 'B Block' },
        'cblock': { x: 45, y: 16, name: 'C Block' },
        'delta': { x: 56, y: 19, name: 'Delta Block' },
        'hostel-a': { x: 16, y: 67, name: 'Hostel A Block' },
        'hostel-d': { x: 23, y: 84, name: 'Hostel D Block' },
        'gym': { x: 33, y: 83, name: 'Gym Khanna' },
        'sports': { x: 76, y: 36, name: 'Sports Complex' },
        'cafeteria1': { x: 41, y: 65, name: 'Cafeteria (North)' },
        'cafeteria2': { x: 52, y: 66, name: 'Cafeteria (South)' },
        'vmart': { x: 14, y: 34, name: 'V-Mart' },
        'vatm': { x: 11, y: 44, name: 'V-ATM' },
        'north-square': { x: 35, y: 46, name: 'North Square' },
        'guest-house': { x: 52, y: 75, name: 'Guest House' },
        'r_lo1': { x: 13, y: 56, name: 'Road' },
        'r_lo2': { x: 11, y: 39, name: 'Road' },
        'r_lo3': { x: 22, y: 21, name: 'Road' },
        'r_li1': { x: 25, y: 63, name: 'Road' },
        'r_li2': { x: 23, y: 52, name: 'Road' },
        'r_li3': { x: 24, y: 43, name: 'Road' },
        'r_b1': { x: 41, y: 82, name: 'Road' },
        'r_b2': { x: 48, y: 79, name: 'Road' },
        'r_mid1': { x: 41, y: 50, name: 'Road' },
        'r_p1': { x: 48, y: 43, name: 'Road' },
        'r_ra': { x: 56, y: 51, name: 'Road' },
        'r_gazebo': { x: 47, y: 30, name: 'Road' },
        'r_top1': { x: 50, y: 24, name: 'Road' },
        'r_lib_r': { x: 71, y: 59, name: 'Road' },
        'r_tr1': { x: 64, y: 22, name: 'Road' },
        'r_tr2': { x: 68, y: 27, name: 'Road' }
      },
      edges: [
        ['hostel-d', 'hostel-a'],
        ['hostel-a', 'r_lo1'],
        ['r_lo1', 'vatm'],
        ['vatm', 'r_lo2'],
        ['r_lo2', 'vmart'],
        ['vmart', 'r_lo3'],
        ['r_lo3', 'bblock'],
        ['hostel-d', 'gym'],
        ['gym', 'r_b1'],
        ['r_b1', 'r_b2'],
        ['r_b2', 'guest-house'],
        ['guest-house', 'cafeteria2'],
        ['hostel-a', 'r_li1'],
        ['r_li1', 'r_li2'],
        ['r_li2', 'r_li3'],
        ['r_li3', 'ab3'],
        ['ab3', 'vmart'],
        ['ab3', 'ab2'],
        ['ab2', 'bblock'],
        ['r_li1', 'cafeteria1'],
        ['cafeteria1', 'ab1'],
        ['ab1', 'r_mid1'],
        ['r_mid1', 'north-square'],
        ['north-square', 'ab3'],
        ['cafeteria1', 'cafeteria2'],
        ['r_mid1', 'r_p1'],
        ['r_p1', 'r_ra'],
        ['r_p1', 'r_gazebo'],
        ['r_gazebo', 'r_top1'],
        ['r_top1', 'delta'],
        ['r_gazebo', 'ab2'],
        ['cafeteria2', 'r_ra'],
        ['r_ra', 'library'],
        ['r_ra', 'ab5'],
        ['library', 'r_lib_r'],
        ['r_lib_r', 'reception'],
        ['r_lib_r', 'sports'],
        ['sports', 'ab5'],
        ['ab5', 'r_tr2'],
        ['r_tr2', 'r_tr1'],
        ['r_tr1', 'delta'],
        ['delta', 'cblock'],
        ['cblock', 'bblock']
      ]
    }

    const graph = {}
    Object.keys(campusGraph.nodes).forEach(node => {
      graph[node] = []
    })

    campusGraph.edges.forEach(([from, to]) => {
      if (!campusGraph.nodes[from] || !campusGraph.nodes[to]) return
      const nodeA = campusGraph.nodes[from]
      const nodeB = campusGraph.nodes[to]
      const weight = Math.sqrt(Math.pow(nodeA.x - nodeB.x, 2) + Math.pow(nodeA.y - nodeB.y, 2))
      
      graph[from].push({ node: to, weight })
      graph[to].push({ node: from, weight })
    })

    // Dijkstra's Algorithm
    function dijkstra(graph, start, end) {
      const distances = {}
      const previous = {}
      const unvisited = new Set(Object.keys(graph))

      Object.keys(graph).forEach(node => {
        distances[node] = Infinity
        previous[node] = null
      })
      distances[start] = 0

      while (unvisited.size > 0) {
        let current = null
        let minDistance = Infinity

        unvisited.forEach(node => {
          if (distances[node] < minDistance) {
            minDistance = distances[node]
            current = node
          }
        })
        //stopping condition
        if (current === null || current === end) break
        unvisited.delete(current)

        graph[current].forEach(({ node, weight }) => {
          const alt = distances[current] + weight
          if (alt < distances[node]) {
            distances[node] = alt
            previous[node] = current
          }
        })
      }

      const path = []
      let current = end
      while (current !== null) {
        path.unshift(current)
        current = previous[current]
      }

      return distances[end] !== Infinity ? path : null
    }

    function drawPath(path) {
      const svg = document.getElementById('svgOverlay')
      if (!svg) return
      
      svg.innerHTML = ''
      
      if (!path || path.length < 2) return

      const mapCanvas = document.getElementById('mapCanvas')
      const mapWidth = mapCanvas.offsetWidth
      const mapHeight = mapCanvas.offsetHeight

      // Draw path line
      let pathData = `M ${campusGraph.nodes[path[0]].x * mapWidth / 100} ${campusGraph.nodes[path[0]].y * mapHeight / 100}`
      
      for (let i = 1; i < path.length; i++) {
        const node = campusGraph.nodes[path[i]]
        pathData += ` L ${node.x * mapWidth / 100} ${node.y * mapHeight / 100}`
      }

      const pathLine = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      pathLine.setAttribute('d', pathData)
      pathLine.setAttribute('stroke', '#2563eb')
      pathLine.setAttribute('stroke-width', '3')
      pathLine.setAttribute('fill', 'none')
      pathLine.setAttribute('stroke-linecap', 'round')
      pathLine.setAttribute('stroke-linejoin', 'round')
      svg.appendChild(pathLine)

      // Draw waypoints
      path.forEach((nodeId, index) => {
        const node = campusGraph.nodes[nodeId]
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
        circle.setAttribute('cx', node.x * mapWidth / 100)
        circle.setAttribute('cy', node.y * mapHeight / 100)
        circle.setAttribute('r', index === 0 || index === path.length - 1 ? '5' : '3')
        circle.setAttribute('fill', index === 0 ? '#2e7d32' : index === path.length - 1 ? '#d32f2f' : '#2563eb')
        svg.appendChild(circle)
      })
    }

    function displayRouteInfo(path) {
      const infoPanel = document.getElementById('infoPanel')
      if (!infoPanel || !path) return

      let totalDistance = 0
      for (let i = 0; i < path.length - 1; i++) {
        const from = campusGraph.nodes[path[i]]
        const to = campusGraph.nodes[path[i + 1]]
        totalDistance += Math.sqrt(Math.pow(from.x - to.x, 2) + Math.pow(from.y - to.y, 2))
      }

      const distanceMeters = Math.round(totalDistance * 12)
      const walkingTimeMinutes = Math.max(1, Math.round(distanceMeters / 80))
      
      document.getElementById('totalDistance').textContent = distanceMeters + 'm'
      document.getElementById('walkingTime').textContent = walkingTimeMinutes + ' min'
      document.getElementById('numTurns').textContent = path.length - 1

      const pathSteps = document.getElementById('pathSteps')
      pathSteps.innerHTML = ''
      
      path.forEach((nodeId, index) => {
        const node = campusGraph.nodes[nodeId]
        const step = document.createElement('div')
        step.className = 'step'
        step.innerHTML = `
          <div class="step-number">${index + 1}</div>
          <div class="step-text">${node.name}</div>
        `
        pathSteps.appendChild(step)
      })

      infoPanel.style.display = 'block'
    }

    // Event Listeners
    const findPathBtn = document.getElementById('findPath')
    const clearPathBtn = document.getElementById('clearPath')
    
    if (findPathBtn) {
      findPathBtn.addEventListener('click', () => {
        const startPoint = document.getElementById('startPoint').value
        const endPoint = document.getElementById('endPoint').value

        if (!startPoint || !endPoint) {
          alert('Please select both starting location and destination')
          return
        }

        const path = dijkstra(graph, startPoint, endPoint)
        if (path) {
          drawPath(path)
          displayRouteInfo(path)
        } else {
          alert('No path found between selected locations')
          document.getElementById('infoPanel').style.display = 'none'
        }
      })
    }

    if (clearPathBtn) {
      clearPathBtn.addEventListener('click', () => {
        const svg = document.getElementById('svgOverlay')
        if (svg) svg.innerHTML = ''
        document.getElementById('infoPanel').style.display = 'none'
        document.getElementById('startPoint').value = ''
        document.getElementById('endPoint').value = ''
      })
    }

    // Cleanup
    return () => {
      if (findPathBtn) findPathBtn.removeEventListener('click', null)
      if (clearPathBtn) clearPathBtn.removeEventListener('click', null)
    }
  }, [])

  return (
    <main className="page-content navigator-page">
      <div className="navigator-container">
        <header>
          <h1>VIT Chennai Campus Navigator</h1>
          <div className="subtitle">Find the shortest path between campus locations</div>
        </header>

        <div className="control-panel">
          <div className="control-grid">
            <div className="form-group">
              <label htmlFor="startPoint">Start:</label>
              <select id="startPoint">
                <option value="">Select Starting Location</option>
                <option value="reception">Reception</option>
                <option value="library">Central Library</option>
                <option value="ab1">Academic Block 1</option>
                <option value="ab2">Academic Block 2</option>
                <option value="ab3">Academic Block 3</option>
                <option value="ab5">Academic Block 5</option>
                <option value="bblock">B Block</option>
                <option value="cblock">C Block</option>
                <option value="delta">Delta Block</option>
                <option value="hostel-a">Hostel A Block</option>
                <option value="hostel-d">Hostel D Block</option>
                <option value="gym">Gym Khanna</option>
                <option value="sports">Sports</option>
                <option value="cafeteria1">Cafeteria (North)</option>
                <option value="cafeteria2">Cafeteria (South)</option>
                <option value="vmart">V-Mart</option>
                <option value="vatm">V-ATM</option>
                <option value="north-square">North Square</option>
                <option value="guest-house">Guest House</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="endPoint">Destination:</label>
              <select id="endPoint">
                <option value="">Select Destination</option>
                <option value="reception">Reception</option>
                <option value="library">Central Library</option>
                <option value="ab1">Academic Block 1</option>
                <option value="ab2">Academic Block 2</option>
                <option value="ab3">Academic Block 3</option>
                <option value="ab5">Academic Block 5</option>
                <option value="bblock">B Block</option>
                <option value="cblock">C Block</option>
                <option value="delta">Delta Block</option>
                <option value="hostel-a">Hostel A Block</option>
                <option value="hostel-d">Hostel D Block</option>
                <option value="gym">Gym Khanna</option>
                <option value="sports">Sports</option>
                <option value="cafeteria1">Cafeteria (North)</option>
                <option value="cafeteria2">Cafeteria (South)</option>
                <option value="vmart">V-Mart</option>
                <option value="vatm">V-ATM</option>
                <option value="north-square">North Square</option>
                <option value="guest-house">Guest House</option>
              </select>
            </div>
          </div>

          <div className="button-group">
            <button id="findPath">Find Shortest Path</button>
            <button id="clearPath">Clear Route</button>
          </div>
        </div>

        <div className="map-container">
          <div className="map-wrapper">
            <img 
              id="mapCanvas" 
              src={campusMapImage}
              alt="VIT Chennai Campus Map"
            />
            <svg id="svgOverlay" width="100%" height="100%"></svg>
          </div>
        </div>

        <div className="info-panel" id="infoPanel" style={{ display: 'none' }}>
          <h3>Route Information</h3>
          <div className="route-info">
            <div className="stat">
              <div className="stat-label">Distance</div>
              <div className="stat-value" id="totalDistance">--</div>
            </div>
            <div className="stat">
              <div className="stat-label">Walking Time</div>
              <div className="stat-value" id="walkingTime">--</div>
            </div>
            <div className="stat">
              <div className="stat-label">Landmarks Passed</div>
              <div className="stat-value" id="numTurns">--</div>
            </div>
          </div>
          <div className="path-steps" id="pathSteps"></div>
        </div>
      </div>
    </main>
  )
}

export default Navigator
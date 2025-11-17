// D3.js Visualization Functions

// Global data cache
let foodData = [];

// Fetch food data on page load
async function loadFoodData() {
    try {
        const response = await fetch('/api/food-data');
        foodData = await response.json();
        console.log('Food data loaded:', foodData);
    } catch (error) {
        console.error('Error loading food data:', error);
    }
}

// Call on page load
loadFoodData();

// SECTION 10: PIE CHART
async function generatePieChart() {
    const min = parseInt(document.getElementById('pie-min').value);
    const max = parseInt(document.getElementById('pie-max').value);
    
    try {
        const response = await fetch(`/api/food-data/filter?min=${min}&max=${max}`);
        const data = await response.json();
        
        if (data.length === 0) {
            alert('No data in this range!');
            return;
        }
        
        createPieChart(data);
    } catch (error) {
        console.error('Error:', error);
        alert('Failed to generate pie chart');
    }
}

function createPieChart(data) {
    // Clear existing chart
    d3.select('#pie-chart').selectAll('*').remove();
    
    // Chart dimensions - 80-90% of screen width
    const containerWidth = document.getElementById('pie-chart').clientWidth;
    const width = Math.min(containerWidth * 0.85, 800);
    const height = 600;
    const radius = Math.min(width, height) / 2 - 100;
    
    // Create SVG
    const svg = d3.select('#pie-chart')
        .append('svg')
        .attr('width', width)
        .attr('height', height)
        .append('g')
        .attr('transform', `translate(${width / 2}, ${height / 2})`);
    
    // Color scale
    const color = d3.scaleOrdinal()
        .domain(data.map(d => d.food))
        .range(d3.schemeSet3);
    
    // Pie layout
    const pie = d3.pie()
        .value(d => d.amount)
        .sort(null);
    
    // Arc generators
    const arc = d3.arc()
        .innerRadius(0)
        .outerRadius(radius);
    
    const labelArc = d3.arc()
        .innerRadius(radius * 0.5)
        .outerRadius(radius * 0.5);
    
    const outerArc = d3.arc()
        .innerRadius(radius * 1.2)
        .outerRadius(radius * 1.2);
    
    // Calculate total and percentages
    const total = d3.sum(data, d => d.amount);
    
    // Create pie slices
    const slices = svg.selectAll('.slice')
        .data(pie(data))
        .enter()
        .append('g')
        .attr('class', 'slice');
    
    // Add paths (pie slices)
    slices.append('path')
        .attr('class', 'pie-slice')
        .attr('d', arc)
        .attr('fill', d => color(d.data.food))
        .transition()
        .duration(1000)
        .attrTween('d', function(d) {
            const interpolate = d3.interpolate({ startAngle: 0, endAngle: 0 }, d);
            return function(t) {
                return arc(interpolate(t));
            };
        });
    
    // Add percentage labels INSIDE each slice
    slices.append('text')
        .attr('class', 'slice-value')
        .attr('transform', d => `translate(${labelArc.centroid(d)})`)
        .attr('text-anchor', 'middle')
        .style('opacity', 0)
        .text(d => {
            const percent = ((d.data.amount / total) * 100).toFixed(1);
            return `${percent}%`;
        })
        .transition()
        .delay(1000)
        .duration(500)
        .style('opacity', 1);
    
    // Add food name labels OUTSIDE each slice
    slices.append('text')
        .attr('class', 'slice-label')
        .attr('transform', d => {
            const pos = outerArc.centroid(d);
            const midAngle = d.startAngle + (d.endAngle - d.startAngle) / 2;
            pos[0] = radius * 1.25 * (midAngle < Math.PI ? 1 : -1);
            return `translate(${pos})`;
        })
        .attr('text-anchor', d => {
            const midAngle = d.startAngle + (d.endAngle - d.startAngle) / 2;
            return midAngle < Math.PI ? 'start' : 'end';
        })
        .style('opacity', 0)
        .text(d => d.data.food)
        .transition()
        .delay(1000)
        .duration(500)
        .style('opacity', 1);
    
    // Add polylines connecting slices to labels
    slices.append('polyline')
        .attr('stroke', '#999')
        .attr('stroke-width', 1.5)
        .attr('fill', 'none')
        .attr('points', d => {
            const pos = outerArc.centroid(d);
            const midAngle = d.startAngle + (d.endAngle - d.startAngle) / 2;
            pos[0] = radius * 1.25 * (midAngle < Math.PI ? 1 : -1);
            return [labelArc.centroid(d), outerArc.centroid(d), pos];
        })
        .style('opacity', 0)
        .transition()
        .delay(1000)
        .duration(500)
        .style('opacity', 0.5);
}

// SECTION 11: VERTICAL BAR CHART
async function generateBarChart() {
    const min = parseInt(document.getElementById('bar-min').value);
    const max = parseInt(document.getElementById('bar-max').value);
    
    try {
        const response = await fetch(`/api/food-data/filter?min=${min}&max=${max}`);
        let data = await response.json();
        
        if (data.length === 0) {
            alert('No data in this range!');
            return;
        }
        
        // Sort by amount descending (largest at top)
        data.sort((a, b) => b.amount - a.amount);
        
        createBarChart(data);
    } catch (error) {
        console.error('Error:', error);
        alert('Failed to generate bar chart');
    }
}

function createBarChart(data) {
    // Clear existing chart
    d3.select('#bar-chart').selectAll('*').remove();
    
    // Chart dimensions - 70-90% of screen width
    const containerWidth = document.getElementById('bar-chart').clientWidth;
    const width = Math.min(containerWidth * 0.8, 900);
    const height = Math.max(data.length * 60, 400);
    const margin = { top: 40, right: 100, bottom: 40, left: 100 };
    
    // Create SVG
    const svg = d3.select('#bar-chart')
        .append('svg')
        .attr('width', width)
        .attr('height', height);
    
    const chartWidth = width - margin.left - margin.right;
    const chartHeight = height - margin.top - margin.bottom;
    
    const g = svg.append('g')
        .attr('transform', `translate(${margin.left}, ${margin.top})`);
    
    // Scales
    const x = d3.scaleLinear()
        .domain([0, d3.max(data, d => d.amount)])
        .range([0, chartWidth]);
    
    const y = d3.scaleBand()
        .domain(data.map(d => d.food))
        .range([0, chartHeight])
        .padding(0.2);
    
    // Add bars (green color)
    g.selectAll('.bar')
        .data(data)
        .enter()
        .append('rect')
        .attr('class', 'bar')
        .attr('x', 0)
        .attr('y', d => y(d.food))
        .attr('width', 0)
        .attr('height', y.bandwidth())
        .transition()
        .duration(1000)
        .attr('width', d => x(d.amount));
    
    // Add food name labels INSIDE bars (right side)
    g.selectAll('.bar-label-inside')
        .data(data)
        .enter()
        .append('text')
        .attr('class', 'bar-label-inside')
        .attr('x', d => x(d.amount) - 10)
        .attr('y', d => y(d.food) + y.bandwidth() / 2)
        .attr('dy', '0.35em')
        .attr('text-anchor', 'end')
        .style('opacity', 0)
        .text(d => d.food)
        .transition()
        .delay(1000)
        .duration(500)
        .style('opacity', 1);
    
    // Add amount labels OUTSIDE bars (left side)
    g.selectAll('.bar-label-outside')
        .data(data)
        .enter()
        .append('text')
        .attr('class', 'bar-label-outside')
        .attr('x', -10)
        .attr('y', d => y(d.food) + y.bandwidth() / 2)
        .attr('dy', '0.35em')
        .attr('text-anchor', 'end')
        .style('opacity', 0)
        .text(d => d.amount)
        .transition()
        .delay(1000)
        .duration(500)
        .style('opacity', 1);
    
    // Add title
    svg.append('text')
        .attr('x', width / 2)
        .attr('y', 25)
        .attr('text-anchor', 'middle')
        .style('font-size', '18px')
        .style('font-weight', 'bold')
        .style('fill', '#333')
        .text('Food Amount Distribution (Largest to Smallest)');
}

// SECTION 12: SCATTER PLOT
let pointCount = 0;

function addPointInput() {
    if (pointCount >= 10) {
        alert('Maximum 10 points allowed!');
        return;
    }
    
    pointCount++;
    const container = document.getElementById('point-inputs');
    
    const row = document.createElement('div');
    row.className = 'point-input-row';
    row.id = `point-${pointCount}`;
    
    row.innerHTML = `
        <span>Point ${pointCount}:</span>
        <input type="number" placeholder="X (0-499)" min="0" max="499" class="point-x" required>
        <input type="number" placeholder="Y (0-499)" min="0" max="499" class="point-y" required>
        <input type="number" placeholder="Color (1-3)" min="1" max="3" class="point-color" required>
        <button onclick="removePoint(${pointCount})">Remove</button>
    `;
    
    container.appendChild(row);
}

function removePoint(id) {
    const row = document.getElementById(`point-${id}`);
    if (row) {
        row.remove();
    }
}

function clearPoints() {
    document.getElementById('point-inputs').innerHTML = '';
    pointCount = 0;
    d3.select('#scatter-chart').selectAll('*').remove();
}

function generateScatterPlot() {
    // Collect all points
    const points = [];
    const rows = document.querySelectorAll('.point-input-row');
    
    rows.forEach(row => {
        const x = parseFloat(row.querySelector('.point-x').value);
        const y = parseFloat(row.querySelector('.point-y').value);
        const color = parseInt(row.querySelector('.point-color').value);
        
        if (!isNaN(x) && !isNaN(y) && !isNaN(color)) {
            if (x >= 0 && x <= 499 && y >= 0 && y <= 499 && color >= 1 && color <= 3) {
                points.push({ x, y, color });
            }
        }
    });
    
    if (points.length === 0) {
        alert('Please add at least one valid point!');
        return;
    }
    
    createScatterPlot(points);
}

function createScatterPlot(points) {
    // Clear existing chart
    d3.select('#scatter-chart').selectAll('*').remove();
    
    // Chart dimensions
    const containerWidth = document.getElementById('scatter-chart').clientWidth;
    const width = Math.min(containerWidth * 0.9, 700);
    const height = 700;
    const margin = { top: 40, right: 40, bottom: 60, left: 60 };
    
    // Create SVG
    const svg = d3.select('#scatter-chart')
        .append('svg')
        .attr('width', width)
        .attr('height', height);
    
    const chartWidth = width - margin.left - margin.right;
    const chartHeight = height - margin.top - margin.bottom;
    
    const g = svg.append('g')
        .attr('transform', `translate(${margin.left}, ${margin.top})`);
    
    // Scales
    const xScale = d3.scaleLinear()
        .domain([0, 500])
        .range([0, chartWidth]);
    
    const yScale = d3.scaleLinear()
        .domain([0, 500])
        .range([chartHeight, 0]); // Inverted for SVG coordinates
    
    // Color mapping: 1=Green, 2=Black, 3=Red
    const colorMap = {
        1: 'green',
        2: 'black',
        3: 'red'
    };
    
    // Add grid lines
    g.append('g')
        .attr('class', 'grid')
        .attr('opacity', 0.1)
        .call(d3.axisLeft(yScale)
            .tickSize(-chartWidth)
            .tickFormat(''));
    
    g.append('g')
        .attr('class', 'grid')
        .attr('opacity', 0.1)
        .attr('transform', `translate(0, ${chartHeight})`)
        .call(d3.axisBottom(xScale)
            .tickSize(-chartHeight)
            .tickFormat(''));
    
    // Add axes
    const xAxis = g.append('g')
        .attr('class', 'axis')
        .attr('transform', `translate(0, ${chartHeight})`)
        .call(d3.axisBottom(xScale).ticks(10));
    
    const yAxis = g.append('g')
        .attr('class', 'axis')
        .call(d3.axisLeft(yScale).ticks(10));
    
    // Add axis labels
    svg.append('text')
        .attr('class', 'axis-label')
        .attr('x', width / 2)
        .attr('y', height - 10)
        .attr('text-anchor', 'middle')
        .text('X Coordinate');
    
    svg.append('text')
        .attr('class', 'axis-label')
        .attr('transform', 'rotate(-90)')
        .attr('x', -height / 2)
        .attr('y', 20)
        .attr('text-anchor', 'middle')
        .text('Y Coordinate');
    
    // Add title
    svg.append('text')
        .attr('x', width / 2)
        .attr('y', 25)
        .attr('text-anchor', 'middle')
        .style('font-size', '18px')
        .style('font-weight', 'bold')
        .style('fill', '#333')
        .text('Scatter Plot - Custom Points');
    
    // Add points
    g.selectAll('.scatter-point')
        .data(points)
        .enter()
        .append('circle')
        .attr('class', 'scatter-point')
        .attr('cx', d => xScale(d.x))
        .attr('cy', d => yScale(d.y))
        .attr('r', 0)
        .attr('fill', d => colorMap[d.color])
        .attr('stroke', '#fff')
        .attr('stroke-width', 2)
        .transition()
        .duration(800)
        .delay((d, i) => i * 100)
        .attr('r', 6);
}

// Initialize with one point input
window.addEventListener('DOMContentLoaded', () => {
    addPointInput();
});

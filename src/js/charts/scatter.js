import * as d3 from 'd3';
import anime from 'animejs/lib/anime.es.js';

export function createScatterPlot(containerSelector, data, xKey, yKey, colorKey, radiusKey) {
    const container = document.querySelector(containerSelector);
    if (!container) return;

    // Clear
    container.innerHTML = '';

    const margin = { top: 20, right: 20, bottom: 40, left: 60 };
    const width = container.clientWidth - margin.left - margin.right;
    const height = container.clientHeight - margin.top - margin.bottom;

    const svg = d3.select(container)
        .append("svg")
        .attr("width", width + margin.left + margin.right)
        .attr("height", height + margin.top + margin.bottom)
        .append("g")
        .attr("transform", `translate(${margin.left},${margin.top})`);

    // Scales
    const x = d3.scaleLinear()
        .domain(d3.extent(data, d => d[xKey])).nice()
        .range([0, width]);

    const y = d3.scaleLinear()
        .domain(d3.extent(data, d => d[yKey])).nice()
        .range([height, 0]);

    const color = d3.scaleOrdinal()
        .domain(["yes", "no"])
        .range(["#f472b6", "#38bdf8"]); // Pink for smoker, Blue for non-smoker

    // Axes
    svg.append("g")
        .attr("transform", `translate(0,${height})`)
        .call(d3.axisBottom(x).ticks(5))
        .attr("color", "#94a3b8");

    svg.append("g")
        .call(d3.axisLeft(y).ticks(5))
        .attr("color", "#94a3b8");

    // Points
    const circles = svg.selectAll("circle")
        .data(data)
        .join("circle")
        .attr("cx", d => x(d[xKey]))
        .attr("cy", d => y(d[yKey]))
        .attr("r", 0) // animate from 0
        .style("fill", d => colorKey ? color(d[colorKey]) : "var(--color-accent-1)")
        .style("opacity", 0.6)
        .style("stroke", "none");

    // Tooltip interaction (simple title for now)
    circles.append("title")
        .text(d => `Age: ${d.age}, BMI: ${d.bmi}, Charge: $${d.charges.toFixed(2)}`);

    // Animation
    anime({
        targets: circles.nodes(),
        r: (el) => radiusKey ? (el.__data__[radiusKey] / 6) : 4, // Scale radius based on BMI or fixed
        opacity: [0, 0.6],
        scale: [0, 1],
        delay: anime.stagger(2), // Stagger for nice effect
        easing: 'easeOutElastic(1, .6)',
        duration: 1500
    });
}

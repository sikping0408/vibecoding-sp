import * as d3 from 'd3';
import anime from 'animejs/lib/anime.es.js';

export function createChargesHistogram(data, containerSelector) {
    const container = document.querySelector(containerSelector);
    if (!container) return;

    // Clear previous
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

    // X axis: Charges
    const x = d3.scaleLinear()
        .domain([0, d3.max(data, d => d.charges)])
        .range([0, width]);

    svg.append("g")
        .attr("transform", `translate(0,${height})`)
        .call(d3.axisBottom(x).ticks(5).tickFormat(d => `$${d / 1000}k`))
        .attr("color", "#94a3b8")
        .style("font-size", "12px");

    // Histogram function (d3.bin in v7)
    const binGenerator = d3.bin()
        .value(d => d.charges)
        .domain(x.domain())
        .thresholds(x.ticks(20));

    const bins = binGenerator(data);

    // Y axis: Count
    const y = d3.scaleLinear()
        .range([height, 0])
        .domain([0, d3.max(bins, d => d.length)]);

    svg.append("g")
        .call(d3.axisLeft(y).ticks(5))
        .attr("color", "#94a3b8")
        .style("font-size", "12px");

    // Bars
    // Note: We set height to 0 initially for animation
    const bars = svg.selectAll("rect")
        .data(bins)
        .join("rect")
        .attr("x", 1)
        .attr("transform", d => `translate(${x(d.x0)}, 0)`) // Position x, but reset y transform
        .attr("y", height) // Start from bottom
        .attr("height", 0) // Start with 0 height
        .attr("width", d => Math.max(0, x(d.x1) - x(d.x0) - 1))
        .style("fill", "var(--chart-bar-color)")
        .style("opacity", 0.8)
        .attr("class", "hist-bar");

    // Anime.js Animation
    anime({
        targets: '.hist-bar',
        height: (el) => Math.max(0, height - y(el.__data__.length)), // Target height
        y: (el) => y(el.__data__.length), // Target y position
        easing: 'easeOutElastic(1, .8)',
        duration: 2000,
        delay: anime.stagger(50)
    });
}

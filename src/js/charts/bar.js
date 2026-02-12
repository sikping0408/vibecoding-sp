import * as d3 from 'd3';
import anime from 'animejs/lib/anime.es.js';

export function createRegionalBarChart(containerSelector, data) {
    const container = document.querySelector(containerSelector);
    if (!container) return;

    container.innerHTML = '';

    // Process data to get averages per region
    const aggregated = Array.from(d3.group(data, d => d.region), ([key, value]) => ({
        region: key,
        avgCharge: d3.mean(value, d => d.charges)
    }));

    const margin = { top: 20, right: 20, bottom: 40, left: 60 };
    const width = container.clientWidth - margin.left - margin.right;
    const height = container.clientHeight - margin.top - margin.bottom;

    const svg = d3.select(container)
        .append("svg")
        .attr("width", width + margin.left + margin.right)
        .attr("height", height + margin.top + margin.bottom)
        .append("g")
        .attr("transform", `translate(${margin.left},${margin.top})`);

    // X axis
    const x = d3.scaleBand()
        .range([0, width])
        .domain(aggregated.map(d => d.region))
        .padding(0.2);

    // Y axis
    const y = d3.scaleLinear()
        .domain([0, d3.max(aggregated, d => d.avgCharge) * 1.1])
        .range([height, 0]);

    svg.append("g")
        .attr("transform", `translate(0,${height})`)
        .call(d3.axisBottom(x))
        .selectAll("text")
        .style("text-transform", "capitalize")
        .style("font-size", "12px")
        .attr("color", "#94a3b8");

    svg.append("g")
        .call(d3.axisLeft(y).ticks(5).tickFormat(d => `$${d / 1000}k`))
        .attr("color", "#94a3b8");

    // Bars
    const bars = svg.selectAll("rect")
        .data(aggregated)
        .join("rect")
        .attr("x", d => x(d.region))
        .attr("width", x.bandwidth())
        .attr("y", height) // Start from bottom
        .attr("height", 0) // Start with 0 height
        .attr("fill", "url(#barGradient)") // Use gradient
        .attr("class", "bar-rect");

    // Add gradient definition
    const defs = svg.append("defs");
    const gradient = defs.append("linearGradient")
        .attr("id", "barGradient")
        .attr("x1", "0%")
        .attr("y1", "0%")
        .attr("x2", "0%")
        .attr("y2", "100%");

    gradient.append("stop").attr("offset", "0%").attr("stop-color", "var(--color-accent-2)");
    gradient.append("stop").attr("offset", "100%").attr("stop-color", "var(--color-accent-1)");


    // Animation
    anime({
        targets: '.bar-rect',
        y: (el) => y(el.__data__.avgCharge),
        height: (el) => height - y(el.__data__.avgCharge),
        delay: anime.stagger(100),
        duration: 1200,
        easing: 'easeOutElastic(1, .8)'
    });
}

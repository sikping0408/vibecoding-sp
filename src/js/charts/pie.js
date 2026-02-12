import * as d3 from 'd3';
import anime from 'animejs/lib/anime.es.js';

export function createSmokerDonutChart(containerSelector, data) {
    const container = document.querySelector(containerSelector);
    if (!container) return;

    container.innerHTML = '';

    // Process data: sum charges for smokers vs non-smokers
    const aggregated = Array.from(d3.group(data, d => d.smoker), ([key, value]) => ({
        smoker: key,
        totalCharge: d3.sum(value, d => d.charges),
        count: value.length
    }));

    const width = container.clientWidth;
    const height = container.clientHeight;
    const radius = Math.min(width, height) / 2 - 20;

    const svg = d3.select(container)
        .append("svg")
        .attr("width", width)
        .attr("height", height)
        .append("g")
        .attr("transform", `translate(${width / 2},${height / 2})`);

    const color = d3.scaleOrdinal()
        .domain(["yes", "no"])
        .range(["#f472b6", "#38bdf8"]); // Pink/Blue pairing

    const pie = d3.pie()
        .value(d => d.totalCharge)
        .sort(null); // Keep original order, or sort by value

    const arc = d3.arc()
        .innerRadius(radius * 0.6) // Donut hole
        .outerRadius(radius);

    // Render paths
    const paths = svg.selectAll("path")
        .data(pie(aggregated))
        .join("path")
        .attr("d", arc)
        .attr("fill", d => color(d.data.smoker))
        .attr("stroke", "var(--bg-dark)")
        .style("stroke-width", "2px")
        .style("opacity", 0.8)
        .attr("class", "pie-slice");

    // Labels
    svg.selectAll("text")
        .data(pie(aggregated))
        .join("text")
        .text(d => `${d.data.smoker === 'yes' ? 'Smoker' : 'Non-Smoker'} ${(d.data.totalCharge / d3.sum(aggregated, x => x.totalCharge) * 100).toFixed(0)}%`)
        .attr("transform", d => `translate(${arc.centroid(d)})`)
        .style("text-anchor", "middle")
        .style("font-size", "12px")
        .style("fill", "white")
        .style("opacity", 0); // Initially hidden

    // Animation: Scale up
    anime({
        targets: '.pie-slice',
        scale: [0, 1],
        rotate: '1turn',
        opacity: [0, 0.8],
        delay: anime.stagger(100),
        duration: 1500,
        easing: 'easeOutElastic(1, .5)'
    });

    anime({
        targets: 'text',
        opacity: [0, 1],
        delay: 1000,
        duration: 800,
        easing: 'easeOutQuad'
    });
}

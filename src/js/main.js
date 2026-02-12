import { loadData, getSummaryStats } from './data.js';
import { createChargesHistogram } from './charts/histogram.js';
import { createScatterPlot } from './charts/scatter.js';
import { createRegionalBarChart } from './charts/bar.js';
import { createSmokerDonutChart } from './charts/pie.js';
import anime from 'animejs/lib/anime.es.js';

async function initDashboard() {
    console.log("Initializing Dashboard...");

    // 1. Load Data
    const data = await loadData();

    if (!data || data.length === 0) {
        console.error("No data loaded.");
        return;
    }

    console.log("Data loaded:", data.length, "records");

    // 2. Calculate Stats
    const stats = getSummaryStats(data);

    // 3. Update Summary Cards with Animation
    updateSummaryCards(stats);

    // 4. Render Charts
    renderCharts(data);

    // 5. Animate Entry
    animateEntry();
}

function updateSummaryCards(stats) {
    // Total Patients
    anime({
        targets: '#card-total-patients .metric-value',
        innerHTML: [0, stats.totalPatients],
        round: 1,
        easing: 'linear',
        duration: 1500
    });

    // Avg Charge
    anime({
        targets: '#card-avg-charge .metric-value',
        innerHTML: [0, stats.avgCharge],
        round: 1,
        easing: 'easeOutExpo',
        duration: 2000,
        update: function (anim) {
            // Format as currency during animation
            const value = Math.round(anim.animations[0].currentValue);
            document.querySelector('#card-avg-charge .metric-value').innerHTML = `$${value.toLocaleString()}`;
        }
    });

    // Avg Age
    anime({
        targets: '#card-avg-age .metric-value',
        innerHTML: [0, stats.avgAge],
        round: 1,
        easing: 'easeOutQuad',
        duration: 1500,
        update: function (anim) {
            const value = anim.animations[0].currentValue.toFixed(1);
            document.querySelector('#card-avg-age .metric-value').innerHTML = `${value} yrs`;
        }
    });

    // Avg BMI
    anime({
        targets: '#card-avg-bmi .metric-value',
        innerHTML: [0, stats.avgBmi],
        round: 10, // decimal precision
        easing: 'easeOutQuad',
        duration: 1500,
        update: function (anim) {
            const value = anim.animations[0].currentValue.toFixed(1);
            document.querySelector('#card-avg-bmi .metric-value').innerHTML = value;
        }
    });
}

function renderCharts(data) {
    // Histogram
    createChargesHistogram(data, '#chart-histogram .chart-container');

    // Scatter Plot: Age vs Charges (Color by Smoker)
    createScatterPlot('#chart-scatter .chart-container', data, 'age', 'charges', 'smoker', 'bmi');

    // Bar Chart: Regional Costs
    createRegionalBarChart(data, '#chart-bar .chart-container');

    // Pie/Donut: Smoker Costs
    createSmokerDonutChart(data, '#chart-pie .chart-container');

    // Correlation: BMI vs Charges
    // Reusing Scatter Plot but with different keys
    createScatterPlot('#chart-bmi-correlation .chart-container', data, 'bmi', 'charges', 'smoker', null);
}

function animateEntry() {
    // Staggered reveal of cards
    anime({
        targets: '.card',
        translateY: [50, 0],
        opacity: [0, 1],
        delay: anime.stagger(100, { start: 200 }),
        easing: 'easeOutQuad',
        duration: 800
    });
}

// Start
document.addEventListener('DOMContentLoaded', initDashboard);

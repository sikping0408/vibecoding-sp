# Medical Insurance Charges 3D Dashboard Plan

## 1. Overview
This project aims to build a dynamic, interactive web application dashboard to visualize medical insurance charges data from the `medical-charges.csv` file. The dashboard will leverage **D3.js** for powerful data visualizations and **Anime.js** for smooth, engaging animations, creating a premium user experience.

## 2. Technology Stack
-   **Framework**: Vite (Vanilla JavaScript templating) for a lightweight, fast development environment.
-   **Core**: HTML5, CSS3, JavaScript (ES6+).
-   **Visualization Library**: D3.js (v7) for rendering charts.
-   **Animation Library**: Anime.js for transitions and entry animations.
-   **Styling**: Vanilla CSS with CSS Variables for theming (Dark/Light mode support, though defaulting to a modern "Glassmorphism" dark theme for premium feel).

## 3. Data Analysis & Insights
The dataset contains 1340 records with the following columns:
-   **Demographics**: `age`, `sex`
-   **Health Metrics**: `bmi`, `children` (dependents), `smoker`
-   **Location**: `region`
-   **Costs**: `charges`

### Key Metrics to Display:
-   **Total Insured**: Count of records.
-   **Average Charges**: Mean of `charges`.
-   **Average BMI**: Mean of `bmi`.
-   **Smoker Ratio**: Percentage of smokers.

## 4. Dashboard Layout & Visualizations

A responsive grid layout will be used to organize the dashboard.

### A. Header
-   Project Title: "Medical Cost Analytics"
-   Theme Toggle (optional)

### B. Summary Cards (Top Row)
1.  **Total Patients** (Counter animation)
2.  **Avg. Annual Charge** (Currency format, Counter animation)
3.  **Avg. Age** (Counter animation)
4.  **Avg. BMI** (Counter animation)

### C. Main Visualizations (Grid System)

#### 1. Charges Distribution (Histogram)
-   **Type**: Histogram / Area Chart
-   **Insight**: Visualize the frequency distribution of charges.
-   **Animation**: Bars emerging from the bottom.

#### 2. Charges by Age and Smoker Status (Scatter Plot)
-   **Type**: Scatter Plot
-   **X-Axis**: Age
-   **Y-Axis**: Charges
-   **Color**: Smoker (Yes/No)
-   **Radius**: BMI
-   **Interaction**: Tooltip showing details on hover.
-   **Animation**: Points scaling up pop-in effect.

#### 3. Regional Cost Analysis (Bar Chart)
-   **Type**: Vertical Bar Chart
-   **Insight**: Compare average charges across 4 regions (southwest, southeast, northwest, northeast).
-   **Animation**: Bars growing vertically.

#### 4. BMI vs. Charges Correlation (Scatter Plot with Trend Line)
-   **Type**: Scatter Plot
-   **X-Axis**: BMI
-   **Y-Axis**: Charges
-   **Insight**: Show correlation between BMI and cost, highlighting high-risk groups (BMI > 30 & Smoker).

#### 5. Smoker vs. Non-Smoker Costs (Donut Chart)
-   **Type**: Donut Chart
-   **Insight**: Proportions of total charges contributed by smokers vs non-smokers.
-   **Animation**: Segments rotating and filling.

## 5. Animation Strategy (Anime.js)
-   **Entry Animations**: Staggered fade-in and slide-up for dashboard cards using `anime.timeline`.
-   **Chart Animations**:
    -   Bars grow from 0 height.
    -   Scatter points scale from 0.
    -   Lines draw using SVG stroke-dashoffset animation.
-   **Micro-interactions**: Hover effects on cards and chart elements (scale, shadow).
-   **Number Counters**: Animate numeric values in summary cards from 0 to final value.

## 6. Implementation Steps

### Phase 1: Setup
1.  Initialize Vite project (Vanilla JS).
2.  Install dependencies: `npm install d3 animejs`.
3.  Setup CSS variables for color palette (Deep Blue/Purple theme).

### Phase 2: Data Handling
1.  Load `medical-charges.csv` using `d3.csv`.
2.  Clean/Process data:
    -   Convert numerical strings to numbers.
    -   Calculate aggregates (averages, sums).

### Phase 3: Component Development
1.  Create `MetricCard` component/function.
2.  Create reusable Chart functions:
    -   `createHistogram(data, container)`
    -   `createScatterPlot(data, container)`
    -   `createBarChart(data, container)`
    -   `createDonutChart(data, container)`

### Phase 4: Integration & Styling
1.  Build the grid layout in `index.html`.
2.  Apply Glassmorphism styles (translucency, blur, gradients).
3.  Implement responsive design for mobile adaptability.

### Phase 5: Animation & Polish
1.  Integrate Anime.js to sequence the loading of elements.
2.  Add D3 transitions for data updates (if filtering is added).
3.  Add Tooltips for interactivity.

## 7. Folder Structure
```
/
├── public/
│   └── medical-charges.csv
├── src/
│   ├── assets/
│   ├── css/
│   │   ├── style.css
│   │   └── variables.css
│   ├── js/
│   │   ├── charts/
│   │   │   ├── scatter.js
│   │   │   ├── bar.js
│   │   │   └── pie.js
│   │   ├── data.js
│   │   └── main.js
├── index.html
└── package.json
```

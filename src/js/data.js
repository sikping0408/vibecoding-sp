import * as d3 from 'd3';

export async function loadData() {
  try {
    const data = await d3.csv('./public/medical-charges.csv', (d) => {
      return {
        age: +d.age,
        sex: d.sex,
        bmi: +d.bmi,
        children: +d.children,
        smoker: d.smoker,
        region: d.region,
        charges: +d.charges
      };
    });
    return data;
  } catch (error) {
    console.error("Error loading data:", error);
    // Fallback for development if public path issue
    try {
        const data = await d3.csv('/medical-charges.csv', (d) => {
            return {
              age: +d.age,
              sex: d.sex,
              bmi: +d.bmi,
              children: +d.children,
              smoker: d.smoker,
              region: d.region,
              charges: +d.charges
            };
          });
        return data;
    } catch (e) {
        console.error("Fallback loading failed", e);
        return [];
    }
  }
}

export function getSummaryStats(data) {
  const totalPatients = data.length;
  const avgCharge = d3.mean(data, d => d.charges);
  const avgAge = d3.mean(data, d => d.age);
  const avgBmi = d3.mean(data, d => d.bmi);
  
  return {
    totalPatients,
    avgCharge,
    avgAge,
    avgBmi
  };
}

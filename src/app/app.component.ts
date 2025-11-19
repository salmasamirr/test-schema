import { Component, OnInit } from '@angular/core';
import { AjvValidationService } from './services/ajv-validation.service';

import baseSchema from '../assets/echarts/base/schema.json';
// Base Schemas
import areaBaseSchema from '../assets/echarts/area/schema.json';
import barBaseSchema from '../assets/echarts/bar/schema.json';

import boxplotBaseSchema from '../assets/echarts/boxplot/schema.json';
import candlestickBaseSchema from '../assets/echarts/candlestick/schema.json';
import funnelBaseSchema from '../assets/echarts/funnel/schema.json';
import gaugeBaseSchema from '../assets/echarts/gauge/schema.json';
import graphBaseSchema from '../assets/echarts/graph/schema.json';
import heatmapBaseSchema from '../assets/echarts/heatmap/schema.json';
import lineBaseSchema from '../assets/echarts/line/schema.json';
import mapBaseSchema from '../assets/echarts/map/schema.json';
import parallelBaseSchema from '../assets/echarts/parallel/schema.json';
import pieBaseSchema from '../assets/echarts/pie/schema.json';
import radarBaseSchema from '../assets/echarts/radar/schema.json';
import sankeyBaseSchema from '../assets/echarts/sankey/schema.json';
import scatterBaseSchema from '../assets/echarts/scatter/schema.json';
import sunburstBaseSchema from '../assets/echarts/sunburst/schema.json';
import treemapBasicSchema from '../assets/echarts/treemap/schema.json';

// Examples 
// 🌈 AREA
import basicArea from '../assets/echarts/area/example.json';
import smoothArea from '../assets/echarts/area/smooth/example.json';
import stackedArea from '../assets/echarts/area/stacked/example.json';
import stepArea from '../assets/echarts/area/step/example.json';

// 📊 BAR
import barBasic from '../assets/echarts/bar/example.json';
import barRacing from '../assets/echarts/bar/racing/example.json';
import barWaterfall from '../assets/echarts/bar/waterfall/example.json';
import barWitheNegativeValue from '../assets/echarts/bar/negative/example.json';
import barHorizontal from '../assets/echarts/bar/horizontal/example.json';
import barStacked from '../assets/echarts/bar/stacked/example.json';

// 📦 BOXPLOT
import basicBoxplot from '../assets/echarts/boxplot/example.json';
import multipleBoxplot from '../assets/echarts/boxplot/multiple/example.json';

// 🕯️ CANDLESTICK
import basicCandlestick from '../assets/echarts/candlestick/example.json';
import candlestickWithMa from '../assets/echarts/candlestick/candlestick-with-ma/example.json';
import candlestickWithVolume from '../assets/echarts/candlestick/candlestick-with-volume/example.json';

// 🔻 FUNNEL
import basicFunnel from '../assets/echarts/funnel/example.json';
import comparisonFunnel from '../assets/echarts/funnel/comparison/example.json';
import sortedFunnel from '../assets/echarts/funnel/sorted/example.json';

// ⚙️ GAUGE
import basicGauge from '../assets/echarts/gauge/example.json';
import dashboardGauge from '../assets/echarts/gauge/dashboard/example.json';
import multiGauge from '../assets/echarts/gauge/multi/example.json';

// 🕸️ GRAPH
import basicGraph from '../assets/echarts/graph/basic.json';
import circularGraph from '../assets/echarts/graph/circular-graph/example.json';
import forceGraph from '../assets/echarts/graph/force-graph/example.json';
import graphWithCategories from '../assets/echarts/graph/graph-with-categories/example.json';

// 🔥 HEATMAP
import basicHeatmap from '../assets/echarts/heatmap/example.json';
import calendarHeatmap from '../assets/echarts/heatmap/calendar-heatmap/example.json';
import geoHeatmap from '../assets/echarts/heatmap/geo-heatmap/example.json';

// 📈 LINE
import basicLine from '../assets/echarts/line/example.json';
import areaLine from '../assets/echarts/line/line-area/example.json';
import smoothLine from '../assets/echarts/line/line-smooth/example.json';
import stackedLine from '../assets/echarts/line/line-stacked/example.json';
import stepLine from '../assets/echarts/line/line-step/example.json';

// 🗺️ MAP
import chinaMap from '../assets/echarts/map/china-map/example.json';

// 🧭 PARALLEL
import basicParallel from '../assets/echarts/parallel/example.json';
import parallelWithMultipleLines from '../assets/echarts/parallel/parallel-with-multiple-lines/example.json';

// 🥧 PIE
import basicPie from '../assets/echarts/pie/example.json';
import doughnutRingPie from '../assets/echarts/pie/doughnut(Ring)-Pie/example.json';
import nestedPie from '../assets/echarts/pie/nested-pie/example.json';
import rosePie from '../assets/echarts/pie/rose-pie/example.json';

// 🛡️ RADAR
import basicRadar from '../assets/echarts/radar/example.json';
import filledRadar from '../assets/echarts/radar/filled-radar/example.json';
import multipleRadar from '../assets/echarts/radar/multiple-radar/example.json';

// 🔀 SANKEY
import basicSankey from '../assets/echarts/sankey/example.json';
import sankeyNodeAlignments from '../assets/echarts/sankey/sankey-node-alignments/example.json';

// 💨 SCATTER
import basicScatter from '../assets/echarts/scatter/example.json';
import bubbleScatter from '../assets/echarts/scatter/bubble-scatter/example.json';
import effectScatter from '../assets/echarts/scatter/effect-scatter/example.json';
import largeScatter from '../assets/echarts/scatter/large-scatter/example.json';

// 🌞 SUNBURST
import basicSunburst from '../assets/echarts/sunburst/example.json';
import sunburstWithLevels from '../assets/echarts/sunburst/sunburst-with-levels/example.json';
import sunburstWithRadius from '../assets/echarts/sunburst/sunburst-with-radius/example.json';

// 🌳 TREEMAP
import basicTreemap from '../assets/echarts/treemap/example.json';
import treemapDrilldown from '../assets/echarts/treemap/treemap-drilldown/example.json';
import treemapWithLevel from '../assets/echarts/treemap/treemap-with-levels/example.json';

@Component({
  selector: 'app-root',
  template: `
    <div style="padding: 20px;">
      <h1>AJV Schema Tester</h1>
      <p>Open the browser console to see validation results</p>
    </div>
  `
})
export class AppComponent implements OnInit {
  constructor(private ajvService: AjvValidationService) {}

  ngOnInit() {
    console.log('%c🧪 Starting AJV Validation Tests...', 'color: cyan; font-weight: bold;');

    const testGroups = [
      {
        type: 'Area Charts',
        schema: areaBaseSchema,
        examples: [
          { name: 'Basic Area', data: basicArea },
          { name: 'Smooth Area', data: smoothArea },
          { name: 'Stacked Area', data: stackedArea },
          { name: 'Step Area', data: stepArea }
        ],

      },
      {
        type: 'Bar Charts',
        schema: barBaseSchema,
        examples: [
          { name: 'Basic Bar', data: barBasic },
          { name: 'Horizontal Bar', data: barHorizontal },
          { name: 'Stacked Bar', data: barStacked },
          { name: 'Bar Racing', data: barRacing },
          { name: 'Bar Waterfall', data: barWaterfall },
          { name: 'Bar With Negative Values', data: barWitheNegativeValue }
        ],
        },
       {
        type: 'Boxplot Charts',
        schema: boxplotBaseSchema,
        examples: [
          { name: 'Basic Boxplot', data: basicBoxplot },
          { name: 'Multiple Boxplot', data: multipleBoxplot }
        ],

      },
      {
        type: 'Candlestick Charts',
        schema: candlestickBaseSchema,
        examples: [
          { name: 'Basic Candlestick', data: basicCandlestick },
          { name: 'Candlestick with ma', data: candlestickWithMa },
          { name: 'Candlestick with volume', data: candlestickWithVolume }
        ],
        
      },
      {
        type: 'Funnel Charts',
        schema: funnelBaseSchema,
        examples: [
          { name: 'Basic Funnel', data: basicFunnel },
          { name: 'Comparison Funnel', data: comparisonFunnel },
          { name: 'Sorted Funnel', data: sortedFunnel }
        ],
        
      },
      {
        type: 'Gauge Charts',
        schema: gaugeBaseSchema,
        examples: [
          { name: 'Basic Gauge', data: basicGauge },
          { name: 'Dashboard Gauge', data: dashboardGauge },
          { name: 'Multi Gauge', data: multiGauge }
        ],

      },
       {
        type: 'Graph Charts',
        schema: graphBaseSchema,
        examples: [
          { name: 'Basic Graph', data: basicGraph },
          { name: 'Circular Graph', data: circularGraph },
          { name: 'Force Graph', data: forceGraph },
          { name: 'Graph With Categories', data: graphWithCategories }
        ],

      },
      {
        type: 'Heatmap Charts',
        schema: heatmapBaseSchema,
        examples: [
          { name: 'Basic Heatmap', data: basicHeatmap },
          { name: 'Calendar Heatmap', data: calendarHeatmap },
          { name: 'geo Heatmap', data: geoHeatmap }
        ],

      },
      {
        type: 'Line Charts',
        schema: lineBaseSchema,
        examples: [
          { name: 'Area Line', data: areaLine },
          { name: 'Basic Line', data: basicLine },
          { name: 'Smooth Line', data: smoothLine },
          { name: 'Stacked Line', data: stackedLine },
          { name: 'Step Line', data: stepLine },
        ],

      },
      {
        type: 'Map Charts',
        schema: mapBaseSchema,
        examples: [
          { name: 'China Map', data: chinaMap },

        ],

      },
       {
        type: 'Parallel Charts',
        schema: parallelBaseSchema,
        examples: [
          { name: 'Basic Parallel', data: basicParallel },
          { name: 'Parallel with multiple lines', data: parallelWithMultipleLines }
        ],

      },
      {
        type: 'Pie Charts',
        schema: pieBaseSchema,
        examples: [
          { name: 'Basic Pie', data: basicPie },
          { name: 'Doughnut(Ring) Pie', data: doughnutRingPie },
          { name: 'Nested Pie', data: nestedPie },
          { name: 'Rose Pie', data: rosePie },
        ],

      },
      {
        type: 'Radar Charts',
        schema: radarBaseSchema,
        examples: [
          { name: 'Basic Radar', data: basicRadar },
          { name: 'Filled Radar', data: filledRadar },
          { name: 'Multiple Radar', data: multipleRadar },

        ],

      },
      {
        type: 'Sankey Charts',
        schema: sankeyBaseSchema,
        examples: [
          { name: 'Basic Sankey', data: basicSankey },
          { name: 'Sankey Node Alignments', data: sankeyNodeAlignments },
        ],
 
      },
      {
        type: 'Scatter Charts',
        schema: scatterBaseSchema,
        examples: [
          { name: 'Basic Scatter', data: basicScatter },
          { name: 'Bubble Scatter', data: bubbleScatter },
          { name: 'Effect Scatter', data: effectScatter },
          { name: 'Large Scatter', data: largeScatter },

        ],

      },
      {
        type: 'Sunburst Charts',
        schema: sunburstBaseSchema,
        examples: [
          { name: 'Basic Sunburst', data: basicSunburst },
          { name: 'Sunburst With Levels', data: sunburstWithLevels },
          { name: 'Sunburst With Radius', data: sunburstWithRadius },

        ],

      },
      {
        type: 'Treemap Charts',
        schema: treemapBasicSchema,
        examples: [
          { name: 'Basic Treemap', data: basicTreemap },
          { name: 'Treemap Drilldown', data: treemapDrilldown },
          { name: 'Treemap With Levels', data: treemapWithLevel },

        ],

      },
    ];

    // Run all validations
    for (const group of testGroups) {
      console.group(`📊 ${group.type}`);

      console.log('%c🔸 Examples', 'color: orange; font-weight: bold;');
      group.examples.forEach(example => {
  console.log(`▶️ Validating: ${example.name}`);
  const isValid = this.ajvService.validate(group.schema, example.data);
  console.log(`Validation result: ${isValid ? '✅ Passed' : '❌ Failed'}`);
});



      console.groupEnd();
    }

    console.log('%c✅ AJV Validation Finished', 'color: lime; font-weight: bold;');
  }
}

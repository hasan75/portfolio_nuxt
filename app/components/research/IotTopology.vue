<template>
  <figure class="fig" style="grid-template-columns: 1fr" aria-labelledby="fig-42-cap">
    <div class="chart">
      <div class="fig-head">
        <span>Fig. 4.2 — Sensor topology · field deployment</span>
        <span class="accent">Arduino + ESP8266</span>
      </div>
<pre class="iot-diagram">      <span class="hi">┌──────────────────────────┐</span>
      <span class="hi">│   FIELD  (per parcel)    │</span>
      <span class="hi">└──────────────────────────┘</span>
             │
   ┌─────────┼─────────────────────┐
   │         │         │           │
 <span class="node">[DHT11]</span>  <span class="node">[YL-69]</span>   <span class="node">[N-SENSOR]</span>  <span class="node">[RAIN-HUM]</span>
 temp+hum  soil       nitrogen    rainfall
           moisture
   │         │         │           │
   └────┬────┴────┬────┴────┬──────┘
        ▼         ▼         ▼
       ┌────────────────────┐       ┌──────────────┐
       │  <span class="hi">Arduino Nano</span>      │──5V──▶│  Relay 5V    │
       └──────────┬─────────┘       └──────────────┘
                  │ serial
                  ▼
       ┌────────────────────┐
       │  <span class="hi">Node MCU ESP8266</span>  │──Wi-Fi──▶ cloud / log
       └────────────────────┘
                             ▼
                    <span class="hi">analysis → crop-suitability</span></pre>
    </div>
    <figcaption id="fig-42-cap">Field-side sensor cluster reporting to an Arduino Nano, bridged by a Node MCU ESP8266 for upstream logging and analysis. Schematic; wiring detail omitted for clarity.</figcaption>
  </figure>
</template>

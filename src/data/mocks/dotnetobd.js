// Words shown in the DotNetObd replica (DotnetobdMock.vue and mocks/obd/), copied from its own UI.
// The same on both language pages: the replica shows the app as it is. Listed in CONTENT.md.
export default {
  // the unit text under each round gauge: the `unit` prop in components/dashboard/
  // (IntakeTempGauge, CoolantGauge, RpmGauge, SpeedGauge, MAFGauge, ThrottleGauge)
  gauges: {
    intake: 'Intake Temp °C',
    coolant: 'Coolant Temp °C',
    rpm: '×1000 RPM',
    speed: 'km/h',
    maf: 'MAF g/s',
    throttle: 'Throttle %',
  },
  // the unit text under the two bar gauges: ThrottleBarGauge.vue, FuelLevelBarGauge.vue
  bars: {
    throttle: 'Throttle %',
    fuel: 'Fuel Level %',
  },
  // the data panel in views/DashTestView.vue: the status pill (ConnectionStatus in the API)
  // and the snapshot time (timestampLabel in composables/useObdSnapshot.js)
  status: 'Connected',
  ms: 'ms',
  // the panel's rows, two columns of five: label and unit (the units are the PID registry's,
  // DotNetObd/Obd/Pids/StandardPids.cs)
  panel: {
    warp: ['Warp', ''],
    coolant: ['Coolant', 'degC'],
    intake: ['Intake Temp', 'degC'],
    rpm: ['RPM', 'rpm'],
    speed: ['Speed', 'km/h'],
    throttle: ['Throttle', '%'],
    maf: ['MAF', 'g/s'],
    load: ['Engine Load', '%'],
    fuel: ['Fuel Level', '%'],
    pids: ['PIDs in snapshot', ''],
  },
}

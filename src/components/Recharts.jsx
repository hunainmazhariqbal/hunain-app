// import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';
// import { AreaChart, Area } from 'recharts';
// import { generateMockMarketData } from '@recharts/devtools';
// import {
//   Bar,
//   BarChart,
//   BarShapeProps,
//   DefaultZIndexes,
//   ErrorBar,
//   Rectangle,
//   TooltipContentProps,
// } from 'recharts';
// import { MarketCandle } from '@recharts/devtools/dist/generateMockMarketData';
// import { Label, LabelList, LabelProps } from 'recharts';
// import { Scatter, ComposedChart } from 'recharts';
// import { Pie, PieChart } from 'recharts';
// import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

// function Learnreactcharts({
//   isAnimationActive = true,
//   defaultIndex,
// }: {
//   isAnimationActive?: boolean;
//   defaultIndex?: TooltipIndex;
// }) {

//   const Detail = [
//     {
//       name: "HTML",
//       fee: 5000,
//       students: 3200
//     },
//     {
//       name: "CSS",
//       fee: 6000,
//       students: 2700
//     },
//     {
//       name: "JAVA",
//       fee: 3500,
//       students: 5000
//     },
//     {
//       name: "REACT",
//       fee: 7000,
//       students: 3900
//     },
//     {
//       name: "NEXT",
//       fee: 8000,
//       students: 9200
//     }
//   ];

//   const data = [
//     { x: -50, y: -50 },
//     { x: 0, y: 0 },
//     { x: 50, y: 50 },
//     { x: 100, y: 100 },
//     { x: 150, y: 150 },
//     { x: 200, y: 200 },
//     { x: 250, y: 250 },
//     { x: 350, y: 350 },
//     { x: 400, y: 400 },
//     { x: 450, y: 450 },
//     { x: 500, y: 500 },
//   ];

//   const Details: ReadonlyArray<MarketCandle> = generateMockMarketData(100, 1337, 100, 1768145757834);

//   const barDataKey: (entry: MarketCandle) => [number, number] = entry => [
//     Math.min(entry.close, entry.open),
//     Math.max(entry.close, entry.open),
//   ];

//   const whiskerDataKey: (entry: MarketCandle) => [number, number] = entry => {
//     const highEnd = Math.max(entry.close, entry.open);
//     return [highEnd - entry.low, entry.high - highEnd];
//   };

//   const timestampToMinutes = (timestamp: number) => {
//     const date = new Date(timestamp);
//     return `${date.getUTCHours()}:${String(date.getUTCMinutes()).padStart(2, '0')}`;
//   };

//   const formatDollars = (value: number) => `$${value.toFixed(2)}`;

//   const Candlestick = (props: BarShapeProps) => {
//     // @ts-expect-error Recharts does spread MarketCandle on the props but the types don't reflect that
//     const color = props.open < props.close ? 'green' : 'red';
//     return <Rectangle {...props} fill={color} />;
//   };

//   const TooltipContent = (props: TooltipContentProps<number, string>) => {
//     const { active, payload } = props;
//     if (active && payload && payload.length) {
//       const entry: MarketCandle = payload[0].payload;
//       return (
//         <div
//           style={{
//             backgroundColor: 'white',
//             border: '1px solid #ccc',
//             padding: '0 1em',
//           }}
//         >
//           <p style={{ margin: 0 }}>{`Time: ${timestampToMinutes(entry.time)}`}</p>
//           <p style={{ margin: 0 }}>{`Open: ${formatDollars(entry.open)}`}</p>
//           <p style={{ margin: 0 }}>{`Close: ${formatDollars(entry.close)}`}</p>
//           <p style={{ margin: 0 }}>{`Low: ${formatDollars(entry.low)}`}</p>
//           <p style={{ margin: 0 }}>{`High: ${formatDollars(entry.high)}`}</p>
//         </div>
//       );
//     }
//     return null;
//   };

//   const colors = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', 'red', 'pink', 'black'];

//   // #region Sample data
//   const dataa = [
//     {
//       name: 'Page A',
//       uv: 4000,
//       pv: 2400,
//       amt: 2400,
//     },
//     {
//       name: 'Page B',
//       uv: 3000,
//       pv: 1398,
//       amt: 2210,
//     },
//     {
//       name: 'Page C',
//       uv: 2000,
//       pv: 9800,
//       amt: 2290,
//     },
//     {
//       name: 'Page D',
//       uv: 2780,
//       pv: 3908,
//       amt: 2000,
//     },
//     {
//       name: 'Page E',
//       uv: 1890,
//       pv: 4800,
//       amt: 2181,
//     },
//     {
//       name: 'Page F',
//       uv: 2390,
//       pv: 3800,
//       amt: 2500,
//     },
//     {
//       name: 'Page G',
//       uv: 3490,
//       pv: 4300,
//       amt: 2100,
//     },
//   ];
//   const da = [
//     { name: 'Group A', value: 400, fill: '#0088FE' },
//     { name: 'Group B', value: 300, fill: '#00C49F' },
//     { name: 'Group C', value: 300, fill: '#FFBB28' },
//     { name: 'Group D', value: 200, fill: '#FF8042' },
//   ];
//   const data01 = [
//     { name: 'Group A', value: 400 },
//     { name: 'Group B', value: 300 },
//     { name: 'Group C', value: 300 },
//     { name: 'Group D', value: 200 },
//   ];
//   const data02 = [
//     { name: 'A1', value: 100 },
//     { name: 'A2', value: 300 },
//     { name: 'B1', value: 100 },
//     { name: 'B2', value: 80 },
//     { name: 'B3', value: 40 },
//     { name: 'B4', value: 30 },
//     { name: 'B5', value: 50 },
//     { name: 'C1', value: 100 },
//     { name: 'C2', value: 200 },
//     { name: 'D1', value: 150 },
//     { name: 'D2', value: 50 },
//   ];


//   // #endregion
//   const getPath = (x: number, y: number, width: number, height: number) => {
//     return `M${x},${y + height}C${x + width / 3},${y + height} ${x + width / 2},${y + height / 3}
//   ${x + width / 2}, ${y}
//   C${x + width / 2},${y + height / 3} ${x + (2 * width) / 3},${y + height} ${x + width}, ${y + height}
//   Z`;
//   };

//   const TriangleBar = (props: BarShapeProps) => {
//     const { x, y, width, height, index } = props;

//     const fill = colors[index % colors.length];

//     return <path d={getPath(Number(x), Number(y), Number(width), Number(height))} stroke="none" fill={fill} />;
//   };

//   const CustomColorLabel = (props: LabelProps) => {
//     const fill = colors[(props.index ?? 0) % colors.length];
//     return <Label {...props} fill={fill} />;
//   };

//   return (
//     <div>
//       <h1>Recharts</h1>

//       <ResponsiveContainer width="100%" height={400}>
//         <AreaChart data={data} margin={{ top: 20 }}>
//           <CartesianGrid strokeDasharray="3 3" />
//           <XAxis dataKey="x" />
//           <YAxis />
//           <Tooltip />
//           <Area type="monotone" dataKey="y" stroke="#8884d8" fill="#8884d8" />
//         </AreaChart>
//       </ResponsiveContainer>

//       <ResponsiveContainer width="100%" height={300}>
//         <AreaChart data={data} syncId="anyId" margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
//           <CartesianGrid strokeDasharray="3 3" />
//           <XAxis dataKey="x" />
//           <YAxis />
//           <Tooltip />
//           <Area type="monotone" dataKey="y" stroke="#82ca9d" fill="#82ca9d" />
//         </AreaChart>
//       </ResponsiveContainer>

//       <ResponsiveContainer width="100%" height={300}>
//         <AreaChart data={data} syncId="anyId" margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
//           <CartesianGrid strokeDasharray="3 3" />
//           <XAxis dataKey="x" />
//           <YAxis />
//           <Tooltip />
//           <Area type="monotone" dataKey="y" stroke="#82ca9d" fill="#82ca9d" />
//         </AreaChart>
//       </ResponsiveContainer>
//       <center>
//         <BarChart
//           data={Details}
//           style={{ width: '100%', maxWidth: '700px', maxHeight: '70vh', aspectRatio: 1.618 }}
//         >
//           <XAxis dataKey="time" tickFormatter={timestampToMinutes} />
//           <YAxis domain={['dataMin - 1', 'dataMax + 1']} tickFormatter={formatDollars} />
//           <CartesianGrid vertical={false} />
//           <Bar dataKey={barDataKey} shape={Candlestick}>
//             <ErrorBar dataKey={whiskerDataKey} width={0} zIndex={DefaultZIndexes.bar - 1} />
//           </Bar>
//           <Tooltip content={TooltipContent} />
//         </BarChart>



//         <BarChart
//           style={{ width: '100%', maxWidth: '700px', maxHeight: '70vh', aspectRatio: 1.618 }}
//           responsive
//           data={data}
//           margin={{
//             top: 20,
//             right: 0,
//             left: 0,
//             bottom: 5,
//           }}
//         >
//           <CartesianGrid strokeDasharray="3 3" />
//           <XAxis dataKey="x" />
//           <YAxis yAxisId="left" orientation="left" stroke="#8884d8" width="auto" />
//           <YAxis yAxisId="right" orientation="right" stroke="#82ca9d" width="auto" />
//           <Tooltip />
//           <Legend />
//           <Bar yAxisId="left" dataKey="x" fill="#8884d8" />
//           <Bar yAxisId="right" dataKey="y" fill="#82ca9d" />
//         </BarChart>


//         <BarChart
//           style={{ width: '100%', maxWidth: '700px', maxHeight: '70vh', aspectRatio: 1.618 }}
//           responsive
//           data={dataa}
//           margin={{
//             top: 20,
//             right: 0,
//             left: 0,
//             bottom: 5,
//           }}
//         >
//           <CartesianGrid strokeDasharray="3 3" />
//           <Tooltip cursor={{ fillOpacity: 0.5 }} />
//           <XAxis dataKey="name" />
//           <YAxis width="auto" />
//           <Bar dataKey="uv" fill="#8884d8" shape={TriangleBar}>
//             <LabelList content={CustomColorLabel} position="top" />
//           </Bar>
//         </BarChart>


//         <ComposedChart
//           style={{ width: '100%', maxWidth: '700px', maxHeight: '70vh', aspectRatio: 1.618 }}
//           responsive
//           data={data}
//           margin={{
//             top: 20,
//             right: 0,
//             bottom: 0,
//             left: 0,
//           }}
//         >
//           <CartesianGrid stroke="#f5f5f5" />
//           <Tooltip />
//           <Legend />

//           <XAxis dataKey="x" type="number" label={{ value: 'Index', position: 'insideBottomRight', offset: 0 }} />
//           <YAxis unit="ms" type="number" label={{ value: 'Time', angle: -90, position: 'insideLeft' }} width="auto" />
//           <Scatter name="red" dataKey="x" fill="red" />
//           <Scatter name="blue" dataKey="y" fill="blue" />
//           <Line dataKey="x" stroke="blue" dot={false} activeDot={false} legendType="none" />
//           <Line dataKey="y" stroke="red" dot={false} activeDot={false} legendType="none" />
//         </ComposedChart>

//         <PieChart style={{ width: '100%', maxWidth: '500px', maxHeight: '80vh', aspectRatio: 1 }} responsive>
//           <Pie
//             data={da}
//             innerRadius="80%"
//             outerRadius="100%"
//             // Corner radius is the rounded edge of each pie slice
//             cornerRadius="50%"
//             fill="#8884d8"
//             // padding angle is the gap between each pie slice
//             paddingAngle={5}
//             dataKey="value"
//             isAnimationActive={isAnimationActive}
//           />
//         </PieChart>



//         <PieChart
//           style={{ width: '100%', height: '100%', maxWidth: '500px', maxHeight: '80vh', aspectRatio: 1 }}
//           responsive
//         >
//           <Pie
//             data={data01}
//             dataKey="value"
//             cx="50%"
//             cy="50%"
//             outerRadius="50%"
//             fill="#8884d8"
//             isAnimationActive={isAnimationActive}
//           />
//           <Pie
//             data={data02}
//             dataKey="value"
//             cx="50%"
//             cy="50%"
//             innerRadius="60%"
//             outerRadius="80%"
//             fill="#82ca9d"
//             label
//             isAnimationActive={isAnimationActive}
//           />
//           <Tooltip defaultIndex={defaultIndex} />
//         </PieChart>


//         <RadarChart
//           style={{ width: '100%', maxWidth: '500px', maxHeight: '80vh', aspectRatio: 1 }}
//           responsive
//           outerRadius="80%"
//           data={data}
//         >
//           <PolarGrid />
//           <PolarAngleAxis dataKey="y" />
//           <PolarRadiusAxis angle={30} domain={[0, 150]} />
//           <Radar name="x" dataKey="x" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
//           <Radar name="y" dataKey="y" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6} />
//           <Legend />
//         </RadarChart>






//       </center>




//     </div>
//   );
// }

// export default Learnreactcharts;


import { useAuth0 } from "@auth0/auth0-react";
function Work() {
  const {
    isLoading, // Loading state, the SDK needs to reach Auth0 on load
    isAuthenticated,
    error,
    loginWithRedirect: login, // Starts the login flow
    logout: auth0Logout, // Starts the logout flow
    user, // User profile
  } = useAuth0();

  const signup = () =>
    login({ authorizationParams: { screen_hint: "signup" } });

  const logout = () =>
    auth0Logout({ logoutParams: { returnTo: window.location.origin } });

  if (isLoading) return "Loading...";

  return isAuthenticated ? (
    <>
      <p>Logged in as {user.email}</p>

      <h1>User Profile</h1>

      <pre>{JSON.stringify(user, null, 2)}</pre>

      <button onClick={logout}>Logout</button>
    </>
  ) : (
    <>
      {error && <p>Error: {error.message}</p>}

      <button onClick={signup}>Signup</button>

      <button onClick={login}>Login</button>
    </>
  );
}

export default Work;

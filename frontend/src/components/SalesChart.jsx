import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from 'recharts';

export default function SalesChart({ data }) {
    return (
        <div className="chart">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                    data={data}
                    margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                >
                    <defs>
                        <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#ff6500" stopOpacity=".25" />
                            <stop offset="100%" stopColor="#ff6500" stopOpacity=".02" />
                        </linearGradient>
                    </defs>
                    <CartesianGrid
                        strokeDasharray="4 4"
                        vertical={false}
                        stroke="#e9e6e4"
                    />
                    <XAxis
                        dataKey="day"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#85818a', fontSize: 12 }}
                    />
                    <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#85818a', fontSize: 11 }}
                        tickFormatter={(value) => value + 'k'}
                        width={43}
                    />
                    <Tooltip
                        formatter={(value) => [
                            'Rp' + (value * 1000).toLocaleString('id-ID'),
                            'Penjualan',
                        ]}
                    />
                    <Area
                        type="monotone"
                        dataKey="total"
                        stroke="#ff6500"
                        strokeWidth={3}
                        fill="url(#fill)"
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}

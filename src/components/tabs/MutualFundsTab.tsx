import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

interface MutualFundsTabProps {
  portfolioData: {
    mutualFunds: Array<{ name: string; amount: number }>;
    directStocks: Array<{ name: string; amount: number }>;
  };
}

const MutualFundsTab = ({ portfolioData }: MutualFundsTabProps) => {
  const totalMFAmount = portfolioData.mutualFunds.reduce((sum, fund) => sum + fund.amount, 0);

  // Mock data for asset allocation
  const assetAllocation = [
    { name: "Equity", value: 72, amount: totalMFAmount * 0.72, color: "hsl(var(--chart-equity))" },
    { name: "Debt", value: 23, amount: totalMFAmount * 0.23, color: "hsl(var(--chart-debt))" },
    { name: "Cash", value: 5, amount: totalMFAmount * 0.05, color: "hsl(var(--chart-cash))" }
  ];

  // Mock data for industry breakdown
  const industryBreakdown = [
    { industry: "Banking & Financial Services", percentage: 28.5, amount: totalMFAmount * 0.285 },
    { industry: "Information Technology", percentage: 18.2, amount: totalMFAmount * 0.182 },
    { industry: "Consumer Goods", percentage: 12.8, amount: totalMFAmount * 0.128 },
    { industry: "Healthcare", percentage: 8.9, amount: totalMFAmount * 0.089 },
    { industry: "Energy", percentage: 7.4, amount: totalMFAmount * 0.074 },
    { industry: "Others", percentage: 24.2, amount: totalMFAmount * 0.242 }
  ];

  // Mock data for top holdings
  const topHoldings = [
    { name: "Reliance Industries", percentage: 6.2, amount: totalMFAmount * 0.062 },
    { name: "HDFC Bank", percentage: 5.8, amount: totalMFAmount * 0.058 },
    { name: "Infosys", percentage: 4.9, amount: totalMFAmount * 0.049 },
    { name: "ICICI Bank", percentage: 4.1, amount: totalMFAmount * 0.041 },
    { name: "TCS", percentage: 3.7, amount: totalMFAmount * 0.037 }
  ];

  // Mock performance data
  const performanceData = portfolioData.mutualFunds.map((fund, index) => ({
    fund: fund.name || `Fund ${index + 1}`,
    "1M": Math.random() * 10 - 2,
    "3M": Math.random() * 15 - 5,
    "6M": Math.random() * 20 - 5,
    "1Y": Math.random() * 25 - 5,
    "3Y": Math.random() * 35 + 5,
    "5Y": Math.random() * 45 + 8,
    amount: fund.amount,
    weight: (fund.amount / totalMFAmount) * 100
  }));

  return (
    <div className="space-y-6">
      {/* Asset Allocation */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Asset Allocation</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={assetAllocation}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {assetAllocation.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value, name) => [
                      `${value}% (₹${Math.round(assetAllocation.find(item => item.name === name)?.amount || 0).toLocaleString('en-IN')})`,
                      name
                    ]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center space-x-4 mt-4">
              {assetAllocation.map((item) => (
                <div key={item.name} className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm">{item.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Industry Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {industryBreakdown.map((industry) => (
              <div key={industry.industry}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">{industry.industry}</span>
                  <Badge variant="secondary">{industry.percentage}%</Badge>
                </div>
                <Progress value={industry.percentage} className="h-2" />
                <div className="text-xs text-muted-foreground mt-1">
                  ₹{Math.round(industry.amount).toLocaleString('en-IN')}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Top Holdings */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Top Holdings</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Company</TableHead>
                <TableHead className="text-right">Percentage</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {topHoldings.map((holding) => (
                <TableRow key={holding.name}>
                  <TableCell className="font-medium">{holding.name}</TableCell>
                  <TableCell className="text-right">{holding.percentage}%</TableCell>
                  <TableCell className="text-right">
                    ₹{Math.round(holding.amount).toLocaleString('en-IN')}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Fund Performance */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Fund Performance Track Record</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Fund Name</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead className="text-right">Weight</TableHead>
                  <TableHead className="text-right">1M</TableHead>
                  <TableHead className="text-right">3M</TableHead>
                  <TableHead className="text-right">6M</TableHead>
                  <TableHead className="text-right">1Y</TableHead>
                  <TableHead className="text-right">3Y</TableHead>
                  <TableHead className="text-right">5Y</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {performanceData.map((fund) => (
                  <TableRow key={fund.fund}>
                    <TableCell className="font-medium max-w-48 truncate">{fund.fund}</TableCell>
                    <TableCell className="text-right">₹{fund.amount.toLocaleString('en-IN')}</TableCell>
                    <TableCell className="text-right">{fund.weight.toFixed(1)}%</TableCell>
                    <TableCell className="text-right">
                      <span className={fund["1M"] >= 0 ? "text-success" : "text-destructive"}>
                        {fund["1M"].toFixed(1)}%
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <span className={fund["3M"] >= 0 ? "text-success" : "text-destructive"}>
                        {fund["3M"].toFixed(1)}%
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <span className={fund["6M"] >= 0 ? "text-success" : "text-destructive"}>
                        {fund["6M"].toFixed(1)}%
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <span className={fund["1Y"] >= 0 ? "text-success" : "text-destructive"}>
                        {fund["1Y"].toFixed(1)}%
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <span className={fund["3Y"] >= 0 ? "text-success" : "text-destructive"}>
                        {fund["3Y"].toFixed(1)}%
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <span className={fund["5Y"] >= 0 ? "text-success" : "text-destructive"}>
                        {fund["5Y"].toFixed(1)}%
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MutualFundsTab;
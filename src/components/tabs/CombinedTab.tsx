import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

interface CombinedTabProps {
  portfolioData: {
    mutualFunds: Array<{ name: string; amount: number }>;
    directStocks: Array<{ name: string; amount: number }>;
  };
}

const CombinedTab = ({ portfolioData }: CombinedTabProps) => {
  const totalMFAmount = portfolioData.mutualFunds.reduce((sum, fund) => sum + fund.amount, 0);
  const totalStockAmount = portfolioData.directStocks.reduce((sum, stock) => sum + stock.amount, 0);
  const totalCombinedAmount = totalMFAmount + totalStockAmount;

  // Combined asset allocation (MF equity + direct stocks)
  const mfEquityAmount = totalMFAmount * 0.72; // Assuming 72% equity from MF analysis
  const totalEquityAmount = mfEquityAmount + totalStockAmount;
  const debtAmount = totalMFAmount * 0.23;
  const cashAmount = totalMFAmount * 0.05;

  const combinedAssetAllocation = [
    { 
      name: "Equity", 
      value: Math.round((totalEquityAmount / totalCombinedAmount) * 100), 
      amount: totalEquityAmount,
      color: "hsl(var(--chart-equity))" 
    },
    { 
      name: "Debt", 
      value: Math.round((debtAmount / totalCombinedAmount) * 100), 
      amount: debtAmount,
      color: "hsl(var(--chart-debt))" 
    },
    { 
      name: "Cash", 
      value: Math.round((cashAmount / totalCombinedAmount) * 100), 
      amount: cashAmount,
      color: "hsl(var(--chart-cash))" 
    }
  ];

  // Combined industry breakdown
  const combinedIndustryBreakdown = [
    { industry: "Banking & Financial Services", percentage: 26.8, amount: totalCombinedAmount * 0.268 },
    { industry: "Information Technology", percentage: 22.4, amount: totalCombinedAmount * 0.224 },
    { industry: "Consumer Goods", percentage: 14.2, amount: totalCombinedAmount * 0.142 },
    { industry: "Healthcare", percentage: 10.1, amount: totalCombinedAmount * 0.101 },
    { industry: "Energy", percentage: 7.8, amount: totalCombinedAmount * 0.078 },
    { industry: "Others", percentage: 18.7, amount: totalCombinedAmount * 0.187 }
  ];

  // Top 10 combined holdings (mix of MF underlying + direct stocks)
  const topCombinedHoldings = [
    { name: "Reliance Industries", percentage: 5.8, amount: totalCombinedAmount * 0.058, source: "MF + Direct" },
    { name: "HDFC Bank", percentage: 4.9, amount: totalCombinedAmount * 0.049, source: "MF + Direct" },
    { name: "Infosys", percentage: 4.2, amount: totalCombinedAmount * 0.042, source: "MF + Direct" },
    { name: "ICICI Bank", percentage: 3.8, amount: totalCombinedAmount * 0.038, source: "MF" },
    { name: "TCS", percentage: 3.5, amount: totalCombinedAmount * 0.035, source: "MF + Direct" },
    { name: "Axis Bank", percentage: 2.9, amount: totalCombinedAmount * 0.029, source: "MF" },
    { name: "Kotak Mahindra Bank", percentage: 2.6, amount: totalCombinedAmount * 0.026, source: "MF" },
    { name: "HUL", percentage: 2.3, amount: totalCombinedAmount * 0.023, source: "MF" },
    { name: "Bajaj Finance", percentage: 2.1, amount: totalCombinedAmount * 0.021, source: "MF" },
    { name: "Asian Paints", percentage: 1.9, amount: totalCombinedAmount * 0.019, source: "MF" }
  ];

  // Portfolio composition breakdown
  const portfolioComposition = [
    {
      type: "Mutual Fund Equity",
      amount: mfEquityAmount,
      percentage: (mfEquityAmount / totalCombinedAmount) * 100,
      color: "hsl(var(--chart-1))"
    },
    {
      type: "Direct Stocks",
      amount: totalStockAmount,
      percentage: (totalStockAmount / totalCombinedAmount) * 100,
      color: "hsl(var(--chart-2))"
    },
    {
      type: "Mutual Fund Debt",
      amount: debtAmount,
      percentage: (debtAmount / totalCombinedAmount) * 100,
      color: "hsl(var(--chart-3))"
    },
    {
      type: "Cash & Equivalents",
      amount: cashAmount,
      percentage: (cashAmount / totalCombinedAmount) * 100,
      color: "hsl(var(--chart-4))"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Combined Portfolio Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-primary">
              ₹{totalCombinedAmount.toLocaleString('en-IN')}
            </div>
            <p className="text-sm text-muted-foreground">Total Portfolio</p>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-chart-equity">
              {combinedAssetAllocation[0].value}%
            </div>
            <p className="text-sm text-muted-foreground">Total Equity</p>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-chart-debt">
              {combinedAssetAllocation[1].value}%
            </div>
            <p className="text-sm text-muted-foreground">Debt Allocation</p>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-accent">
              {Math.round((totalStockAmount / totalCombinedAmount) * 100)}%
            </div>
            <p className="text-sm text-muted-foreground">Direct Stock %</p>
          </CardContent>
        </Card>
      </div>

      {/* Combined Asset Allocation & Portfolio Composition */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Combined Asset Allocation</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={combinedAssetAllocation}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {combinedAssetAllocation.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value, name) => [
                      `${value}% (₹${Math.round(combinedAssetAllocation.find(item => item.name === name)?.amount || 0).toLocaleString('en-IN')})`,
                      name
                    ]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center space-x-4 mt-4">
              {combinedAssetAllocation.map((item) => (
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
            <CardTitle>Portfolio Composition</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={portfolioComposition} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="type" type="category" width={100} />
                  <Tooltip 
                    formatter={(value: number) => [
                      `${value.toFixed(1)}% (₹${Math.round((value / 100) * totalCombinedAmount).toLocaleString('en-IN')})`,
                      "Allocation"
                    ]}
                  />
                  <Bar dataKey="percentage" fill="hsl(var(--chart-1))" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Combined Industry Breakdown */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Combined Industry Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            {combinedIndustryBreakdown.map((industry) => (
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
          </div>
        </CardContent>
      </Card>

      {/* Top 10 Combined Holdings */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Top 10 Combined Holdings</CardTitle>
          <p className="text-sm text-muted-foreground">
            Your largest exposures across mutual funds and direct stocks
          </p>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Company</TableHead>
                <TableHead className="text-right">% of Total Portfolio</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-right">Source</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {topCombinedHoldings.map((holding) => (
                <TableRow key={holding.name}>
                  <TableCell className="font-medium">{holding.name}</TableCell>
                  <TableCell className="text-right">{holding.percentage}%</TableCell>
                  <TableCell className="text-right">
                    ₹{Math.round(holding.amount).toLocaleString('en-IN')}
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge variant={holding.source.includes('+') ? 'default' : 'outline'}>
                      {holding.source}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default CombinedTab;
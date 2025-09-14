import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

interface DirectStocksTabProps {
  portfolioData: {
    mutualFunds: Array<{ name: string; amount: number }>;
    directStocks: Array<{ name: string; amount: number }>;
  };
}

const DirectStocksTab = ({ portfolioData }: DirectStocksTabProps) => {
  const totalStockAmount = portfolioData.directStocks.reduce((sum, stock) => sum + stock.amount, 0);

  if (totalStockAmount === 0) {
    return (
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>No Direct Stocks</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-center py-8">
            You haven't added any direct stock investments to analyze.
          </p>
        </CardContent>
      </Card>
    );
  }

  // Mock data for market cap breakdown
  const marketCapBreakdown = [
    { name: "Large Cap", value: 65, amount: totalStockAmount * 0.65, color: "hsl(var(--chart-1))" },
    { name: "Mid Cap", value: 25, amount: totalStockAmount * 0.25, color: "hsl(var(--chart-2))" },
    { name: "Small Cap", value: 10, amount: totalStockAmount * 0.10, color: "hsl(var(--chart-3))" }
  ];

  // Mock industry breakdown for direct stocks
  const industryBreakdown = [
    { industry: "Information Technology", percentage: 32.1, amount: totalStockAmount * 0.321 },
    { industry: "Banking & Financial Services", percentage: 24.5, amount: totalStockAmount * 0.245 },
    { industry: "Consumer Goods", percentage: 18.3, amount: totalStockAmount * 0.183 },
    { industry: "Healthcare", percentage: 12.7, amount: totalStockAmount * 0.127 },
    { industry: "Energy", percentage: 8.9, amount: totalStockAmount * 0.089 },
    { industry: "Others", percentage: 3.5, amount: totalStockAmount * 0.035 }
  ];

  // Use actual stock data and add mock performance
  const stocksWithPerformance = portfolioData.directStocks.map((stock, index) => ({
    name: stock.name || `Stock ${index + 1}`,
    amount: stock.amount,
    percentage: (stock.amount / totalStockAmount) * 100,
    "1M": Math.random() * 20 - 5,
    "3M": Math.random() * 30 - 10,
    "1Y": Math.random() * 50 - 10,
    "3Y": Math.random() * 80 + 10,
    marketCap: index % 3 === 0 ? "Large" : index % 3 === 1 ? "Mid" : "Small"
  })).sort((a, b) => b.amount - a.amount);

  // KPIs
  const totalGainLoss = stocksWithPerformance.reduce((sum, stock) => sum + (stock.amount * stock["1Y"] / 100), 0);
  const avgReturn = stocksWithPerformance.reduce((sum, stock) => sum + stock["1Y"] * (stock.percentage / 100), 0);

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-primary">
              ₹{totalStockAmount.toLocaleString('en-IN')}
            </div>
            <p className="text-sm text-muted-foreground">Total Value</p>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className={`text-2xl font-bold ${totalGainLoss >= 0 ? 'text-success' : 'text-destructive'}`}>
              ₹{Math.abs(totalGainLoss).toLocaleString('en-IN')}
            </div>
            <p className="text-sm text-muted-foreground">
              {totalGainLoss >= 0 ? 'Total Gains' : 'Total Loss'} (1Y)
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className={`text-2xl font-bold ${avgReturn >= 0 ? 'text-success' : 'text-destructive'}`}>
              {avgReturn.toFixed(1)}%
            </div>
            <p className="text-sm text-muted-foreground">Avg Return (1Y)</p>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-accent">
              {portfolioData.directStocks.length}
            </div>
            <p className="text-sm text-muted-foreground">Total Stocks</p>
          </CardContent>
        </Card>
      </div>

      {/* Market Cap & Industry Breakdown */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Market Cap Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={marketCapBreakdown}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {marketCapBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center space-x-4 mt-4">
              {marketCapBreakdown.map((item) => (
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

      {/* Stock Holdings & Performance */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Your Direct Stock Holdings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Stock Name</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead className="text-right">% of Portfolio</TableHead>
                  <TableHead className="text-right">Market Cap</TableHead>
                  <TableHead className="text-right">1M</TableHead>
                  <TableHead className="text-right">3M</TableHead>
                  <TableHead className="text-right">1Y</TableHead>
                  <TableHead className="text-right">3Y</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {stocksWithPerformance.map((stock) => (
                  <TableRow key={stock.name}>
                    <TableCell className="font-medium">{stock.name}</TableCell>
                    <TableCell className="text-right">₹{stock.amount.toLocaleString('en-IN')}</TableCell>
                    <TableCell className="text-right">{stock.percentage.toFixed(1)}%</TableCell>
                    <TableCell className="text-right">
                      <Badge variant="outline">{stock.marketCap} Cap</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <span className={stock["1M"] >= 0 ? "text-success" : "text-destructive"}>
                        {stock["1M"].toFixed(1)}%
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <span className={stock["3M"] >= 0 ? "text-success" : "text-destructive"}>
                        {stock["3M"].toFixed(1)}%
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <span className={stock["1Y"] >= 0 ? "text-success" : "text-destructive"}>
                        {stock["1Y"].toFixed(1)}%
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <span className={stock["3Y"] >= 0 ? "text-success" : "text-destructive"}>
                        {stock["3Y"].toFixed(1)}%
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

export default DirectStocksTab;
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface OverlapTabProps {
  portfolioData: {
    mutualFunds: Array<{ name: string; amount: number }>;
    directStocks: Array<{ name: string; amount: number }>;
  };
}

const OverlapTab = ({ portfolioData }: OverlapTabProps) => {
  if (portfolioData.mutualFunds.length < 2) {
    return (
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Fund Overlap Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-center py-8">
            You need at least 2 mutual funds to analyze overlap between them.
          </p>
        </CardContent>
      </Card>
    );
  }

  // Create short labels for funds to avoid clutter
  const fundLabels = portfolioData.mutualFunds.map((fund, index) => ({
    id: index,
    shortLabel: `F${index + 1}`,
    fullName: fund.name || `Fund ${index + 1}`,
    amount: fund.amount
  }));

  // Generate mock overlap matrix
  const generateOverlapMatrix = () => {
    const matrix: { fund1: number; fund2: number; overlap: number; color: string }[] = [];
    
    for (let i = 0; i < fundLabels.length; i++) {
      for (let j = 0; j < fundLabels.length; j++) {
        let overlap: number;
        let color: string;
        
        if (i === j) {
          overlap = 100;
          color = "hsl(var(--chart-1))";
        } else {
          // Generate realistic overlap percentages
          overlap = Math.round(Math.random() * 60 + 10); // 10-70% overlap
          if (overlap >= 60) color = "hsl(0, 70%, 50%)"; // High overlap - red
          else if (overlap >= 40) color = "hsl(30, 70%, 50%)"; // Medium overlap - orange
          else if (overlap >= 25) color = "hsl(60, 70%, 50%)"; // Low-medium overlap - yellow
          else color = "hsl(120, 50%, 50%)"; // Low overlap - green
        }
        
        matrix.push({
          fund1: i,
          fund2: j,
          overlap,
          color
        });
      }
    }
    
    return matrix;
  };

  const overlapMatrix = generateOverlapMatrix();

  // Calculate average overlap for each fund
  const fundOverlapStats = fundLabels.map((fund, index) => {
    const overlaps = overlapMatrix.filter(
      (item) => (item.fund1 === index || item.fund2 === index) && item.fund1 !== item.fund2
    );
    const avgOverlap = overlaps.reduce((sum, item) => sum + item.overlap, 0) / overlaps.length;
    return {
      ...fund,
      avgOverlap: Math.round(avgOverlap)
    };
  });

  // Find highest overlap pairs
  const highOverlapPairs = overlapMatrix
    .filter((item) => item.fund1 < item.fund2 && item.overlap >= 50)
    .sort((a, b) => b.overlap - a.overlap)
    .slice(0, 5);

  const getOverlapLevel = (overlap: number) => {
    if (overlap >= 60) return { level: "High", variant: "destructive" as const };
    if (overlap >= 40) return { level: "Medium", variant: "secondary" as const };
    if (overlap >= 25) return { level: "Low-Med", variant: "outline" as const };
    return { level: "Low", variant: "default" as const };
  };

  return (
    <div className="space-y-6">
      {/* Fund Legend */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Fund Labels</CardTitle>
          <p className="text-sm text-muted-foreground">
            Short labels used in the heatmap to avoid clutter
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {fundLabels.map((fund) => (
              <div key={fund.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Badge variant="outline" className="font-mono">{fund.shortLabel}</Badge>
                  <span className="font-medium truncate max-w-64">{fund.fullName}</span>
                </div>
                <span className="text-sm text-muted-foreground">
                  ₹{fund.amount.toLocaleString('en-IN')}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Overlap Heatmap */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Fund Overlap Heatmap</CardTitle>
          <p className="text-sm text-muted-foreground">
            Percentage similarity between fund holdings
          </p>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <div className="inline-block min-w-full">
              <table className="w-full">
                <thead>
                  <tr>
                    <th className="w-16 h-16"></th>
                    {fundLabels.map((fund) => (
                      <th key={fund.id} className="w-16 h-16 text-center text-sm font-medium">
                        {fund.shortLabel}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {fundLabels.map((fund1) => (
                    <tr key={fund1.id}>
                      <td className="w-16 h-16 text-center text-sm font-medium">
                        {fund1.shortLabel}
                      </td>
                      {fundLabels.map((fund2) => {
                        const overlap = overlapMatrix.find(
                          (item) => item.fund1 === fund1.id && item.fund2 === fund2.id
                        );
                        return (
                          <td key={fund2.id} className="w-16 h-16 p-1">
                            <div
                              className="w-full h-full rounded flex items-center justify-center text-xs font-bold text-white"
                              style={{ backgroundColor: overlap?.color }}
                            >
                              {overlap?.overlap}%
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          {/* Legend */}
          <div className="mt-6 flex justify-center space-x-6">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 rounded" style={{ backgroundColor: "hsl(120, 50%, 50%)" }}></div>
              <span className="text-sm">Low (0-25%)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 rounded" style={{ backgroundColor: "hsl(60, 70%, 50%)" }}></div>
              <span className="text-sm">Low-Med (25-40%)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 rounded" style={{ backgroundColor: "hsl(30, 70%, 50%)" }}></div>
              <span className="text-sm">Medium (40-60%)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 rounded" style={{ backgroundColor: "hsl(0, 70%, 50%)" }}></div>
              <span className="text-sm">High (60%+)</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Overlap Analysis */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Fund Overlap Summary */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Fund Overlap Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {fundOverlapStats.map((fund) => (
                <div key={fund.id} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Badge variant="outline" className="font-mono">{fund.shortLabel}</Badge>
                    <span className="text-sm truncate max-w-32">{fund.fullName}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm">{fund.avgOverlap}%</span>
                    <Badge variant={getOverlapLevel(fund.avgOverlap).variant}>
                      {getOverlapLevel(fund.avgOverlap).level}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* High Overlap Pairs */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>High Overlap Pairs</CardTitle>
            <p className="text-sm text-muted-foreground">
              Fund pairs with significant overlap (50%+)
            </p>
          </CardHeader>
          <CardContent>
            {highOverlapPairs.length > 0 ? (
              <div className="space-y-4">
                {highOverlapPairs.map((pair, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline" className="font-mono">
                        {fundLabels[pair.fund1].shortLabel}
                      </Badge>
                      <span className="text-muted-foreground">×</span>
                      <Badge variant="outline" className="font-mono">
                        {fundLabels[pair.fund2].shortLabel}
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="font-medium">{pair.overlap}%</span>
                      <Badge variant={getOverlapLevel(pair.overlap).variant}>
                        {getOverlapLevel(pair.overlap).level}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-4">
                No high overlap pairs found. Your funds have good diversification!
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default OverlapTab;
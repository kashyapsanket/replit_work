import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Building2, Target, GitMerge } from "lucide-react";
import MutualFundsTab from "@/components/tabs/MutualFundsTab";
import DirectStocksTab from "@/components/tabs/DirectStocksTab";
import CombinedTab from "@/components/tabs/CombinedTab";
import OverlapTab from "@/components/tabs/OverlapTab";

interface AnalysisTabsProps {
  portfolioData: {
    mutualFunds: Array<{ name: string; amount: number }>;
    directStocks: Array<{ name: string; amount: number }>;
  };
}

const AnalysisTabs = ({ portfolioData }: AnalysisTabsProps) => {
  const totalMFAmount = portfolioData.mutualFunds.reduce((sum, fund) => sum + fund.amount, 0);
  const totalStockAmount = portfolioData.directStocks.reduce((sum, stock) => sum + stock.amount, 0);
  const totalAmount = totalMFAmount + totalStockAmount;

  return (
    <div className="space-y-6">
      {/* Portfolio Summary */}
      <Card className="shadow-chart">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Target className="h-5 w-5 text-primary" />
            <span>Portfolio Summary</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">
                ₹{totalAmount.toLocaleString('en-IN')}
              </div>
              <div className="text-sm text-muted-foreground">Total Investment</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent">
                {portfolioData.mutualFunds.length}
              </div>
              <div className="text-sm text-muted-foreground">Mutual Funds</div>
              <Badge variant="secondary" className="mt-1">
                ₹{totalMFAmount.toLocaleString('en-IN')}
              </Badge>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-chart-debt">
                {portfolioData.directStocks.length}
              </div>
              <div className="text-sm text-muted-foreground">Direct Stocks</div>
              <Badge variant="secondary" className="mt-1">
                ₹{totalStockAmount.toLocaleString('en-IN')}
              </Badge>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-chart-4">
                {Math.round((totalMFAmount / totalAmount) * 100)}%
              </div>
              <div className="text-sm text-muted-foreground">MF Allocation</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Analysis Tabs */}
      <Card className="shadow-chart">
        <Tabs defaultValue="mutual-funds" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="mutual-funds" className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4" />
              <span className="hidden sm:inline">Mutual Funds</span>
              <span className="sm:hidden">MF</span>
            </TabsTrigger>
            <TabsTrigger value="direct-stocks" className="flex items-center space-x-2">
              <Building2 className="h-4 w-4" />
              <span className="hidden sm:inline">Direct Stocks</span>
              <span className="sm:hidden">Stocks</span>
            </TabsTrigger>
            <TabsTrigger value="combined" className="flex items-center space-x-2">
              <Target className="h-4 w-4" />
              <span className="hidden sm:inline">Combined</span>
              <span className="sm:hidden">All</span>
            </TabsTrigger>
            <TabsTrigger value="overlap" className="flex items-center space-x-2">
              <GitMerge className="h-4 w-4" />
              <span className="hidden sm:inline">Overlap</span>
              <span className="sm:hidden">Overlap</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="mutual-funds" className="mt-6">
            <MutualFundsTab portfolioData={portfolioData} />
          </TabsContent>

          <TabsContent value="direct-stocks" className="mt-6">
            <DirectStocksTab portfolioData={portfolioData} />
          </TabsContent>

          <TabsContent value="combined" className="mt-6">
            <CombinedTab portfolioData={portfolioData} />
          </TabsContent>

          <TabsContent value="overlap" className="mt-6">
            <OverlapTab portfolioData={portfolioData} />
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
};

export default AnalysisTabs;
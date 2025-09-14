import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, PieChart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import PortfolioInput from "@/components/PortfolioInput";
import AnalysisTabs from "@/components/AnalysisTabs";

const Analysis = () => {
  const navigate = useNavigate();
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [portfolioData, setPortfolioData] = useState(null);

  const handleAnalyze = (data: any) => {
    setPortfolioData(data);
    setShowAnalysis(true);
  };

  const handleReset = () => {
    setShowAnalysis(false);
    setPortfolioData(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate("/")}
                className="flex items-center space-x-2"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back</span>
              </Button>
              <div className="flex items-center space-x-2">
                <PieChart className="h-8 w-8 text-primary" />
                <h1 className="text-2xl font-bold text-primary">Portfolio Analysis</h1>
              </div>
            </div>
            {showAnalysis && (
              <Button onClick={handleReset} variant="outline">
                New Analysis
              </Button>
            )}
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {!showAnalysis ? (
          <div className="max-w-4xl mx-auto">
            <Card className="shadow-chart">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Input Your Portfolio</CardTitle>
                <p className="text-muted-foreground">
                  Add your mutual funds and direct stocks to see your true investment exposure
                </p>
              </CardHeader>
              <CardContent>
                <PortfolioInput onAnalyze={handleAnalyze} />
              </CardContent>
            </Card>
          </div>
        ) : (
          <AnalysisTabs portfolioData={portfolioData} />
        )}
      </div>
    </div>
  );
};

export default Analysis;
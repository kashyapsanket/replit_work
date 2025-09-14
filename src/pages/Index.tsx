import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, PieChart, BarChart3, Target, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <PieChart className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold text-primary">PortfolioTruth</h1>
            </div>
            <Button onClick={() => navigate("/analysis")} variant="outline">
              Get Started <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            See Your True Investment Exposure
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Beyond fund names and labels. Understand what you actually own, 
            how much overlap exists, and where your money really goes.
          </p>
          <Button 
            size="lg" 
            onClick={() => navigate("/analysis")}
            className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
          >
            Analyze Your Portfolio <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We reconcile everything to your exact amounts and show you the complete picture
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center shadow-card hover:shadow-chart transition-shadow">
              <CardHeader>
                <Target className="h-12 w-12 text-accent mx-auto mb-4" />
                <CardTitle className="text-lg">True Holdings</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  See exactly what stocks and bonds you own across all funds, scaled to your investment
                </p>
              </CardContent>
            </Card>

            <Card className="text-center shadow-card hover:shadow-chart transition-shadow">
              <CardHeader>
                <BarChart3 className="h-12 w-12 text-chart-debt mx-auto mb-4" />
                <CardTitle className="text-lg">Asset Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Understand your true exposure to equity, debt, and cash across your entire portfolio
                </p>
              </CardContent>
            </Card>

            <Card className="text-center shadow-card hover:shadow-chart transition-shadow">
              <CardHeader>
                <PieChart className="h-12 w-12 text-chart-4 mx-auto mb-4" />
                <CardTitle className="text-lg">Fund Overlap</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Visualize overlap between funds with clean heatmaps and similarity analysis
                </p>
              </CardContent>
            </Card>

            <Card className="text-center shadow-card hover:shadow-chart transition-shadow">
              <CardHeader>
                <TrendingUp className="h-12 w-12 text-success mx-auto mb-4" />
                <CardTitle className="text-lg">Performance Tracking</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Track fund performance with historical NAV data and weighted returns analysis
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <Card className="max-w-2xl mx-auto shadow-chart">
            <CardHeader>
              <CardTitle className="text-2xl">Ready to See the Truth?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-6">
                Input your mutual funds and direct stocks to get a complete analysis of your investment exposure
              </p>
              <Button 
                size="lg" 
                onClick={() => navigate("/analysis")}
                className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
              >
                Start Analysis <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Index;
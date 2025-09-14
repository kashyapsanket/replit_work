import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Trash2, TrendingUp, Building2 } from "lucide-react";
import { toast } from "sonner";

interface MutualFund {
  name: string;
  amount: number;
}

interface DirectStock {
  name: string;
  amount: number;
}

interface PortfolioInputProps {
  onAnalyze: (data: { mutualFunds: MutualFund[]; directStocks: DirectStock[] }) => void;
}

const PortfolioInput = ({ onAnalyze }: PortfolioInputProps) => {
  const [mutualFunds, setMutualFunds] = useState<MutualFund[]>([
    { name: "", amount: 0 }
  ]);
  const [directStocks, setDirectStocks] = useState<DirectStock[]>([
    { name: "", amount: 0 }
  ]);

  const addMutualFund = () => {
    setMutualFunds([...mutualFunds, { name: "", amount: 0 }]);
  };

  const removeMutualFund = (index: number) => {
    if (mutualFunds.length > 1) {
      setMutualFunds(mutualFunds.filter((_, i) => i !== index));
    }
  };

  const updateMutualFund = (index: number, field: keyof MutualFund, value: string | number) => {
    const updated = [...mutualFunds];
    updated[index] = { ...updated[index], [field]: value };
    setMutualFunds(updated);
  };

  const addDirectStock = () => {
    setDirectStocks([...directStocks, { name: "", amount: 0 }]);
  };

  const removeDirectStock = (index: number) => {
    if (directStocks.length > 1) {
      setDirectStocks(directStocks.filter((_, i) => i !== index));
    }
  };

  const updateDirectStock = (index: number, field: keyof DirectStock, value: string | number) => {
    const updated = [...directStocks];
    updated[index] = { ...updated[index], [field]: value };
    setDirectStocks(updated);
  };

  const handleAnalyze = () => {
    const validMutualFunds = mutualFunds.filter(fund => fund.name.trim() && fund.amount > 0);
    const validDirectStocks = directStocks.filter(stock => stock.name.trim() && stock.amount > 0);

    if (validMutualFunds.length === 0 && validDirectStocks.length === 0) {
      toast.error("Please add at least one mutual fund or direct stock");
      return;
    }

    onAnalyze({
      mutualFunds: validMutualFunds,
      directStocks: validDirectStocks
    });
  };

  return (
    <div className="space-y-8">
      {/* Mutual Funds Section */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5 text-accent" />
            <span>Mutual Funds</span>
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Add your mutual fund investments (optional)
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {mutualFunds.map((fund, index) => (
            <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              <div className="md:col-span-2">
                <Label htmlFor={`fund-name-${index}`}>Fund Name</Label>
                <Input
                  id={`fund-name-${index}`}
                  placeholder="e.g., HDFC Top 100 Fund"
                  value={fund.name}
                  onChange={(e) => updateMutualFund(index, "name", e.target.value)}
                />
              </div>
              <div className="flex space-x-2">
                <div className="flex-1">
                  <Label htmlFor={`fund-amount-${index}`}>Amount (₹)</Label>
                  <Input
                    id={`fund-amount-${index}`}
                    type="number"
                    placeholder="0"
                    value={fund.amount || ""}
                    onChange={(e) => updateMutualFund(index, "amount", parseFloat(e.target.value) || 0)}
                  />
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => removeMutualFund(index)}
                  disabled={mutualFunds.length === 1}
                  className="self-end"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
          <Button
            type="button"
            variant="outline"
            onClick={addMutualFund}
            className="w-full"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Another Mutual Fund
          </Button>
        </CardContent>
      </Card>

      {/* Direct Stocks Section */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Building2 className="h-5 w-5 text-chart-debt" />
            <span>Direct Stocks</span>
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Add your direct stock investments (optional)
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {directStocks.map((stock, index) => (
            <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              <div className="md:col-span-2">
                <Label htmlFor={`stock-name-${index}`}>Stock Name</Label>
                <Input
                  id={`stock-name-${index}`}
                  placeholder="e.g., Reliance Industries"
                  value={stock.name}
                  onChange={(e) => updateDirectStock(index, "name", e.target.value)}
                />
              </div>
              <div className="flex space-x-2">
                <div className="flex-1">
                  <Label htmlFor={`stock-amount-${index}`}>Amount (₹)</Label>
                  <Input
                    id={`stock-amount-${index}`}
                    type="number"
                    placeholder="0"
                    value={stock.amount || ""}
                    onChange={(e) => updateDirectStock(index, "amount", parseFloat(e.target.value) || 0)}
                  />
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => removeDirectStock(index)}
                  disabled={directStocks.length === 1}
                  className="self-end"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
          <Button
            type="button"
            variant="outline"
            onClick={addDirectStock}
            className="w-full"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Another Stock
          </Button>
        </CardContent>
      </Card>

      {/* Analyze Button */}
      <div className="text-center">
        <Button
          size="lg"
          onClick={handleAnalyze}
          className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity px-8"
        >
          Analyze Portfolio
        </Button>
      </div>
    </div>
  );
};

export default PortfolioInput;
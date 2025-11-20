import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CreditCard, Loader2 } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName: string;
  price: number;
}

const PaymentModal = ({ isOpen, onClose, productName, price }: PaymentModalProps) => {
  const { toast } = useToast();
  const [paymentMethod, setPaymentMethod] = useState<"paypal" | "stripe" | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayPalPayment = async () => {
    setIsProcessing(true);
    setPaymentMethod("paypal");
    
    // TODO: Integrate PayPal SDK
    // Add PAYPAL_CLIENT_ID to environment variables
    toast({
      title: "PayPal Integration",
      description: "PayPal payment will be processed here. Add your PayPal credentials to complete integration.",
      variant: "default",
    });
    
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentMethod(null);
    }, 2000);
  };

  const handleStripePayment = async () => {
    setIsProcessing(true);
    setPaymentMethod("stripe");
    
    // TODO: Integrate Stripe SDK
    // Add STRIPE_PUBLISHABLE_KEY to environment variables
    toast({
      title: "Stripe Integration",
      description: "Stripe payment will be processed here. Add your Stripe credentials to complete integration.",
      variant: "default",
    });
    
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentMethod(null);
    }, 2000);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-playfair text-2xl">
            Finaliser votre achat
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          <div className="rounded-lg bg-muted/30 p-4">
            <h3 className="mb-2 font-inter font-semibold text-foreground">
              {productName}
            </h3>
            <p className="font-playfair text-3xl font-bold text-primary">
              {price.toFixed(2)} CHF
            </p>
          </div>

          <div className="space-y-3">
            <p className="font-inter text-sm text-muted-foreground">
              Choisissez votre méthode de paiement :
            </p>
            
            <Button
              onClick={handlePayPalPayment}
              disabled={isProcessing}
              className="hover-magnetic w-full bg-[#0070ba] hover:bg-[#003087]"
              size="lg"
            >
              {isProcessing && paymentMethod === "paypal" ? (
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              ) : (
                <CreditCard className="mr-2 h-5 w-5" />
              )}
              Payer avec PayPal
            </Button>

            <Button
              onClick={handleStripePayment}
              disabled={isProcessing}
              className="hover-magnetic w-full bg-[#635bff] hover:bg-[#5046e5]"
              size="lg"
            >
              {isProcessing && paymentMethod === "stripe" ? (
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              ) : (
                <CreditCard className="mr-2 h-5 w-5" />
              )}
              Payer avec Carte Bancaire
            </Button>
          </div>

          <div className="rounded-lg border border-border bg-muted/20 p-4">
            <p className="text-center font-inter text-xs text-muted-foreground">
              🔒 Paiement sécurisé par SSL. Nous acceptons Visa, Mastercard et PayPal.
            </p>
          </div>

          <div className="space-y-2 text-center">
            <p className="font-inter text-xs text-muted-foreground">
              Note pour les développeurs :
            </p>
            <p className="font-inter text-xs text-muted-foreground">
              Ajoutez PAYPAL_CLIENT_ID et STRIPE_PUBLISHABLE_KEY dans vos variables d'environnement pour activer les paiements.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PaymentModal;

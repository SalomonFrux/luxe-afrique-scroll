import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Mail, Phone } from "lucide-react";

const Contact = () => {
  const { toast } = useToast();
  const titleRef = useScrollReveal();
  const formRef = useScrollReveal(0.15);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Message envoyé !",
        description: "Nous vous répondrons dans les plus brefs délais.",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
      setIsSubmitting(false);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-background py-20">
      <div className="container mx-auto px-4">
        <div ref={titleRef} className="mb-16 text-center">
          <h1 className="mb-6 font-playfair text-5xl font-bold text-foreground md:text-6xl lg:text-7xl">
            Restons en contact.
          </h1>
          <p className="mx-auto max-w-2xl font-inter text-lg text-muted-foreground md:text-xl">
            Une question sur le planner ou nos services ? Notre équipe vous répond avec plaisir.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-2">
          {/* Contact Form */}
          <div ref={formRef}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Nom complet</Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Votre nom"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="votre@email.com"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject">Sujet</Label>
                <Input
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Sujet de votre message"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Votre message..."
                  rows={6}
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="hover-magnetic w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Envoi en cours..." : "Envoyer le message"}
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div ref={formRef} className="space-y-8">
            <div>
              <h2 className="mb-6 font-playfair text-3xl font-bold text-foreground">
                Autres moyens de nous contacter
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-inter font-semibold text-foreground">
                      WhatsApp
                    </h3>
                    <a
                      href="https://wa.me/41779501645"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="animated-underline font-inter text-muted-foreground hover:text-primary"
                    >
                      +41 77 950 16 45
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-inter font-semibold text-foreground">
                      Email professionnel
                    </h3>
                    <a
                      href="mailto:contact@yosplanner.com"
                      className="animated-underline font-inter text-muted-foreground hover:text-primary"
                    >
                      contact@yosplanner.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-muted/30 p-8">
              <h3 className="mb-4 font-playfair text-2xl font-bold text-foreground">
                Horaires de réponse
              </h3>
              <p className="font-inter text-muted-foreground">
                Nous nous efforçons de répondre à tous les messages dans un délai de 24 à 48 heures ouvrables.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

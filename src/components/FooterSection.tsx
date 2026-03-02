import { Footer } from "@/components/ui/footer";
import { Twitter, Linkedin, Github, Mail } from "lucide-react";
import { BeeIcon } from "@/components/ui/BeeIcon";

export default function FooterSection() {
  const socialLinks = [
    {
      icon: <Twitter className="w-6 h-6" />,
      href: "https://twitter.com/tinkbee",
      label: "Twitter",
    },
    {
      icon: <Linkedin className="w-6 h-6" />,
      href: "https://linkedin.com/company/tinkbee",
      label: "LinkedIn",
    },
    {
      icon: <Github className="w-6 h-6" />,
      href: "https://github.com/tinkbee",
      label: "GitHub",
    },
    {
      icon: <Mail className="w-6 h-6" />,
      href: "mailto:hello@tinkbee.com",
      label: "Email",
    },
  ];

  const navLinks = [
    { label: "Vision", href: "#vision" },
    { label: "Builders", href: "#builders" },
    { label: "Features", href: "#features" },
    { label: "Community", href: "#community" },
  ];

  return (
    <Footer
      brandName="Tinkbee"
      brandDescription="Where builders are made."
      socialLinks={socialLinks}
      navLinks={navLinks}
      creatorName="Tinkbee Team"
      creatorUrl="https://tinkbee.in"
      brandIcon={
        <BeeIcon className="w-8 sm:w-10 md:w-14 h-8 sm:h-10 md:h-14 text-black drop-shadow-lg" />
      }
    />
  );
}

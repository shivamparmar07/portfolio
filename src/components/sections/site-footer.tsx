import { Footer } from "@/components/ui/footer";
import { Github, Linkedin, Code } from "lucide-react";

export function SiteFooter() {
  return (
    <div className="bg-[#08080d] border-t border-white/[0.04]">
      <Footer
        logo={
          <span className="text-2xl font-light text-white">
            SP<span className="text-purple-400">.</span>
          </span>
        }
        brandName="Shivam Parmar"
        socialLinks={[
          {
            icon: <Github className="h-5 w-5" />,
            href: "https://github.com/shivamparmar07",
            label: "GitHub",
          },
          {
            icon: <Linkedin className="h-5 w-5" />,
            href: "https://www.linkedin.com/in/shivam-parmar-321410297",
            label: "LinkedIn",
          },
          {
            icon: <Code className="h-5 w-5" />,
            href: "https://leetcode.com/u/shivamparmar0023/",
            label: "LeetCode",
          },
        ]}
        mainLinks={[
          { href: "#projects", label: "Projects" },
          { href: "#skills", label: "Skills" },
          { href: "#certifications", label: "Certifications" },
        ]}
        legalLinks={[
          { href: "mailto:parmarshivam0412@gmail.com", label: "Email" },
          { href: "tel:+919318346250", label: "Phone" },
        ]}
        copyright={{
          text: `© ${new Date().getFullYear()} Shivam Parmar`,
          license: "Built with Next.js & Tailwind CSS",
        }}
      />
    </div>
  );
}

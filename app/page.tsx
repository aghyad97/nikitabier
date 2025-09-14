"use client";

import { useState, useMemo, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TipCard } from "@/components/tip-card";
import { TipFilters } from "@/components/tip-filters";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { tipsData, categories, tipTypes } from "@/lib/tips-data";
import {
  Users,
  AlertTriangle,
  Lightbulb,
  BarChart3,
  ExternalLink,
  X,
  Github,
} from "lucide-react";
import { toast } from "sonner";
import { XLogo } from "@phosphor-icons/react";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedType, setSelectedType] = useState("all");

  // Show promotion toast after component mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      toast("🚀 Check out BrowseryTools", {
        description:
          "41 productivity browser-based tools. No servers. No Ads, Full privacy. Open-source.",
        action: {
          label: "Visit",
          onClick: () => window.open("https://browserytools.com/", "_blank"),
        },
        duration: Infinity, // Make it sticky
        dismissible: true, // Allow dismissal
        position: "bottom-left",
        className: "border",
      });
    }, 3000); // Show after 3 seconds

    return () => clearTimeout(timer);
  }, []);

  // Filter tips based on selected category and type
  const filteredTips = useMemo(() => {
    return tipsData.filter((tip) => {
      const categoryMatch =
        selectedCategory === "All" || tip.category === selectedCategory;
      const typeMatch = selectedType === "all" || tip.type === selectedType;
      return categoryMatch && typeMatch;
    });
  }, [selectedCategory, selectedType]);

  // Calculate tip counts for filters
  const tipCounts = useMemo(() => {
    const counts: { [key: string]: number } = {};

    // Count by type
    tipTypes.forEach((type) => {
      if (type.value === "all") {
        counts[type.value] = tipsData.length;
      } else {
        counts[type.value] = tipsData.filter(
          (tip) => tip.type === type.value
        ).length;
      }
    });

    // Count by category
    categories.forEach((category) => {
      counts[category] = tipsData.filter(
        (tip) => category === "All" || tip.category === category
      ).length;
    });

    return counts;
  }, []);

  const stats = [
    {
      icon: Lightbulb,
      label: "Total Tips",
      value: tipsData.filter((tip) => tip.type === "tip").length,
      color: "text-green-600",
    },
    {
      icon: AlertTriangle,
      label: "Things to Avoid",
      value: tipsData.filter((tip) => tip.type === "avoid").length,
      color: "text-red-600",
    },
    {
      icon: BarChart3,
      label: "Categories",
      value: categories.length - 1, // Exclude "All"
      color: "text-blue-600",
    },
    {
      icon: Users,
      label: "Total Insights",
      value: tipsData.length,
      color: "text-purple-600",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur-md dark:bg-black/80">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-black text-white dark:bg-white dark:text-black">
                <XLogo className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900 dark:text-white md:text-2xl">
                  Nikita Bier's X Success Guide
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-400 md:text-base">
                  Best tips and strategies for growing on X
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                asChild
                className="hidden sm:flex"
              >
                <a
                  href="https://x.com/Aghyadev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <XLogo className="h-4 w-4" />
                  @Aghyadev
                  <ExternalLink className="h-3 w-3" />
                </a>
              </Button>
              <Button
                variant="outline"
                size="sm"
                asChild
                className="hidden sm:flex"
              >
                <a
                  href="https://github.com/aghyad97/nikitabier"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <Github className="h-4 w-4" />
                </a>
              </Button>
              <ThemeSwitcher />
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="p-4 dark:shadow-lg dark:shadow-black/20"
            >
              <div className="flex items-center gap-3">
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
                <div>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">
                    {stat.value}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {stat.label}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid gap-8 lg:grid-cols-4">
          {/* Sticky Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <Card className="p-6 dark:shadow-lg dark:shadow-black/20">
                <h2 className="text-lg font-semibold mb-4">Filters</h2>
                <TipFilters
                  selectedCategory={selectedCategory}
                  selectedType={selectedType}
                  onCategoryChange={setSelectedCategory}
                  onTypeChange={setSelectedType}
                  tipCounts={tipCounts}
                />
              </Card>
            </div>
          </div>

          {/* Tips Grid */}
          <div className="lg:col-span-3">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                {selectedCategory === "All" ? "All Tips" : selectedCategory}
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                Showing {filteredTips.length} of {tipsData.length} insights
              </p>
            </div>

            {filteredTips.length === 0 ? (
              <Card className="p-8 text-center dark:shadow-lg dark:shadow-black/20">
                <div className="text-slate-500 dark:text-slate-400">
                  <AlertTriangle className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p className="text-lg font-medium">No tips found</p>
                  <p className="text-sm">
                    Try adjusting your filters to see more results.
                  </p>
                </div>
              </Card>
            ) : (
              <div className="grid gap-6 md:grid-cols-2">
                {filteredTips.map((tip) => (
                  <TipCard key={tip.id} tip={tip} />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 border-t pt-8 text-center text-slate-600 dark:text-slate-400">
          <div className="mb-4 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <p className="mb-2 sm:mb-0">
              Tips curated from{" "}
              <a
                href="https://x.com/nikitabier"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium"
              >
                @nikitabier
              </a>{" "}
              on X
            </p>
            <div className="flex items-center gap-2">
              <span className="text-slate-400">•</span>
              <Button variant="outline" size="sm" asChild className="sm:hidden">
                <a
                  href="https://x.com/Aghyadev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <X className="h-4 w-4" />
                  @Aghyadev
                  <ExternalLink className="h-3 w-3" />
                </a>
              </Button>
            </div>
          </div>
          <p className="text-sm">
            Head of Product at X • Building the future of social media
          </p>
        </footer>
      </div>
    </div>
  );
}

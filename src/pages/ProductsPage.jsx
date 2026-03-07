import { useState } from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Search, Zap, Cpu, Globe } from "lucide-react";
import { ProductCard } from "../components/ProductCard";
import { IOT_PRODUCTS, DIGITAL_SERVICES } from "../data/maindata";
import { APP_CONFIG } from "../data/appdata";

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("iot");

  const filterProducts = (list) =>
    list.filter(
      (p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.tag.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

  const filteredIoT = filterProducts(IOT_PRODUCTS);
  const filteredDigital = filterProducts(DIGITAL_SERVICES);

  return (
    <div className="min-h-screen relative">
      {/* Background gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-blue-950/20 to-lime-950/20 pointer-events-none" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mt-12 mb-12">
          
            <span className="text-xs font-mono tracking-wider text-lime-400 uppercase">
              {APP_CONFIG.companyName}
            </span>
          

          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 font-syne">
            Our{" "}
            <span className="bg-gradient-to-r from-lime-400 to-blue-400 bg-clip-text text-transparent">
              Products & Services
            </span>
          </h1>

          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Smart IoT hardware and digital services for modern businesses
          </p>

          {/* Search */}
          <div className="relative max-w-md mx-auto mt-8">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-3 bg-white/5 border-white/10 text-white placeholder-slate-500 focus:border-lime-400/50 transition-colors"
            />
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="iot" className="w-full" onValueChange={setActiveTab}>
          <TabsList className="w-full max-w-sm mx-auto mb-10 grid grid-cols-2 p-1 bg-white/5 border-white/10">
            <TabsTrigger 
              value="iot" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-lime-400 data-[state=active]:to-blue-400 data-[state=active]:text-slate-900 font-semibold"
            >
              <Cpu className="w-4 h-4 mr-2" />
              IoT Products
            </TabsTrigger>
            <TabsTrigger 
              value="digital"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-lime-400 data-[state=active]:to-blue-400 data-[state=active]:text-slate-900 font-semibold"
            >
              <Globe className="w-4 h-4 mr-2" />
              Digital Services
            </TabsTrigger>
          </TabsList>

          {/* IoT Tab */}
          <TabsContent value="iot">
            <div className="flex items-center justify-between mb-6">
              <p className="text-slate-500 text-sm backdrop-blur-sm bg-white/5 px-3 py-1 rounded-full">
                {filteredIoT.length} product{filteredIoT.length !== 1 ? "s" : ""} found
              </p>
              <Badge variant="outline" className="border-blue-400 text-blue-400 bg-blue-400/10">
                IoT Hardware
              </Badge>
            </div>

            {filteredIoT.length === 0 ? (
              <EmptyState query={searchQuery} />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredIoT.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
            )}
          </TabsContent>

          {/* Digital Tab */}
          <TabsContent value="digital">
            <div className="flex items-center justify-between mb-6">
              <p className="text-slate-500 text-sm backdrop-blur-sm bg-white/5 px-3 py-1 rounded-full">
                {filteredDigital.length} service{filteredDigital.length !== 1 ? "s" : ""} found
              </p>
              <Badge variant="outline" className="border-lime-400 text-lime-400 bg-lime-400/10">
                Digital Services
              </Badge>
            </div>

            {filteredDigital.length === 0 ? (
              <EmptyState query={searchQuery} />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDigital.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* CTA */}
        <div className="mt-20 text-center">
          <div className="inline-block p-8 rounded-2xl bg-gradient-to-r from-lime-500/10 to-blue-500/10 border border-white/10 backdrop-blur-sm">
            <h2 className="text-2xl font-bold text-white mb-2">Need a custom solution?</h2>
            <p className="text-slate-400 mb-4">Get a personalized quote for your business</p>
            <Button className="bg-gradient-to-r from-lime-400 to-blue-400 text-slate-900 font-semibold px-8 py-6 text-lg">
              Contact {APP_CONFIG.companyName}
            </Button>
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&display=swap');
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .font-syne {
          font-family: 'Syne', sans-serif;
        }
        
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}

const EmptyState = ({ query }) => (
  <div className="text-center py-20">
    <p className="text-white mb-2">No results for "{query}"</p>
    <p className="text-slate-500">Try a different search term</p>
  </div>
);
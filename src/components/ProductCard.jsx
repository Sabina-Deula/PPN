import { useState } from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";
import { ChevronRight, Sparkles, Check } from "lucide-react";
import { getIcon } from "../utils/iconMapper";

export const ProductCard = ({ product, index }) => {
  const [open, setOpen] = useState(false);
  
  // Get the icon component - getIcon now returns React.createElement, so we need to use it differently
  const IconElement = getIcon(product.icon, { className: "w-6 h-6 text-lime-400" });
  
  const isLime = product.gradient?.includes('lime');
  const accentColor = isLime ? 'lime-400' : 'blue-400';

  return (
    <Card 
      className="group relative overflow-hidden border-0 bg-gradient-to-br from-slate-900 to-slate-800 text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-500/10"
      style={{
        animation: `fadeIn 0.5s ease-out ${index * 0.1}s both`,
      }}
    >
      {/* Gradient border effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-lime-400 to-blue-400 opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
      
      <CardContent className="relative p-6">
        {/* Header with Icon and Badge */}
        <div className="flex items-start justify-between mb-4">
          <div className="p-3 rounded-xl bg-gradient-to-br from-lime-400/10 to-blue-400/10 border border-white/10">
            {IconElement}
          </div>
          <Badge variant="outline" className={`border-${accentColor} text-${accentColor} bg-${accentColor}/10`}>
            {product.badge || "IoT Device"}
          </Badge>
        </div>

        {/* Product Name */}
        <h3 className="text-xl font-bold text-white mb-2 font-syne">
          {product.name}
        </h3>

        {/* Description */}
        <p className="text-sm text-slate-400 mb-4 line-clamp-2">
          {product.description}
        </p>

        {/* Price Section */}
        <div className="space-y-2 mb-4">
          {product.variants.slice(0, 3).map((variant, idx) => (
            <div key={idx} className="flex items-center justify-between text-sm">
              <span className="text-slate-400">{variant.label}</span>
              <span className={`font-semibold ${variant.price.includes('Custom') ? 'text-blue-400' : 'text-lime-400'}`}>
                {variant.price}
              </span>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button 
                variant="outline" 
                className={`flex-1 border-${accentColor}/20 text-${accentColor} hover:bg-${accentColor}/10 hover:text-${accentColor}`}
              >
                Details
              </Button>
            </DialogTrigger>
            <ProductDialog product={product} iconName={product.icon} accentColor={accentColor} />
          </Dialog>

          <Button 
            className="flex-1 bg-gradient-to-r from-lime-400 to-blue-400 text-slate-900 font-semibold hover:opacity-90 transition-opacity"
          >
            Quote <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

const ProductDialog = ({ product, iconName, accentColor }) => {
  const IconElement = getIcon(iconName, { className: `w-8 h-8 text-lime-400` });
  
  return (
    <DialogContent className="sm:max-w-2xl bg-slate-900 border-white/10 text-white">
      <DialogHeader>
        <div className="flex items-center gap-4 mb-2">
          <div className="p-3 rounded-xl bg-gradient-to-br from-lime-400/10 to-blue-400/10 border border-white/10">
            {IconElement}
          </div>
          <div>
            <DialogTitle className="text-2xl font-syne text-white">{product.name}</DialogTitle>
            <DialogDescription className="text-slate-400">
              {product.category} · {product.tag}
            </DialogDescription>
          </div>
        </div>
      </DialogHeader>
      
      <div className="space-y-6 py-4">
        <p className="text-slate-300 leading-relaxed">{product.description}</p>
        
        <div>
          <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
            <Sparkles className={`w-4 h-4 text-${accentColor}`} />
            Key Features
          </h4>
          <div className="grid grid-cols-2 gap-2">
            {product.features.map((feature, idx) => (
              <div key={idx} className="flex items-center gap-2 text-sm text-slate-300">
                <Check className={`w-4 h-4 text-${accentColor}`} />
                {feature}
              </div>
            ))}
          </div>
        </div>
        
        <div className="h-px bg-white/10" />
        
        <div>
          <h4 className="text-sm font-semibold text-white mb-3">Pricing Options</h4>
          <div className="space-y-2">
            {product.variants.map((variant, idx) => (
              <div 
                key={idx}
                className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10"
              >
                <span className="text-slate-300">{variant.label}</span>
                <span className={`font-semibold ${variant.price.includes('Custom') ? 'text-blue-400' : 'text-lime-400'}`}>
                  {variant.price}
                </span>
              </div>
            ))}
          </div>
        </div>
        
        <Button 
          className="w-full bg-gradient-to-r from-lime-400 to-blue-400 text-slate-900 font-semibold hover:opacity-90"
        >
          Get Custom Quote
        </Button>
      </div>
    </DialogContent>
  );
};
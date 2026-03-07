import {
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { Button } from "../components/ui/button";
import { Separator } from "../components/ui/separator";
import { Sparkles, Check, ExternalLink } from "lucide-react";

export const ProductDialog = ({ product, Icon, accentColor }) => {
  return (
    <DialogContent className="sm:max-w-2xl bg-slate-900/95 backdrop-blur-xl border-white/10">
      <DialogHeader>
        <div className="flex items-center gap-4 mb-4">
          <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${product.gradient} flex items-center justify-center border border-white/20`}>
            <Icon className={`w-7 h-7 text-${accentColor}`} />
          </div>
          <div>
            <DialogTitle className="text-2xl font-syne text-white">{product.name}</DialogTitle>
            <DialogDescription className="text-slate-400">
              {product.category} · {product.tag}
            </DialogDescription>
          </div>
        </div>
      </DialogHeader>

      <div className="space-y-6">
        <p className="text-slate-300 leading-relaxed">
          {product.description}
        </p>

        <div>
          <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
            <Sparkles className={`w-4 h-4 text-${accentColor}`} />
            Key Features
          </h4>
          <div className="grid grid-cols-2 gap-2">
            {product.features.map((feature) => (
              <div key={feature} className="flex items-center gap-2 text-sm text-slate-300">
                <Check className={`w-4 h-4 text-${accentColor}`} />
                {feature}
              </div>
            ))}
          </div>
        </div>

        <Separator className="bg-white/10" />

        <div>
          <h4 className="text-sm font-semibold text-white mb-3">Pricing Options</h4>
          <div className="space-y-2">
            {product.variants.map((variant) => (
              <div 
                key={variant.label}
                className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10"
              >
                <span className="text-slate-300">{variant.label}</span>
                <span className={`font-semibold text-${accentColor}`}>{variant.price}</span>
              </div>
            ))}
          </div>
        </div>

        <Button 
          className={`w-full bg-gradient-to-r from-${accentColor} to-${product.gradient.includes('lime') ? 'cyan-400' : 'lime-400'} text-slate-900 font-semibold hover:opacity-90 transition-opacity`}
        >
          Get Custom Quote <ExternalLink className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </DialogContent>
  );
};
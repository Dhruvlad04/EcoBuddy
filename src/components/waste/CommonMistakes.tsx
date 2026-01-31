import { X, Check, AlertCircle } from "lucide-react";

const mistakes = [
  {
    wrong: "Putting food-contaminated paper in dry waste",
    right: "Greasy pizza boxes go in wet waste, clean paper in dry",
    reason: "Oil contamination makes paper non-recyclable",
  },
  {
    wrong: "Throwing batteries in regular garbage",
    right: "Take batteries to e-waste collection centers",
    reason: "Batteries contain toxic chemicals that pollute soil and water",
  },
  {
    wrong: "Mixing wet and dry waste in one bag",
    right: "Use separate bins for wet and dry waste",
    reason: "Mixed waste cannot be processed at recycling centers",
  },
  {
    wrong: "Disposing medicine in regular trash",
    right: "Return expired medicines to pharmacies",
    reason: "Medicines can contaminate water supply if dumped in landfills",
  },
  {
    wrong: "Throwing milk cartons directly without rinsing",
    right: "Rinse cartons and flatten before disposal",
    reason: "Milk residue attracts pests and causes odor",
  },
  {
    wrong: "Putting bio-degradable bags in wet waste",
    right: "Most 'biodegradable' bags don't decompose in landfills",
    reason: "They need industrial composting conditions",
  },
];

export function CommonMistakes() {
  return (
    <section className="page-section">
      <div className="container">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-destructive/10 text-destructive text-sm font-medium mb-4">
            <AlertCircle className="w-4 h-4" />
            <span>Avoid These Errors</span>
          </div>
          <h2 className="section-title">Common Segregation Mistakes</h2>
          <p className="section-subtitle mx-auto">
            Even well-intentioned people make these errors. Learn what to avoid.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mistakes.map((mistake, index) => (
            <div 
              key={index}
              className="p-6 rounded-2xl bg-card border border-border hover:shadow-md transition-shadow"
            >
              {/* Wrong */}
              <div className="flex items-start gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                  <X className="w-4 h-4 text-red-600" />
                </div>
                <div>
                  <span className="text-xs font-medium text-red-600 uppercase">Wrong</span>
                  <p className="text-sm text-foreground mt-1">{mistake.wrong}</p>
                </div>
              </div>

              {/* Right */}
              <div className="flex items-start gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-emerald-600" />
                </div>
                <div>
                  <span className="text-xs font-medium text-emerald-600 uppercase">Correct</span>
                  <p className="text-sm text-foreground mt-1">{mistake.right}</p>
                </div>
              </div>

              {/* Reason */}
              <div className="p-3 rounded-lg bg-muted/50">
                <p className="text-xs text-muted-foreground">
                  <strong>Why it matters:</strong> {mistake.reason}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

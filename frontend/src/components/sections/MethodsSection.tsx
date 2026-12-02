import SectionContainer from "../SectionContainer";

const methodSteps = [
  {
    title: "Feature Extraction",
    subtitle: "textstat, NLTK, SpaCy",
    color: "border-sky-400",
    items: ["Flesch", "SMOG", "TTR", "NER"],
  },
  {
    title: "Data Transformation",
    subtitle: "numpy, pandas",
    color: "border-violet-400",
    items: ["Log views", "Log age"],
  },
  {
    title: "Standardization & Readability Index",
    subtitle: "sklearn LinearRegression StandardScalar",
    color: "border-amber-400",
    items: ["Article age", "Views", "Adjusted views"],
  },
  {
    title: "Topic Modeling",
    subtitle: "BERTopic",
    color: "border-pink-400",
    items: ["Embeddings", "Clustering", "Topics"],
  },
];

const coefficients = [
  {
    feature: "Flesch Z",
    coefficient: 0.2422,
    error: 0.0662,
    t: 3.6592,
    p: "0.0003",
    lower: 0.1125,
    upper: 0.3720,
  },
  {
    feature: "SMOG Z",
    coefficient: 0.3192,
    error: 0.0649,
    t: 4.9188,
    p: "<0.0001",
    lower: 0.1920,
    upper: 0.4463,
  },
  {
    feature: "Lexical Z",
    coefficient: -0.5804,
    error: 0.0211,
    t: -27.4499,
    p: "<0.0001",
    lower: -0.6218,
    upper: -0.5389,
  },
];

function MethodologyVisual() {
  return (
    <div className="w-full bg-slate-900 rounded-2xl p-4 sm:p-6 space-y-3 shadow-lg">
      <div className="mb-5">
        
        <h3 className="text-xl font-bold text-white mt-1">
          Pipeline Overview & Tools Used
        </h3>
      
      </div>

      {methodSteps.map((step, index) => (
        <div key={step.number}>
          <div className={`bg-slate-800 border-l-4 ${step.color} square-lg p-3 sm:p-4`}>
            <div className="flex items-center gap-3">
              <div className={`${step.badge} text-white square-lg w-9 h-9 flex items-center justify-center text-sm font-bold shrink-0`}>
                {step.number}
              </div>
              <div>
                <h4 className="text-white font-semibold text-sm sm:text-base">
                  {step.title}
                </h4>
                <p className="text-slate-400 text-xs mt-0.5">
                  {step.subtitle}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mt-3">
              {step.items.map((item) => (
                <span key={item} className="text-xs bg-slate-700 text-slate-200 px-2 py-1 rounded-md">
                  {item}
                </span>
              ))}
            </div>
          </div>

          {index !== methodSteps.length - 1 && (
            <div className="flex justify-center py-1">
              <div className="w-0.5 h-4 bg-slate-600" />
            </div>
          )}
        </div>
      ))}

    </div>
  );
}

function CoefficientTable() {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className="w-full text-xs sm:text-sm text-left bg-white">
        <thead className="bg-slate-100 text-slate-800">
          <tr>
            <th className="p-3">Feature</th>
            <th className="p-3 text-right">Coef.</th>
            <th className="p-3 text-right">Std. Error</th>
            <th className="p-3 text-right">t</th>
            <th className="p-3 text-right">p</th>
            <th className="p-3 text-right">CI Lower</th>
            <th className="p-3 text-right">CI Upper</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 text-slate-700">
          {coefficients.map((item) => (
            <tr key={item.feature}>
              <td className="p-3 font-medium">{item.feature}</td>
              <td className="p-3 text-right">{item.coefficient.toFixed(4)}</td>
              <td className="p-3 text-right">{item.error.toFixed(4)}</td>
              <td className="p-3 text-right">{item.t.toFixed(4)}</td>
              <td className="p-3 text-right">{item.p}</td>
              <td className="p-3 text-right">{item.lower.toFixed(4)}</td>
              <td className="p-3 text-right">{item.upper.toFixed(4)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function MethodsSection() {
  return (
    <SectionContainer
      title="Methods"
      id="methods"
      visual={<MethodologyVisual />}
    >
      <div className="space-y-10 text-slate-700">

  

        {/* 1. Feature extraction */}
        <div>
          <h3 className="text-xl font-semibold text-slate-100 mb-3">
            Readability Metrics & Feature Extraction
          </h3>

          <div className="space-y-4">

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <h4 className="font-semibold text-slate-900 mb-2">
                Flesch Reading Ease
              </h4>
              <p className="text-sm">
                Measures readability using sentence length and
                syllables per word. Higher scores indicate easier text. Calculated on full article text.
              </p>
              <code className="block bg-white p-3 rounded-lg mt-3 text-xs text-slate-800 whitespace-normal">
                206.835 - 1.015 × (words / sentences) - 84.6 × (syllables / words)
              </code>
              <p className="text-sm mt-2">
                 Scores outside -100 to 121
                were discarded.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <h4 className="font-semibold text-slate-900 mb-2">
                SMOG
              </h4>
              <p className="text-sm">
                Estimates text complexity based on polysyllabic words.
                Higher scores indicate greater complexity. Requires at least 30 sentences for statistical validity. Calculated on full article text.
              </p>
              <code className="block bg-white p-3 rounded-lg mt-3 text-xs text-slate-800 whitespace-normal">
                1.0430 × √(polysyllables × (30 / sentences)) + 3.1291
              </code>
              <p className="text-sm mt-2">
                
                Scores outside 0 to 150 were discarded.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <h4 className="font-semibold text-slate-900 mb-2">
                Type-Token Ratio (TTR)
              </h4>
              <p className="text-sm">
                Measures lexical diversity using NLTK tokenization.
                Calculated on the first 1,500 words to reduce
                article-length effects.
              </p>
              <code className="block bg-white p-3 rounded-lg mt-3 text-xs text-slate-800">
                TTR = Unique Tokens / Total Tokens
              </code>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <h4 className="font-semibold text-slate-900 mb-2">
                Named Entity Recognition
              </h4>
              <p className="text-sm">
                Extract entities in the first 1,500
                words of each article.
              </p>
              <div className="grid grid-cols-2 gap-2 mt-3">
                {["Person", "Location", "Organization", "Event"].map((entity) => (
                  <div key={entity} className="bg-white border border-slate-200 rounded-lg p-2 text-sm">
                    {entity}
                  </div>
                ))}
              </div>
             
            </div>

          </div>
        </div>

        {/* 2. Transformations */}
        <div>
          <h3 className="text-xl font-semibold text-slate-100 mb-3">
            Log Transformations
          </h3>
          <p className="mb-3">
            Natural logarithms were applied to reduce skew
            in article views and age.  Linear regression modeled log-transformed views
            against log-transformed article age. The resulting
            model was used to calculate age-adjusted popularity.
          </p>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">
            <div>
            
              <code className="text-sm text-slate-800">
                log_views = ln(total_views_2015_2025 + 1)
              </code>
            </div>
            <div className="border-t border-slate-200 pt-3">
              
              <code className="text-sm text-slate-800">
                log_age = ln(article_age_days + 1)
              </code>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <code className="text-sm text-slate-800">
              log_views = β₀ + β₁(log_age) + ε
            </code>
          </div>
            </div>
          </div>
        </div>

       

        {/* 4. Analytical sample */}
        <div>
          <h3 className="text-xl font-semibold text-slate-100 mb-3">
            Analytical Sample
          </h3>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <p className="text-2xl font-bold text-slate-100">336</p>
              <p className="text-xs text-slate-600 mt-1">
                Observations removed
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <p className="text-2xl font-bold text-emerald-600">
                14,776
              </p>
              <p className="text-xs text-slate-600 mt-1">
                Final analytical sample
              </p>
            </div>
          </div>
        </div>

        {/* 5. Readability index */}
        <div>
          <h3 className="text-xl font-semibold text-slate-100 mb-3">
            Readability Index
          </h3>

          <p className="mb-3">
            Flesch, SMOG, and TTR were standardized using
            Scikit-learn StandardScaler. Regression coefficients
            were extracted to construct the overall readability score.
          </p>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-4">
            <p className="font-semibold text-sm text-slate-900 mb-2">
              Z-score normalization
            </p>
            <code className="text-sm text-slate-800">
              z = (x - mean) / standard deviation
            </code>
          </div>

          <h4 className="font-semibold text-slate-100 mb-3">
            Regression Coefficients
          </h4>
          <CoefficientTable />

        </div>

        {/* 6. BERTopic */}
        <div>
          <h3 className="text-xl font-semibold text-slate-100 mb-3">
            Topic Modeling: BERTopic
          </h3>

          <p className="mb-4">
            BERTopic combines transformer embeddings, clustering,
            and c-TF-IDF to identify semantically related articles.
          </p>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">

            <div>
              {/* <p className="text-sm font-semibold text-slate-900">
                
              </p> */}
              <p className="text-sm mt-1">
                Embedding Model: all-mpnet-base-v2
              </p>
            </div>

            <div className="border-t border-slate-200 pt-3">
              {/* <p className="text-sm font-semibold text-slate-900">
                
              </p> */}
              <p className="text-sm mt-1">
                Vectorization: Scikit-learn CountVectorizer
              </p>
            </div>

            <div className="border-t border-slate-200 pt-3">
              {/* <p className="text-sm font-semibold text-slate-900">
                Document Preparation
              </p> */}
              <p className="text-sm mt-1">
                Text selection: First 250 words of each article
              </p>
            </div>

          </div>

          {/* <p className="mt-4">
            Topic-level median Flesch, SMOG, TTR, and overall
            readability scores were compared with corpus averages.
          </p> */}

          {/* Topic interpretation */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mt-4">
            <h4 className="font-semibold text-slate-900 mb-3">
              Topic Readability Interpretation
            </h4>

            <div className="space-y-3 text-sm">
              <p>Topic-level median Flesch, SMOG, TTR, and overall
            readability scores were compared with corpus averages.</p>
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-emerald-500 shrink-0" />
                <div>
                  <p className="font-semibold text-slate-900">
                    Easier than average: Positive differences (0.1 to 0.8).
                  </p>
                  {/* <p className="text-slate-600">
                    
                  </p> */}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-rose-500 shrink-0" />
                <div>
                  <p className="font-semibold text-slate-900">
                    More difficult than average: Negative differences (-0.1 to -2).
                  </p>
                  {/* <p className="text-slate-600">
                    
                  </p> */}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-slate-400 shrink-0" />
                <div>
                  <p className="font-semibold text-slate-900">
                    Close to corpus average: Differences within approximately ±0.99.
                  </p>
                  {/* <p className="text-slate-600">
                    
                  </p> */}
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </SectionContainer>
  );
}

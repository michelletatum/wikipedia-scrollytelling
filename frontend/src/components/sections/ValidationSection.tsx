import SectionContainer from "../SectionContainer";

export default function ValidationSection() {
  return (
    <SectionContainer title="Validation & Project Challenges"
      fullWidth
      >
     

      {/* Validation */}
      <div className="bg-white rounded-xl border p-6 mb-8 shadow-sm">
        <h3 className="text-xl font-semibold mb-4 text-slate-800">
          Validation Methodology
        </h3>

        <p className="mb-4 text-slate-800">
          A random sample of 100 articles was selected from the full
          dataset. Readability metrics, entity extraction results,
          and topic classifications were manually evaluated and
          compared with project outputs.
        </p>

        <div className="grid md:grid-cols-2 gap-4 my-6">
          <div className="bg-slate-50 rounded-lg p-4">
            <h4 className="font-semibold mb-2 text-slate-800">
              Readability Metrics
            </h4>
            <p className="text-slate-800">
              Flesch and SMOG scores showed strong agreement with
              independently calculated values.
            </p>
            <p className="mt-2 text-sm text-gray-600">
              TTR / Lexical Diversity demonstrated only moderate
              agreement.
            </p>
          </div>

          <div className="bg-slate-50 rounded-lg p-4">
            <h4 className="font-semibold mb-2 text-slate-800">
              Named Entity Recognition
            </h4>
            <p className="text-slate-800">
              Location entities produced the most accurate results.
            </p>
            <p className="mt-2 text-sm text-gray-600">
              Event entities showed the weakest performance.
            </p>
          </div>
        </div>

        <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded">
          <h4 className="font-semibold text-amber-900 mb-1">
            Topic Modeling Errors
          </h4>
          <p className="text-amber-800">
            A subset of articles related to Spain were grouped with
            South American topics, under the topic "South American Geography". 
          </p>
        </div>
      </div>

       {/* Summary Stats */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <p className="text-sm text-green-700 font-medium">
            Topic Agreement
          </p>
          <p className="text-3xl font-bold text-green-900">58%</p>
          <p className="text-sm text-gray-600">
            Manual labels matched project output
          </p>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-700 font-medium">
            Cohen's Kappa
          </p>
          <p className="text-3xl font-bold text-blue-900">0.5723</p>
          <p className="text-sm text-gray-600">
            Moderate agreement beyond chance
          </p>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <p className="text-sm text-purple-700 font-medium">
            Validation Sample
          </p>
          <p className="text-3xl font-bold text-purple-900">100</p>
          <p className="text-sm text-gray-600">
            Randomly selected articles
          </p>
        </div>
      </div>

      {/* Limitations */}
      <div className="bg-slate-900 text-white rounded-xl p-6">
        <h3 className="text-xl font-semibold mb-6">
          Project Limitations
        </h3>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-slate-800 rounded-lg p-4">
            <h4 className="font-semibold mb-2">
              Pageviews ≠ Quality
            </h4>
            <p className="text-slate-300">
              Pageviews measure popularity rather than article
              quality and only indicate that a page was opened.
            </p>
          </div>

          <div className="bg-slate-800 rounded-lg p-4">
            <h4 className="font-semibold mb-2">
              Readability Metrics
            </h4>
            <p className="text-slate-300">
              Lexical diversity is an imperfect proxy for
              readability.
            </p>
          </div>

          <div className="bg-slate-800 rounded-lg p-4">
            <h4 className="font-semibold mb-2">
              Regression Model Limitations
            </h4>
            <p className="text-slate-300">
              Combining Flesch, SMOG, and TTR into a single
              regression model may have inflated relationships
              between variables.
            </p>
          </div>

          <div className="bg-slate-800 rounded-lg p-4">
            <h4 className="font-semibold mb-2">
              Language Bias
            </h4>
            <p className="text-slate-300">
              Non-English content may be inaccurately evaluated
              because readability metrics and NER tools were
              optimized for English text.
            </p>
          </div>
        </div>

        
      </div>
    </SectionContainer>
  );
}
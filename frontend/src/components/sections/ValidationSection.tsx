// import SectionContainer
// from "../SectionContainer";

// export default function
// ValidationSection() {

//   return (

//     <SectionContainer
//       title="Validation and Project Challenges"
//     >
//       <h4>Validation</h4>
//       <p>
//         100 random articles were chosen from the full dataset. 
//         Readability scores, NER (values only), and topics were 
//         evaluated for each article, and the results were compared 
//         to the project output using Mean Absolute Error and Spearman 
//         rank correlation. Topic modeling was evaluated using 
//         and precision, recall, and F1 score.
//       </p>
      
//       <p>
//         Flesch and SMOG scores both strongly agreed with the project output. 
//         Lexical Diveristy/TTR had moderate correlation.
//       </p>

//       <p>
//       Entity counts varied widely in their accuracy, with the weakest performace
//       in the "Events" category. Location entities had the best performance. 
//       </p>

//       <p>
//         Of the subset chosen for validation, 58% of manually labeled articles matched
//         the chosen output for the project. Cohens Kappa was calculated to be 0.58,
//         indicating moderate (but not strong) agreement after controlling for agreement by chance.
//       </p>
//       <p>
        
//         Topics are far from perfect - Catalonia is not in South America!
//       </p>

//       <h4>Project Limitations</h4>
//       <p>
//         Pageviews is a popularity metric, not a sign of article quality. The number of views 
//         does not track that the article was actually read - only opened. The pageviews API call
//          did not include bot traffic.
//       </p>

//       <p>
//         Lexical diversity is not a perfect measure of readability.
//       </p>
    
//       <p>
//         My regression model combined all three metrics (Flesh, SMOG, TTR), which may have skewed the results,
//         possibly indicating that there was more of a strong relationship that actually exists. 
//         Statistical interpretation is not my best area, and I found it difficult to interpret the results.
//       </p>
      
//       <p>
//         Articles with non-English text may not be accurately evaluated for readability or topic modeling, as
//         the readabilty metrics are intended for English text. Non-English names may have lesser representation 
//         while using spaCy to extract NER data.
//         Choosing to focus only on English Wikipedia reduces the representation of non-English articles.
//       </p>
//       <p>
//         Potential harm exists with interpretation while using the incomplete dataset to represent Wikipedia as a whole.
//         This project does not provide a complete model of Wikipedia as a whole, and its limitations as a data source are acknowledged.
//       </p>

//     </SectionContainer>

//   );
// }

import SectionContainer from "../SectionContainer";

export default function ValidationSection() {
  return (
    <SectionContainer title="Validation & Project Challenges">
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
          <p className="text-3xl font-bold text-blue-900">0.58</p>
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

      {/* Validation */}
      <div className="bg-white rounded-xl border p-6 mb-8 shadow-sm">
        <h3 className="text-xl font-semibold mb-4">
          Validation Methodology
        </h3>

        <p className="mb-4">
          A random sample of 100 articles was selected from the full
          dataset. Readability metrics, entity extraction results,
          and topic classifications were manually evaluated and
          compared with project outputs.
        </p>

        <div className="grid md:grid-cols-2 gap-4 my-6">
          <div className="bg-slate-50 rounded-lg p-4">
            <h4 className="font-semibold mb-2">
              Readability Metrics
            </h4>
            <p>
              Flesch and SMOG scores showed strong agreement with
              independently calculated values.
            </p>
            <p className="mt-2 text-sm text-gray-600">
              TTR / Lexical Diversity demonstrated only moderate
              correlation.
            </p>
          </div>

          <div className="bg-slate-50 rounded-lg p-4">
            <h4 className="font-semibold mb-2">
              Named Entity Recognition
            </h4>
            <p>
              Location entities produced the most accurate results.
            </p>
            <p className="mt-2 text-sm text-gray-600">
              Event entities showed the weakest performance.
            </p>
          </div>
        </div>

        <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded">
          <h4 className="font-semibold text-amber-900 mb-1">
            Notable Topic Modeling Error
          </h4>
          <p className="text-amber-800">
            Some classifications were clearly incorrect. For example,
            articles related to Catalonia were occasionally grouped
            with South American topics, highlighting limitations in
            topic inference accuracy.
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
              Model Assumptions
            </h4>
            <p className="text-slate-300">
              Combining Flesch, SMOG, and TTR into a single
              regression model may have inflated relationships
              between variables.
            </p>
          </div>

          <div className="bg-slate-800 rounded-lg p-4">
            <h4 className="font-semibold mb-2">
              🌍 Language Bias
            </h4>
            <p className="text-slate-300">
              Non-English content may be inaccurately evaluated
              because readability metrics and NER tools were
              optimized for English text.
            </p>
          </div>
        </div>

        <div className="mt-6 bg-red-950 border border-red-800 rounded-lg p-4">
          <h4 className="font-semibold text-red-300 mb-2">
            Important Caveat
          </h4>
          <p className="text-red-100">
            This dataset represents only a subset of Wikipedia.
            Conclusions should not be interpreted as describing
            Wikipedia as a whole.
          </p>
        </div>
      </div>
    </SectionContainer>
  );
}
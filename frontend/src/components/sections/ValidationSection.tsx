import SectionContainer
from "../SectionContainer";

export default function
ValidationSection() {

  return (

    <SectionContainer
      title="Validation and Project Challenges"
    >
      <h1>Validation</h1>
      <p>
        100 random articles were chosen from the full dataset. 
        Readability scores, NER (values only), and topics were 
        evaluated for each article, and the results were compared 
        to the project output using Mean Absolute Error and Spearman 
        rank correlation. Topic modeling was evaluated using 
        and precision, recall, and F1 score.
      </p>
      
      <p>
        Flesch and SMOG scores both strongly agreed with the project output. 
        Lexical Diveristy/TTR had moderate correlation.
      </p>

      <p>
      Entity counts varied widely in their accuracy, with the weakest performace
      in the "Events" category. Location entities had the best performance. 
      </p>

      <p>
        Of the subset chosen for validation, 58% of manually labeled articles matched
        the chosen output for the project. Cohens Kappa was calculated to be 0.58,
        indicating moderate (but not strong) agreement after controlling for agreement by chance.
      </p>
      <p>
        
        Topics are far from perfect - Catalonia is not in South America!
      </p>

      <h1>Project Limitations</h1>
      <p>
        Pageviews is a popularity metric, not a sign of article quality. The number of views 
        does not track that the article was actually read - only opened. The pageviews API call
         did not include bot traffic.
      </p>

      <p>
        Lexical diversity is not a perfect measure of readability.
      </p>
    
      <p>
        My regression model combined all three metrics (Flesh, SMOG, TTR), which may have skewed the results,
        possibly indicating that there was more of a strong relationship that actually exists. 
        Statistical interpretation is not my best area, and I found it difficult to interpret the results.
      </p>
      
      <p>
        Articles with non-English text may not be accurately evaluated for readability or topic modeling, as
        the readabilty metrics are intended for English text. Non-English names may have lesser representation 
        while using spaCy to extract NER data.
        Choosing to focus only on English Wikipedia reduces the representation of non-English articles.
      </p>
      <p>
        Potential harm exists with interpretation while using the incomplete dataset to represent Wikipedia as a whole.
        This project does not provide a complete model of Wikipedia as a whole, and its limitations as a data source are acknowledged.
      </p>

    </SectionContainer>

  );
}
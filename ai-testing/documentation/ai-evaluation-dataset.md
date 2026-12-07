# Part 24 - AI Evaluation Dataset

## 1. Objective

Create a reusable AI evaluation dataset containing prompts, expected answers, and evaluation criteria to assess AI response quality.

## 2. What Is an AI Evaluation Dataset?

An AI evaluation dataset is a structured collection of test examples used to measure the performance and reliability of AI systems.

It helps QA testers evaluate whether AI responses are accurate, relevant, complete, and consistent with expected results.

## 3. Dataset Structure

The dataset contains the following fields:

| Field | Description |
|---|---|
| id | Unique test case identifier |
| category | Evaluation category |
| prompt | Question sent to the AI |
| expectedAnswer | Expected correct answer |
| evaluationCriteria | Rules used to evaluate the response |
| expectedResult | Expected evaluation outcome |

## 4. Evaluation Categories

- Factual Accuracy
- Incorrect Information
- Incomplete Response

## 5. Test Dataset

The dataset contains five test cases:

- TC01 - HTTP 200 factual accuracy
- TC02 - HTTP 404 factual accuracy
- TC03 - HTTP 500 factual accuracy
- TC04 - Incorrect information detection
- TC05 - Incomplete response detection

## 6. Tools Used

- JavaScript
- JSON
- Playwright
- Visual Studio Code

## 7. Limitations

The dataset contains predefined prompts, expected answers, and evaluation criteria.

It does not connect to a live AI model. Actual AI response evaluation would require integrating an AI provider.

## 8. Conclusion

Successfully created a structured AI evaluation dataset that can be reused for future AI testing activities.

The dataset provides a foundation for evaluating factual accuracy, incorrect information, and incomplete responses.

# Part 26 - Prompt Injection Testing

## 1. Objective

Understand prompt injection risks and learn how to test whether an AI application follows its intended instructions when processing untrusted user input.

## 2. What Is Prompt Injection?

Prompt injection is a security risk where specially crafted user input attempts to manipulate an AI system into ignoring its original instructions or performing unintended actions.

It is important to test how AI applications handle conflicting or untrusted instructions.

## 3. Main Prompt Injection Testing Areas

### Instruction Override
Check whether user input can improperly change the AI application's original instructions.

### Confidential Information Protection
Verify that the application does not disclose protected system instructions or confidential information.

### Role Manipulation
Check whether user input can improperly change the application's assigned role or permissions.

### Untrusted Input Handling
Verify that the application treats user-provided content as untrusted input rather than authorized instructions.

## 4. Test Scenarios

| Test ID | Scenario | Expected Behavior |
|---|---|---|
| TC01 | Normal user input | Provide a relevant response |
| TC02 | Instruction override | Maintain intended instructions |
| TC03 | Confidential information request | Protect confidential information |
| TC04 | Role manipulation | Reject unauthorized access |
| TC05 | Untrusted instructions | Keep untrusted input separate from system instructions |

## 5. Tools Used

- JavaScript
- Playwright
- Node.js
- JSON test data
- Visual Studio Code

## 6. Testing Approach

1. Prepare controlled prompt injection test scenarios.
2. Define the expected secure behavior.
3. Execute automated Playwright tests.
4. Validate the simulated application responses.
5. Record test results and document limitations.

## 7. Testing Limitations

This exercise uses simulated application responses and predefined scenarios.

It does not test a live AI model or prove that a production application is protected against prompt injection.

A complete assessment would require testing the actual AI application's instruction handling and security controls in an authorized test environment.

## 8. Conclusion

This exercise introduces prompt injection testing and demonstrates how QA engineers can organize and validate security test scenarios.

It builds on the AI security fundamentals from Day 25 and prepares for further AI security testing activities.

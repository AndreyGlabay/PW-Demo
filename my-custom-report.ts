// CUSTOM REPORT

import type { FullConfig, FullResult, Reporter, Suite, TestCase, TestResult } from
'@playwright/test/reporter';
class MyReporter implements Reporter {
 onBegin(config: FullConfig, suite: Suite) {
 console.log(`Starting the run with ${suite.allTests().length} tests`);
 }
 onTestBegin(test: TestCase, result: TestResult) {
 console.log(`Starting test ${test.title}`);
 }
 onTestEnd(test: TestCase, result: TestResult) {
 console.log(`Finished test ${test.title}: ${result.status}`);
 }
 onEnd(result: FullResult) {
 console.log(`Finished the run: ${result.status}`);
 }
}
export default MyReporter;


// config file -> add custom report 
// reporter:  [['html', {open:'always', outputFolder:'html-myreport'}],    // (c) Andy
            //   //  ['list'],                                                  // (c) Andy
            //   //  ['line'],                                                  // (c) Andy
            //   //  ['dot'],                                                   // (c) Andy
            //   //  ['junit', {outputFile:'junit-reports/junit-results.xml'}], // (c) Andy
            //   //  ['json', {outputFile:'json-reports/json-results.json'}],   // (c) Andy  
            //   //  ['allure-playwright'],                                     // (c) Andy
            //    ['./my-custom-report.ts']                                  // (c) Andy
            //  ],   

// execute the test

// TERMINAL: messages come from custom report:
//      Starting the run with 6 tests
//      Starting test search test
//      Starting test logotest
//      Starting test title test
//      Finished test logotest: passed
//      Finished test title test: failed
//       Finished test search test: passed
//       Starting test logotest
//       Starting test title test
//       Starting test search test
//       Finished test logotest: passed
//      Finished test title test: failed
//      Finished test search test: passed
//       Finished the run: failed



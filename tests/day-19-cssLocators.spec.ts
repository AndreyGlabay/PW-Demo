// CSS & XPATH LOCATORS

// TypeScript also supported CSS or XPath LOCATORS
// Priority: 
//   P1 - PW built-in
//   P2 - CSS
//   P3 - xPath

//  by taking any attribute of element we can create CSS element
// CSS locator much faster then xPath
// CSS Locators:
//    (1) Absolute selectors (locators)
//    (2) Relative selectors (locators)

// How it worlks?
// Any element has a tag ->
// - tag with id 
// - tag with class  
// - tag with any other attribute  
// - tag with class  and attribute

// Syntax:
// - tag with id                    -> tag#id                       OR  #id  
// - tag with class                 -> tag.class                    OR  .class  
// - tag with any other attribute   -> tag[attribute=value]         OR  [attribute=value]  
// - tag with class and attribute  -> tag.class[attribute=value]   OR  .class[attribute=value] 

/*

page.locator(css/xpath)

*/

// (1) tag with id  
// <inpur type="text" class="search-box-text" ... id="small-search-terms">  =>  input#small-search-terms

// (2) tag with class  
// <inpur type="text" class="search-box-text" ... id="small-search-terms">  =>  input.search-box-text
// can skip the part of the name in the tag after space character
// not possible to provide two or more classes in one locator - only the one class

// (3) tag with any other attribute 
// <inpur type="text" class="search-box-text" ... name = 'q' ...>  =>  input[name=q]

// (4) tag with class and attribute 
// sometimes tag-with-class OR tag-with-atribute match multiple elements - then we can use tag with class and attribute 

// ---------------------------------------------------------------

// Absolute CSS locators
// Absolute CSS locators starts from the root (at html - from the root html tag)
// html > body > div > h1  - navigation to locate <h1> tag from the root -> locates all <h1> tags in all <div> tags
// html > body > div > div > p[id=para2] - locate specific paragraph in div inside of other div
// html > body > div > div > p[class=sub] - locate specific paragraph in div inside of other div
// html > body > div > div > p[class=sub][id=para2] - multiple atributes
// DISADVANTAGE - changings in the page (in HTML/CSS) -> leads to hierarchy changes -> pathes will be not valid

// Relative CSS locators
// No need to navigate from the root -> we are jumping to exact element 
// Safe - if hierarchy changes - locatioon will work
// p#para1 -> relative locator - compination of <p> tag and its id
// p[id=para1] -> relative locator - compination of <p> tag and its atribute
// [id=para1]  -> same as ^ - can remove 'p' because tag is optional
// If in a main tag (e.g. Parent <div>) there are some same tags (e.g. Child <div>) ->
//    ->   body > div > *  matching ALL Child tags ->
//    ->   if we need among same Child elements extract only 1st Child element ->
//    ->   body > div > *:first-child   ->  find ALL Child tags and extract 1st Child
//    ->   but we have only 'first-child'  &  'last-child'  &  'child'
//    ->   body > div > *:first-child 
//    ->   body > div > *:last-child 
//    ->   body > div > *:child 
//    ->   if we need extract 3rd element ->
//    ->   body > div > *:nth-child(3)   ->   find ALL Child tags and extract 3rd Child
//
// We can use also pattern matching operators.
// There are 3 pattern matching operators:
//    (1)  ^  caret
//    (2)  $  dollor 
//    (3)  *  star
// Example:  
// we have locator: p[class='main']
// if we need use partly match, e.g. just only 'ma' insted of 'main'
// then just p[class='ma'] doesn't work -> nothing found.
// We need to use pattern matching operators:
//    ^ for startWith -> p[class^='ma']  -> find  p[class=main]
//    $ for endWith -> p[class$='in']    -> find  p[class=main]
//    * for contains -> p[class*='ai']   -> find  p[class=main]
//
// Relative locators supports multiple search:
//    p[id='para1'][class='main']  -> AND -> both should match, then it be able to locate element
//    p[id='para1']:not([class='main']) -> NOT -> only 1st element will be located
//    p:not([id='para1'])[class='main'] -> NOT -> only 2nd element will be located
//    p:not([id='para1']):not([class='main']) -> NOT -> not 1st neither 2nd elemnets doesn't find, but all other do
//
// Multiple elements
//    p[id='para1']+p  -> find desired element and following (not Child <p>, just <p> on next line(s)) element.
//    p[id='para1']+*  -> find desired element and ALL following ones.


// CSS allow us navigate ONLY from top to bottom:
//  if we know Parent element - we can find its Child element
//  but if we know Child elment - we CANNOT find its Parent element




// ---------------------------------------------------------------

import{test, expect, Locator} from "@playwright/test"

test("Verify CSS Locators", async ({page}) => {

    await page.goto("https://demowebshop.tricentis.com/");

    // (1) tag#id

    // const searchbox:Locator = page.locator("input#small-searchterms"); // no 'await' -> locator won't written any promise - it just identify element
    // await searchbox.fill("T-Shirts");

    await expect(page.locator("input#small-searchterms")).toBeVisible();
    await page.locator("input#small-searchterms").fill("T-Shirts"); // combine 2 above ^

    

    // (2) tag.class

    // await page.locator("input.search-box-text").fill("T-Shirts"); // with class name
    await page.locator(".search-box-text").fill("T-Shirts"); // w/o class name, beginning from dot '.'


    // (3) tag with any other attribute  
    // await page.locator("input[name=q]").fill("T-Shirts"); // with tag name
    await page.locator("[name=q]").fill("T-Shirts"); // w/o tag name

    // (4) tag with class and attribute 
    // await page.locator("input.search-box-text[value='Search store']").fill("T-Shirts"); // with class name
    await page.locator(".search-box-text[value='Search store']").fill("T-Shirts"); // w/o class name

    await page.waitForTimeout(5000);

});


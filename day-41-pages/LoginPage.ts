// POM, PAGE OBJECT CLASS for LOGIN PAGE

// (!) Page Object Class will follow EMCAPSULATION CONSEPT:
//     - wrapping from POV 
//     - data and methoda are in one single class
//     - vars and properties, created in the class, must not be accessible outside of the class (using 'private')
//     - locators are fixed - mostly no need to modify them every time (using 'readonly')
//     - constructor will initiate (will be auto invoked) at the time of creating obgect for login page
//     - at the time of creating object - we need to pass page ficture
//     - and how many elements we define (Part-I) - we can create an action methods for thise elements (Part III)


import { Page, Locator } from '@playwright/test'; 

// If we export class, then if needed we can impot it to any other tests 
// Class name (see line below), can be diff than file name 
export class LoginPage 
{
    // Part I - DEFINE VARIABLES -> private and readonly
    private readonly page: Page;
    private readonly loginLink: Locator;
    private readonly userNameInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;


    // Part II - create CONSTRUCTOR
    constructor(page:Page) // page ficture
    {
        // Page ficture alocated to the local page ficture ->
        // -> and the same page ficure will be used for locate every element
        this.page = page;
        this.loginLink = this.page.locator("#login2"); 
        this.userNameInput = this.page.locator("#loginusername"); 
        this.passwordInput = this.page.locator("#loginpassword"); 
        this.loginButton = this.page.locator("button[onclick='logIn()']"); 

    }


    // Part III - add ACTION METHODS for every element (using async functions)

    // This  method not returning any value, but it returning a promise -> we need to use 'await'
    //    and if we need to define Data Type we can specify ':Promise<void>'
    async clickLoginLink():Promise<void>    
    {
        await this.loginLink.click();
    }

    async enterUserName(username:string):Promise<void> 
    {
        await this.userNameInput.clear(); // clear input from previous tries 
        await this.userNameInput.fill(username);
        // we can wait for timeout if we need, but 30s already here by default acc. to config file

    }

    async enterPassword(password:string):Promise<void> 
    {
        await this.passwordInput.clear(); // clear input from previous tries 
        await this.passwordInput.fill(password);
        // we can wait for timeout if we need, but 30s already here by default acc. to config file
    }

    async clickOnLoginButton():Promise<void> 
    {
        await this.loginButton.click();
    }

    // Create - one simple method to perform the login (all-in-1), instead of calling 1-by-1 each method
    async performLogin(username:string, password:string) 
    {
        await this.clickLoginLink() ;
        await this.enterUserName(username);
        await this.enterPassword(password);
        await this.clickOnLoginButton();
    }


}
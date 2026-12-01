import assert from "node:assert";
import { Builder, Browser, By, until, WebElement } from "selenium-webdriver";
import { get } from "selenium-webdriver/http.js";
import chrome from "selenium-webdriver/chrome.js";

async function main() {
    const options = new chrome.Options();
    options.setUserPreferences({ // options untuk memastikan popup chrome tidak ada
        "credentials_enable_service": false,
        "profile.password_manager_enabled": false,
        "profile.password_manager_leak_detection": false
    });
    options.addArguments("--incognito");
    const driver = await new Builder()
        .forBrowser(Browser.CHROME)
        .setChromeOptions(options) 
        .build();

    try {
        await driver.get("https://www.saucedemo.com/");
        const username = await driver.findElement(By.id("user-name"))
        assert.ok(username)
        const password = await  driver.findElement(By.id("password"))
        assert.ok(password)
        await username.sendKeys("standard_user")
        await password.sendKeys("secret_sauce")
        const loginBtn = driver.findElement(By.id("login-button"))
        await assert.ok(loginBtn)
        await loginBtn.click()
        const cartBtn = await driver.findElement(By.className("shopping_cart_link"))
        console.log("Login Successful")
        await assert.ok(cartBtn)
        const cartNumber = await driver.findElement(By.className("shopping_cart_link"))
        const inventory: WebElement[] = await driver.findElements(By.className("inventory_item"))
        await console.log(`${inventory.length} items found!`)
        for(const item of inventory){
            const button = await item.findElement(By.css("button.btn_inventory"))
            assert.ok(button)
            await button.click()
        }
        await driver.wait(until.elementTextIs(cartNumber, '6'), 6000)
        cartBtn.click()
        await driver.wait(until.elementLocated(By.id("checkout")), 3000)
        console.log("Go to Checkout")
        const checkoutBtn = await driver.findElement(By.id("checkout"))
        checkoutBtn.click()
        await driver.wait(until.elementsLocated(By.id("continue")), 3000)
        const firstName = await driver.findElement(By.id("first-name"))
        assert.ok(firstName)
        const lastName = await  driver.findElement(By.id("last-name"))
        assert.ok(lastName)
        const postalCode = await  driver.findElement(By.id("postal-code"))
        assert.ok(postalCode)
        firstName.sendKeys("FNamePlaceHolder");
        lastName.sendKeys("LNamePlaceHolder");
        postalCode.sendKeys("12345");
        console.log(`Continued`)
        const continueBtn = await driver.findElement(By.id("continue"))
        await continueBtn.click()
        driver.wait(until.elementLocated(By.id("finish")), 3000)
        const finishBtn = await driver.findElement(By.id("finish"))
        await finishBtn.click()
        console.log("Order is successfully done!")
        console.log(await driver.getTitle());
        await driver.sleep(3000);

    } finally {
        await driver.quit();
    }
}

main().catch(console.error);

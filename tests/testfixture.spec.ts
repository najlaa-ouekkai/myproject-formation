import {test, expect} from '../utils/fixture'

test.only('demo7', async({praform, page}) => {
    await page.goto('https://demoqa.com/automation-practice-form');
    await praform.gesteMetier();



}
)